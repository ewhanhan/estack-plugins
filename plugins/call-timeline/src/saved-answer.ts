import type { EngineInterface } from "claude-code";
import { z } from "zod";

import { readFileEnd } from "./file-end.ts";
import { MAX_PNG_LENGTH } from "./pictures.ts";
import { SHELLS } from "./shells.ts";
import type { Answer } from "./tool.ts";

const PRINTED_NOTHING: ReadonlySet<string> = new Set(
  Array.from(SHELLS.keys(), (tool) => `(${tool} completed with no output)`)
);

const FILE_IS_EMPTY = "<system-reminder>";
const NO_REST = "\n… The rest can't be read.";
const MAX_PRINTED_LENGTH = 30_000;
const MAX_PICTURE_BYTES = MAX_PNG_LENGTH + 100;

const NUMBERED_LINE = /^ *(?<number>\d+)[\t→](?<line>.*)$/su;

const LARGE_OUTPUT =
  /^<persisted-output>\n[^\n]* saved to: (?<path>[^\n]+)\n\nPreview [^\n]*\n(?<preview>.*?)(?:\n\.\.\.)?\n<\/persisted-output>$/su;

const FAILED = /^Exit code \d+\n/u;
const LEFT_OUT = /\n\n\.{3} \[(?<length>\d+) characters truncated\] \.{3}\n\n/u;

const commandSchema = z.looseObject({
  backgroundTaskId: z.string().optional(),
  isImage: z.boolean().optional(),
  persistedOutputPath: z.string().optional(),
  stderr: z.string(),
  stdout: z.string(),
});

const emptiedFileSchema = z.looseObject({
  file: z.looseObject({ content: z.literal("") }),
  type: z.literal("text"),
});

const createEmptied = (tool: string, text: string) => {
  if (SHELLS.has(tool)) {
    return {
      isImage: text === "",
      persistedOutputPath: LARGE_OUTPUT.exec(text)?.groups?.["path"],
      stderr: "",
      stdout: "",
    };
  }

  const start = NUMBERED_LINE.exec(text)?.groups?.["number"];

  return tool === "Read" &&
    (start !== undefined || text.startsWith(FILE_IS_EMPTY))
    ? { file: { content: "", startLine: Number(start ?? 1) }, type: "text" }
    : undefined;
};

const findPrinted = (text: string, taskId: string | undefined) => {
  if (PRINTED_NOTHING.has(text)) {
    return "";
  }

  const lines = text.split("\n");

  const end = lines.findIndex(
    (line) => taskId !== undefined && line.includes(taskId)
  );

  return end === -1 ? text : lines.slice(0, end).join("\n");
};

const readEndOrKeepStart = async (
  $: EngineInterface,
  path: string,
  start: string
) => {
  try {
    const { isWhole, text } = await readFileEnd($, path);

    return { isWhole, stdout: text };
  } catch {
    return { stdout: `${start}${NO_REST}` };
  }
};

const readPicture = async ($: EngineInterface, path: string) => {
  try {
    const { size } = await $.fs.stat(path);

    return size > MAX_PICTURE_BYTES ? "" : await $.fs.read(path);
  } catch {
    return "";
  }
};

const restoreCommand = async (
  $: EngineInterface,
  command: z.infer<typeof commandSchema>,
  text: string
) => {
  const { persistedOutputPath: path, ...rest } = command;
  const isEmptied = command.stdout === "" && command.stderr === "";

  if (command.isImage === true) {
    return isEmptied
      ? {
          ...rest,
          stdout: path === undefined ? "" : await readPicture($, path),
        }
      : command;
  }

  if (path !== undefined) {
    const preview = LARGE_OUTPUT.exec(text)?.groups?.["preview"] ?? text;
    const start = isEmptied ? preview : command.stdout;

    return { ...rest, ...(await readEndOrKeepStart($, path, start)) };
  }

  return isEmptied
    ? { ...rest, stdout: findPrinted(text, command.backgroundTaskId) }
    : command;
};

const markCutEnd = (text: string) => {
  const [exit = ""] = FAILED.exec(text) ?? [];
  const leftOut = LEFT_OUT.exec(text);
  const kept = text.length - exit.length - (leftOut?.[0].length ?? 0);
  const printed = kept + Number(leftOut?.groups?.["length"] ?? 0);

  return printed === MAX_PRINTED_LENGTH ? `${text}${NO_REST}` : text;
};

const findLines = (text: string) =>
  text
    .split("\n")
    .flatMap((line) => NUMBERED_LINE.exec(line)?.groups?.["line"] ?? [])
    .join("\n");

/**
 * Puts back what is missing from a result.
 *
 * Of a large output, the result has only the start, and a file has all of it. The end
 * matters most, so that is read from the file. When the file is gone, the start stays,
 * and says that it is one. So does the output of a command that failed, which gets no
 * file: Claude Code keeps 30,000 characters of it, and then leaves out their middle.
 *
 * Behind an app, Claude Code empties what a command printed and what `Read` found once
 * the result is saved, and an older call of a subagent has no result at all. Then only
 * the text that Claude read is left. That has more in it: a line that names the task of
 * a command in the background, the numbers of the lines of a file, and reminders.
 *
 * A picture that a command printed has no text. Of a large one, a file has all of it. Of
 * the others, only that there was one is left, until the session is resumed.
 * `original-picture.ts` puts back those that `Read` found.
 */
export const restoreAnswer = async (
  $: EngineInterface,
  tool: string,
  answer: Answer
) => {
  const { isError, text } = answer;

  if (isError) {
    return SHELLS.has(tool) ? { ...answer, text: markCutEnd(text) } : answer;
  }

  const result = answer.result ?? createEmptied(tool, text);
  const { data: command } = commandSchema.safeParse(result);

  if (command !== undefined) {
    const restored = await restoreCommand($, command, text);

    return restored === command
      ? answer
      : ({ ...answer, result: restored } satisfies Answer);
  }

  const { data: read } = emptiedFileSchema.safeParse(result);

  if (read !== undefined) {
    const file = { ...read.file, content: findLines(text) };

    return { ...answer, result: { ...read, file } } satisfies Answer;
  }

  return answer;
};
