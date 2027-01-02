import {
  copyFile,
  mkdir,
  readdir,
  readFile,
  rm,
  writeFile,
} from "node:fs/promises";
import path from "node:path";

import { minify, parse } from "vite-plus";
import type { Rolldown, UserConfig } from "vite-plus/pack";
import * as z from "zod";

/** What a mod has in `hooks/lib` beside the code of its packages. */
export type Library = {
  /**
   * Files that the mod reads while it runs, such as a font. Each has the name that it gets
   * there, and its path in `node_modules`.
   */
  readonly files?: Readonly<Record<string, string>>;
  /**
   * The path of a license text, by the name of a package. For a package that comes without
   * one, or that has others built in.
   */
  readonly notices?: Readonly<Record<string, string>>;
};

type GetModule = (
  id: string
) => Pick<Rolldown.ModuleInfo, "code" | "importedIds"> | null;

const FOLDER = "lib";
const TEST_FILES = "plugin/test/library.js";
const MIB = 1024 * 1024;
const LARGEST_MOD = 8 * MIB;
const SOURCE_PER_FILE = 0.9 * MIB;
const SCRIPT = /\.[cm]?js$/u;
const LICENSE = /^(?:licen[cs]e|notice|third_party_notices)/iu;
const RULE = `\n\n${"=".repeat(80)}\n\n`;

const PACKAGE_FOLDER =
  /^.*[\\/]node_modules[\\/](?:@[^\\/]+[\\/])?[^\\/]+(?=[\\/])/u;

const manifestSchema = z.object({
  homepage: z.string().optional(),
  license: z.string(),
  name: z.string(),
  version: z.string(),
});

const sortModules = (entries: readonly string[], getModule: GetModule) => {
  const places = new Map<string, number>();
  const open: string[] = [];
  const groups: string[][] = [];

  const visit = (id: string) => {
    const place = places.size;
    places.set(id, place);
    open.push(id);
    let earliest = place;

    for (const imported of getModule(id)?.importedIds ?? []) {
      const known = places.get(imported);

      if (known === undefined) {
        earliest = Math.min(earliest, visit(imported));
      } else if (open.includes(imported)) {
        earliest = Math.min(earliest, known);
      }
    }

    if (earliest === place) {
      groups.push(open.splice(open.indexOf(id)));
    }

    return earliest;
  };

  for (const id of entries) {
    visit(id);
  }

  return groups;
};

const planFiles = (
  groups: readonly (readonly string[])[],
  getModule: GetModule
) => {
  const plan = new Map<string, string>();
  let file = 0;
  let filled = 0;

  for (const group of groups) {
    const modules = group.filter((id) => PACKAGE_FOLDER.test(id));

    const size = modules.reduce(
      (sum, id) => sum + Buffer.byteLength(getModule(id)?.code ?? ""),
      0
    );

    if (filled > 0 && filled + size > SOURCE_PER_FILE) {
      file += 1;
      filled = 0;
    }

    filled += size;

    for (const id of modules) {
      plan.set(id, `part${String(file).padStart(2, "0")}`);
    }
  }

  return plan;
};

