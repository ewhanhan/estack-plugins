import { execFile } from "node:child_process";
import { readFile, readdir, realpath } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";

import type { View } from "../drawing.ts";
import { openFiles } from "./desktop.ts";
import { findExtension } from "./vscode.ts";

const CODE = /\.(?:css|html|js)$/u;
const MAX_PLACES = 10;
const AROUND = 300;

// oxlint-disable-next-line typescript/strict-void-return -- It has a version of its own for `promisify`.
const run = promisify(execFile);

type File = { readonly name: string; readonly text: string };

const readDesktop = async () => {
  const archive = await openFiles();

  return await Promise.all(
    archive.paths
      .filter((name) => CODE.test(name))
      .map(
        async (name) =>
          ({ name, text: String(await archive.read(name)) }) satisfies File
      )
  );
};

const readVsCode = async () => {
  const extension = await findExtension();
  const names = await readdir(extension, { recursive: true });

  return await Promise.all(
    names
      .filter((name) => CODE.test(name))
      .map(
        async (name) =>
          ({
            name,
            text: await readFile(path.join(extension, name), "utf-8"),
          }) satisfies File
      )
  );
};

const readTerminal = async () => {
  const { stdout } = await run("which", ["claude"]);
  const name = await realpath(stdout.trim());

  return [{ name, text: await readFile(name, "latin1") }] satisfies File[];
};

const READERS = {
  desktop: readDesktop,
  terminal: readTerminal,
  vscode: readVsCode,
} satisfies Record<View["app"], () => Promise<readonly File[]>>;

const isApp = (name: string): name is View["app"] => name in READERS;

const findPlaces = ({ name, text }: File, words: string, around: number) => {
  const parts = text.split(words);

  return parts.slice(1).map((after, index) => ({
    name,
    code: [parts[index]?.slice(-around), words, after.slice(0, around)].join(
      ""
    ),
  }));
};

const [app = "", words = "", around = String(AROUND)] = process.argv.slice(2);

if (!isApp(app) || words === "") {
  throw new Error(
    `Say in which app to search, and for what: pnpm --filter mod-testing run search ${Object.keys(READERS).join("|")} "some words"`
  );
}

const files = await READERS[app]();

const places = new Map(
  files
    .flatMap((file) => findPlaces(file, words, Number(around)))
    .map(({ code, name }) => [code, name])
);

const shown = [...places].slice(0, MAX_PLACES);

for (const [code, name] of shown) {
  console.log(`--- ${name}\n${code.replaceAll(/\p{Cc}+/gu, " ")}\n`);
}

console.log(`Shown: ${shown.length} of ${places.size} places`);
