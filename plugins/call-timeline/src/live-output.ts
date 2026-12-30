import type { EngineInterface } from "claude-code";

/** A command that runs, and what helps to find the file with its output. */
export type ShellRun = {
  /** Whether no other command ran at the same time, whose file it could be. */
  isAlone: boolean;
  /** The files that were there before the command started. */
  readonly known: Promise<ReadonlySet<string>>;
};

const TAIL_BYTES = 16_384;

const SHELLS: ReadonlySet<string> = new Set(["Bash", "Monitor", "PowerShell"]);

/** Whether the output of a tool goes to such a file. */
export const isShell = (tool: string) => SHELLS.has(tool);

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
        .map(({ name, size }) => ({ path: `${folder}/${name}`, size }));
    })
  );

  return files.flat();
};

const listKnown = async ($: EngineInterface) => {
  const outputs = await listOutputs($);

  return new Set(outputs.map(({ path }) => path));
};

/**
 * Prepares to find the output of a command. Call it for every command, with
 * the ones that are running, and wait for `known` before the command starts.
 */
export const watchShell = (
  $: EngineInterface,
  running: readonly ShellRun[]
) => {
  for (const other of running) {
    other.isAlone = false;
  }

  return {
    isAlone: running.length === 0,
    known: listKnown($),
  } satisfies ShellRun;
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
export const readLiveOutput = async ($: EngineInterface, run: ShellRun) => {
  if (!run.isAlone) {
    return null;
  }

  const known = await run.known;
  const outputs = await listOutputs($);
  const [file, ...others] = outputs.filter(({ path }) => !known.has(path));

  return file === undefined || others.length > 0
    ? null
    : await $.fs.read(file.path, {
        length: TAIL_BYTES,
        offset: Math.max(0, file.size - TAIL_BYTES),
      });
};