const loadEarly = async (id: string, code: string) => {
  const { module } = await parse(id, code);
  const heads: string[] = [];
  let changed = "";
  let rest = 0;

  for (const [
    index,
    { end, moduleRequest, start },
  ] of module.dynamicImports.entries()) {
    const name = code.slice(moduleRequest.start, moduleRequest.end);

    if (!/^(?<quote>["']).*\k<quote>$/u.test(name)) {
      throw new Error(`${id} has an import() of a file that only it knows.`);
    }

    heads.push(`import * as __early${index} from ${name};\n`);
    changed += `${code.slice(rest, start)}Promise.resolve(__early${index})`;
    rest = end;
  }

  return heads.join("") + changed + code.slice(rest);
};

const findLoop = (chunks: readonly Rolldown.OutputChunk[]) => {
  const names = new Set(chunks.map(({ fileName }) => fileName));
  let waiting = [...chunks];
  let ready = waiting;

  while (ready.length > 0) {
    ready = waiting.filter(({ imports }) =>
      imports.every((name) => !names.has(name))
    );

    for (const { fileName } of ready) {
      names.delete(fileName);
    }

    waiting = waiting.filter(({ fileName }) => names.has(fileName));
  }

  return [...names];
};

const findProblems = (chunks: readonly Rolldown.OutputChunk[]) => {
  const loop = findLoop(chunks);
  const sizes = chunks.map(({ code }) => Buffer.byteLength(code));
  const total = sizes.reduce((sum, size) => sum + size, 0);

  return [
    ...chunks.flatMap(({ dynamicImports, fileName }, index) => [
      ...((sizes[index] ?? 0) > MIB ? [`${fileName} is over 1 MiB`] : []),
      ...(dynamicImports.length > 0
        ? [`${fileName} has an import() in it`]
        : []),
    ]),
    ...(total > LARGEST_MOD ? ["the files are over 8 MiB together"] : []),
    ...(loop.length > 0
      ? [`these files import each other: ${loop.join(", ")}`]
      : []),
  ];
};

const describePackage = async (
  folder: string,
  notices: Library["notices"] = {}
) => {
  const manifest = await readFile(path.join(folder, "package.json"), "utf-8");

  const { homepage, license, name, version } = manifestSchema.parse(
    JSON.parse(manifest)
  );

  const names = await readdir(folder);

  const files = [
    ...names
      .filter((file) => LICENSE.test(file))
      .toSorted()
      .map((file) => path.join(folder, file)),
    ...Object.entries(notices)
      .filter(([from]) => from === name)
      .map(([, file]) => file),
  ];

  if (files.length === 0) {
    throw new Error(
      `${name} has no license text. Add one to "notices" in vite.config.ts.`
    );
  }

  const texts = await Promise.all(
    files.map(async (file) => await readFile(file, "utf-8"))
  );

  return [
    `${name} ${version} (${license})`,
    homepage ?? "",
    ...texts.map((text) => text.trim()),
  ].join("\n\n");
};

const writeTestFiles = async (files: Library["files"] = {}) => {
  const contents = await Promise.all(
    Object.entries(files)
      .filter(([name]) => !name.endsWith(".wasm"))
      .map(async ([name, source]) => [name, await readFile(source, "base64")])
  );

  const list = JSON.stringify(Object.fromEntries(contents));
  await writeFile(TEST_FILES, `export const FILES = ${list};\n`);
};

/**
 * Builds the packages of a mod into files of their own, in `hooks/lib`. For a mod whose
 * packages are too large for the one file that other mods have.
 *
 * Claude Code takes files of up to 1 MiB, and no `import()`. So each lazy import becomes
 * one at the top of its file. Then nothing may import in a loop, because the files would
 * start in the wrong order. The modules are sorted so that each comes after those that it
 * imports (Tarjan's algorithm), and that list is cut into files. Modules that import each
 * other stay together.
 *
 * The files of the packages are made small. The mod's own isn't, because Claude Code finds
 * `register`, `on` and `$` in it by their names.
 *
 * `claude plugin validate` passes some builds that don't load. Those fail here.
 *
 * `claude plugin test` has no file system. So the files are also in `test/library.js`, for a
 * test to answer `fs.read` with. Claude Code reads a `.wasm` by itself.
 */
export const splitLibrary = ({ files = {}, notices }: Library) => {
  let plan = new Map<string, string>();

  const plugin: Rolldown.Plugin = {
    name: "split-library",
    async buildStart() {
      await rm(`plugin/hooks/${FOLDER}`, { force: true, recursive: true });
    },
    transform: {
      filter: { code: "import(", id: SCRIPT },
      handler: async (code, id) => ({
        code: await loadEarly(id, code),
        map: null,
      }),
    },
    buildEnd() {
      const getModule = (id: string) => this.getModuleInfo(id);

      const entries = [...this.getModuleIds()].filter(
        (id) => this.getModuleInfo(id)?.isEntry === true
      );

      plan = planFiles(sortModules(entries, getModule), getModule);
    },
    async renderChunk(code, chunk) {
      if (chunk.isEntry) {
        return null;
      }

      const small = await minify(chunk.fileName, code, {
        compress: true,
        mangle: true,
        module: true,
      });

      return { code: small.code, map: null };
    },
    async generateBundle({ dir = "" }, bundle) {
      const chunks = Object.values(bundle).filter(
        (file) => file.type === "chunk"
      );

      const problems = findProblems(chunks);

      if (problems.length > 0) {
        this.error(`Claude Code can't load this mod: ${problems.join("; ")}.`);
      }

      const folder = path.join(dir, FOLDER);
      await mkdir(folder, { recursive: true });

      await Promise.all(
        Object.entries(files).map(async ([name, source]) => {
          await copyFile(source, path.join(folder, name));
        })
      );

      await writeTestFiles(files);

      const used = [
        ...chunks.flatMap(({ moduleIds }) => moduleIds),
        ...Object.values(files).map((source) => path.resolve(source)),
      ];

      const packages = new Set(
        used.flatMap((id) => PACKAGE_FOLDER.exec(id)?.[0] ?? [])
      );

      const licenses = await Promise.all(
        [...packages].map(async (from) => await describePackage(from, notices))
      );

      this.emitFile({
        fileName: `${FOLDER}/THIRD_PARTY_NOTICES.txt`,
        source: `${[...new Set(licenses)].toSorted().join(RULE)}\n`,
        type: "asset",
      });
    },
  };

  return {
    inputOptions: { preserveEntrySignatures: "allow-extension" },
    outputOptions: {
      chunkFileNames: `${FOLDER}/[name].js`,
      codeSplitting: {
        groups: [{ name: (id) => plan.get(id) ?? null }],
        includeDependenciesRecursively: false,
      },
    },
    plugins: [plugin],
  } satisfies UserConfig;
};
