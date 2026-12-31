import type { EngineInterface } from "claude-code";

import { readFileEnd } from "./file-end.ts";
import { startCommand } from "./flights.ts";
import { SHELLS } from "./shells.ts";
import { changeFlights } from "./state.ts";

/**
 * Whether Claude Code writes the output of a tool to a file while it runs. Monitor isn't
 * one of the shells, because its answer has another form.
 */
export const hasLiveOutput = (tool: string) =>
  SHELLS.has(tool) || tool === "Monitor";

const listFolderIfAny = async ($: EngineInterface, folder: string) => {
  try {
    return await $.fs.list(folder);
  } catch {
    return [];
  }
};

const listOutputs = async ($: EngineInterface) => {
  const temporary = (await $.env.get("CLAUDE_CODE_TMPDIR")) ?? "/tmp";
  const root = await $.session.root();
  const project = root.replaceAll(/[^\dA-Za-z]/gu, "-");
  const session = await $.session.id();
  const users = await listFolderIfAny($, temporary);

  const folders = users
    .filter(({ name }) => name.startsWith("claude-"))
    .map(({ name }) => `${temporary}/${name}/${project}/${session}/tasks`);

  const files = await Promise.all(
    folders.map(async (folder) => {
      const entries = await listFolderIfAny($, folder);

      return entries
        .filter(({ kind, name }) => kind === "file" && name.endsWith(".output"))
        .map(({ name }) => `${folder}/${name}`);
    })
  );

  return files.flat();
};

/** Prepares to find the output of a command. Wait for it before the command starts. */
export const watchCommand = async ($: EngineInterface, id: string) => {
  const files = await listOutputs($);

  await changeFlights($, (all) => startCommand(all, id, files));
};

/**
 * Reads the last lines that a command has printed before it finishes. Null when it
 * isn't clear which file has them.
 *
 * Claude Code has no API for this, but it writes the output to a file of its own
 * while the command runs. Where that file is, and that it exists, is not documented,
 * and nothing says which file belongs to which command. So this reads only what it is
 * sure of, and when a version of Claude Code changes the file, it finds nothing.
 *
 * To remove the feature, delete this module and what imports it.
 */
export const readLiveOutput = async (
  $: EngineInterface,
  earlierFiles: readonly string[] | null
) => {
  if (earlierFiles === null) {
    return null;
  }

  const outputs = await listOutputs($);

  const [file, ...others] = outputs.filter(
    (path) => !earlierFiles.includes(path)
  );

  return file === undefined || others.length > 0
    ? null
    : await readFileEnd($, file);
};
