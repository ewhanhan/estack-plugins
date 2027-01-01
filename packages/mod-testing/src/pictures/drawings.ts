import { execFile } from "node:child_process";
import { cp, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";

import type { RenderElement } from "claude-code";
import { z } from "zod";

import type { Drawing } from "../drawing.ts";
import { MARK } from "../kit.ts";
import type { Mod } from "../mod.ts";
import { storeClients } from "./clients.ts";

const HANDLE = /"handle":\d+/gu;
const MAX_OUTPUT = 100_000_000;

// oxlint-disable-next-line typescript/strict-void-return -- It has a version of its own for `promisify`.
const run = promisify(execFile);

const failedSchema = z.object({
  code: z.number(),
  stderr: z.string(),
  stdout: z.string(),
});

const isDrawing = (line: string) => line.startsWith(MARK);

const findFolder = ({ root }: Mod) => path.join(root, "test/out/visual");

const findFile = (mod: Mod) => path.join(findFolder(mod), "drawings.json");

const copyCases = async (mod: Mod) => {
  const copy = path.join(findFolder(mod), "plugin");
  await rm(copy, { force: true, recursive: true });

  await cp(path.join(mod.root, "plugin"), copy, {
    filter: (file) => !file.endsWith(".test.ts"),
    recursive: true,
  });

  await rename(
    path.join(copy, "test/draw.ts"),
    path.join(copy, "test/draw.test.ts")
  );

  return copy;
};

const runTests = async (folder: string) => {
  try {
    const output = await run("claude", ["plugin", "test", "."], {
      cwd: folder,
      maxBuffer: MAX_OUTPUT,
    });

    return { ...output, code: 0 };
  } catch (error) {
    const { data } = failedSchema.safeParse(error);

    if (data === undefined) {
      throw error;
    }

    return data;
  }
};

/**
 * Lets the mod draw all its cases in Claude Code's test kit, and stores what it drew for
 * `readDrawings`.
 *
 * The cases are in `plugin/test/draw.ts`, which calls `storeDrawing` for each drawing. They
 * aren't a test, so their file isn't called like one, and `claude plugin test .` leaves it
 * out. This runs it in a copy of the plugin, where it has such a name and is alone. A handle
 * gets another number each time, so all of them become 0.
 *
 * The code of a `Client` isn't in a drawing, so this stores what the apps need to run it.
 */
export const drawCases = async (mod: Mod) => {
  const { code, stderr, stdout } = await runTests(await copyCases(mod));
  const lines = `${stdout}\n${stderr}`.split("\n");

  const drawings = lines
    .filter(isDrawing)
    .map((line) => line.slice(MARK.length).replaceAll(HANDLE, '"handle":0'));

  if (code !== 0 || drawings.length === 0) {
    const words = lines.filter((line) => !isDrawing(line)).join("\n");

    throw new Error(`The test kit couldn't draw every case.\n${words}`);
  }

  await writeFile(findFile(mod), `[${drawings.join(",\n")}]`);

  const stored = await readDrawings(mod);

  await storeClients(
    mod,
    stored.map(({ tree }) => tree)
  );
};

/** Reads what the mod drew in all its cases when `drawCases` ran last. */
export const readDrawings = async (mod: Mod) =>
  // SAFETY: `drawCases` wrote the file.
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- See above.
  JSON.parse(await readFile(findFile(mod), "utf-8")) as readonly Drawing[];

/**
 * Reads what a mod drew once from a file, such as what it drew when somebody took a
 * screenshot of the real app.
 */
export const readTree = async (file: string) =>
  // SAFETY: The caller names a file with the `tree` of a drawing.
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- See above.
  JSON.parse(await readFile(file, "utf-8")) as RenderElement;
