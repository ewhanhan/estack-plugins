import type { Phase } from "../plugin/types/index.d.ts";
import { shortenEnd, toOneLine, toPlain } from "./text.ts";
import type { Answer } from "./tool.ts";
import { findTool } from "./tools.ts";

const MAX_PROBLEM_LENGTH = 160;
const ERROR_TAG = /<\/?tool_use_error>/gu;
const EXIT_CODE = /^Exit code (?<code>\d+)$/mu;
const ECHOED_COMMAND = /^[$>] /u;
const FAILED_TEST = /^[×✖✗✘]/u;

const COMPLAINT =
  /\b(?:cannot|denied|error|exception|fail(?:ed|s|ure)?|fatal|no such|not found|panic)\b/iu;

const ALL_CLEAR = /\b(?:0|no) (?:errors?|fail)/iu;

const isProblem = (line: string) =>
  (FAILED_TEST.test(line) || COMPLAINT.test(line)) && !ALL_CLEAR.test(line);

/**
 * Finds the line of an error that says what went wrong: the first that looks
 * like it, or else the last one, where many programs say it.
 */
export const findProblem = (text: string) => {
  const lines = toPlain(text.replaceAll(ERROR_TAG, ""))
    .split("\n")
    .map((line) => line.trim())
    .filter(
      (line) =>
        line !== "" && !EXIT_CODE.test(line) && !ECHOED_COMMAND.test(line)
    );

  return shortenEnd(
    toOneLine(lines.find(isProblem) ?? lines.at(-1) ?? ""),
    MAX_PROBLEM_LENGTH
  );
};

const isMistake = (text: string) =>
  text.startsWith("<tool_use_error>") && !text.includes("denied by your perm");

export type Run = {
  readonly isAborted: boolean;
  /** How long it ran. Null when it never ran. */
  readonly ms: number | null;
  readonly tool: string;
};

/**
 * Reads how a call ended.
 *
 * An error of a call that never ran is either a mistake in the call, such as an
 * edit of text that isn't in the file, or a refusal. Claude Code tags only the
 * mistakes, and one kind of refusal: a file that a rule keeps from Claude.
 *
 * A person who refuses a call also stops the turn, as when they stop a call that
 * runs. Either way there is no problem to show: they know what they did.
 */
export const readOutcome = (answer: Answer, { isAborted, ms, tool }: Run) => {
  if (!answer.isError) {
    return {
      kind: "done",
      note: findTool(tool).readNote({ answer, input: null }),
      problem: "",
      ms,
    } satisfies Phase;
  }

  if (isAborted) {
    return {
      kind: ms === null ? "denied" : "stopped",
      note: "",
      problem: "",
      ms,
    } satisfies Phase;
  }

  const exitCode = EXIT_CODE.exec(answer.text)?.groups?.["code"];

  return {
    kind: ms !== null || isMistake(answer.text) ? "failed" : "denied",
    note: exitCode === undefined ? "" : `exit ${exitCode}`,
    problem: findProblem(answer.text),
    ms,
  } satisfies Phase;
};
