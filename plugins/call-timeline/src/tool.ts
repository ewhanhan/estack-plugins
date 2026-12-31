import { z } from "zod";

import type { Subject } from "../plugin/types/index.d.ts";
import { code, output } from "./blocks.ts";
import type { Block } from "./blocks.ts";

/** What came back from a call. */
export type Answer = {
  readonly isError: boolean;
  readonly result: unknown;
  /** The result as Claude reads it. */
  readonly text: string;
};

/** A call as Claude Code hands it over. There is no answer while it runs. */
export type Use = {
  readonly answer: Answer | null;
  readonly input: unknown;
};

/**
 * What the timeline can tell about the calls of a tool. Their inputs and results
 * come from outside: other versions of Claude Code, MCP servers and saved
 * conversations. So each of these takes any call, and never throws.
 */
export type Tool = {
  /** Shows the call when it is expanded. */
  readonly explain: (use: Use) => readonly Block[];
  /** One fact about the result, for the call's row. Empty when there is none. */
  readonly readNote: (use: Use) => string;
  /** What the call is about, for its row. */
  readonly readSubject: (use: Use) => Subject;
};

/** A tool in terms of its own input and result, which `defineTool` has checked. */
export type ToolSpec<Input, Result> = {
  readonly answered: (result: Result, input: Input) => readonly Block[];
  /** Shows a call that has no result: it still runs, or it failed. */
  readonly asked: (input: Input) => readonly Block[];
  readonly input: z.ZodType<Input>;
  readonly note: (result: Result) => string;
  readonly result: z.ZodType<Result>;
  readonly subject: (input: Input) => Subject;
};

const PATHS = ["file_path", "notebook_path", "path"];

const TEXTS = [
  "command",
  "pattern",
  "query",
  "url",
  "description",
  "skill",
  "prompt",
];

const ID_NAME = /(?:^(?:gu|u|uu)?id|[_-]id|Id|ID)s?$/u;
const UUID = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/iu;

const textsSchema = z
  .record(z.string(), z.string().optional().catch(undefined))
  .catch({});

const structureSchema = z.union([
  z.array(z.json()),
  z.record(z.string(), z.json()),
]);

const explainText = (text: string) => {
  try {
    const structure = structureSchema.parse(JSON.parse(text));

    return code(JSON.stringify(structure, null, 2), { language: "json" });
  } catch {
    return output(text);
  }
};

/**
 * Any tool that has no entry of its own in `tools.ts`, such as those of MCP
 * servers. Many of these answer in JSON.
 *
 * Such a call is about its first text with a name that promises something to read. Else
 * it is about the first that is no ID, because an ID tells people nothing.
 */
export const anyTool: Tool = {
  explain: ({ answer, input }) => [
    ...code(JSON.stringify(input, null, 2), { language: "json" }),
    ...(answer === null ? [] : explainText(answer.text)),
  ],
  readNote: () => "",
  readSubject: ({ input }) => {
    const texts = textsSchema.parse(input);

    const find = (names: readonly string[]) =>
      names.map((name) => texts[name] ?? "").find((text) => text.trim() !== "");

    const path = find(PATHS);
    const names = Object.keys(texts);

    const readable = names.filter(
      (name) => !ID_NAME.test(name) && !UUID.test(texts[name] ?? "")
    );

    return path === undefined
      ? { kind: "text", text: find([...TEXTS, ...readable, ...names]) ?? "" }
      : { kind: "path", text: path };
  },
};

/**
 * Makes a tool from what is known about its input and result. A call that
 * doesn't look like that is shown as `anyTool` shows it.
 */
export const defineTool = <Input, Result>(spec: ToolSpec<Input, Result>) => {
  const readResult = ({ answer }: Use) =>
    answer === null || answer.isError
      ? undefined
      : spec.result.safeParse(answer.result).data;

  return {
    explain: (use) => {
      const { data: input } = spec.input.safeParse(use.input);
      const result = readResult(use);

      if (input === undefined) {
        return anyTool.explain(use);
      }

      return result === undefined
        ? [
            ...spec.asked(input),
            ...(use.answer === null ? [] : explainText(use.answer.text)),
          ]
        : spec.answered(result, input);
    },
    readNote: (use) => {
      const result = readResult(use);

      return result === undefined ? "" : spec.note(result);
    },
    readSubject: (use) => {
      const { data: input } = spec.input.safeParse(use.input);

      return input === undefined
        ? anyTool.readSubject(use)
        : spec.subject(input);
    },
  } satisfies Tool;
};
