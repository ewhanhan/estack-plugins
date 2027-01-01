import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

import type { RenderElement } from "claude-code";

import { openApp } from "../app.ts";
import type { Clients } from "../app.ts";
import type { Mod } from "../mod.ts";
import { listParts, partSchema } from "../parts.ts";
import { createSession } from "../session.ts";

const STAGE = path.join(import.meta.dirname, "../../stage");

const findFolder = ({ root }: Mod) =>
  path.join(root, "test/out/visual/clients");

const findFile = (mod: Mod) => path.join(findFolder(mod), "clients.json");

const findCopy = (mod: Mod) => path.join(findFolder(mod), "stage");

const listModules = (tree: RenderElement) =>
  listParts(partSchema.parse(tree)).flatMap(({ props, type }) =>
    type === "Client" ? (props.module ?? []) : []
  );

const copyStage = async (mod: Mod, modules: ReadonlySet<string>) => {
  const copy = findCopy(mod);
  await cp(STAGE, copy, { recursive: true });

  await cp(path.join(mod.root, "plugin"), path.join(copy, "mod"), {
    filter: (file) => path.basename(file) !== ".claude-plugin",
    recursive: true,
  });

  const clients = [...modules].map((module) => {
    const file = JSON.stringify(`../mod/${module}`);

    return `${JSON.stringify(module)}: (Client, props) => h(Client, { ...props, module: ${file} }),`;
  });

  await writeFile(
    path.join(copy, "hooks/clients.tsx"),
    `export const CLIENTS = {\n${clients.join("\n")}\n};\n`
  );
};

const askForClients = async (mod: Mod) => {
  const folder = findFolder(mod);

  const session = await createSession({
    mod,
    scenario: {
      answer: () => {
        throw new Error("Nobody talks to Claude here.");
      },
    },
  });

  try {
    const app = await openApp({
      session,
      results: path.join(folder, "claude"),
      view: { app: "desktop", columns: 80, placement: "dock", rows: 40 },
    });

    try {
      return await app.readClients();
    } finally {
      await app.close();
    }
  } finally {
    await session.close(folder);
  }
};

/**
 * Stores what the apps need to run the `Client`s in the drawings of a mod: their code for the
 * desktop app, as Claude Code gives it to an app, and a copy of `stage` that has them for the
 * terminal. VS Code leaves a `Client` out.
 */
export const storeClients = async (
  mod: Mod,
  trees: readonly RenderElement[]
) => {
  const folder = findFolder(mod);
  await rm(folder, { force: true, recursive: true });
  const modules = new Set(trees.flatMap(listModules));

  if (modules.size > 0) {
    await mkdir(folder, { recursive: true });
    await copyStage(mod, modules);
    await writeFile(findFile(mod), JSON.stringify(await askForClients(mod)));
  }
};

/** Finds the mod that shows a drawing in a terminal. */
export const findStage = (mod: Mod, tree: RenderElement) =>
  listModules(tree).length === 0 ? STAGE : findCopy(mod);

/** Reads the code for the `Client`s in a drawing. Null when there is none in it. */
export const readClients = async (mod: Mod, tree: RenderElement) => {
  if (listModules(tree).length === 0) {
    return null;
  }

  // SAFETY: `storeClients` wrote the file.
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- See above.
  return JSON.parse(await readFile(findFile(mod), "utf-8")) as Clients;
};
