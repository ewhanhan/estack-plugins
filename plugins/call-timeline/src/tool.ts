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
  /**
   * Shows the result when only its text is known. Of the older calls of a subagent,
   * Claude Code keeps no more than that. Without this, the text is output.
   */
  readonly answeredInText?: (text: string, input: Input) => readonly Block[];
  /** Shows what the call was given, while it has no result to show with it. */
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
  "jql",
  "cql",
  "url",
  "title",
  "subject",
  "name",
  "summary",
  "description",
  "skill",
  "message",
  "body",
  "prompt",
];

const SECRET_NAME =
  /^value$|pass(?:code|phrase|wd|word)|secret|token|credential|api[_-]?key/iu;

const UUID = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/iu;

const textsSchema = z
  .record(z.string(), z.string().optional().catch(undefined))
  .catch({});

const structureSchema = z.union([
  z.array(z.json()),
  z.record(z.string(), z.json()),
]);

/** Claude Code puts tags around the error of a call that is a mistake. */
export const removeErrorTags = (text: string) =>
  text.replaceAll(/<\/?tool_use_error>/gu, "");

const explainText = (text: string) => {
  try {
    const structure = structureSchema.parse(JSON.parse(text));

    return code(JSON.stringify(structure, null, 2), { language: "json" });
  } catch {
    return output(text, { none: "The result has no text" });
  }
};

const explainAnswer = ({ isError, text }: Answer) =>
  explainText(isError ? removeErrorTags(text) : text);

/**
 * Any tool that has no entry of its own in `tools.ts`, such as those of MCP
 * servers. Many of these answer in JSON.
 *
 * Such a call is about the text whose name is the first in `TEXTS`. Else it is about its
 * first text, which mostly says what the call works on, such as `ENG-123`. A UUID
 * tells people nothing, so any other text comes before it.
 *
 * The row of a call is always in view, so it never shows what may be a password, such as
 * the `value` that a browser fills in.
 */
export const anyTool: Tool = {
  explain: ({ answer, input }) => [
    ...code(JSON.stringify(input, null, 2), { language: "json" }),
    ...(answer === null ? [] : explainAnswer(answer)),
  ],
  readNote: () => "",
  readSubject: ({ input }) => {
    const texts = new Map(
      Object.entries(textsSchema.parse(input)).flatMap(([name, text = ""]) =>
        text.trim() === "" || SECRET_NAME.test(name)
          ? []
          : [[name, text] as const]
      )
    );

    const find = (names: readonly string[]) =>
      names.flatMap((name) => texts.get(name) ?? []).at(0);

    const path = find(PATHS);

    if (path !== undefined) {
      return { kind: "path", text: path };
    }

    const all = [...texts.values()];
    const readable = all.find((text) => !UUID.test(text));

    return { kind: "text", text: find(TEXTS) ?? readable ?? all[0] ?? "" };
  },
};

/**
 * Makes a tool from what is known about its input and result. A call that
 * doesn't look like that is shown as `anyTool` shows it.
 */
export const defineTool = <Input, Result>(spec: ToolSpec<Input, Result>) => {
  const explainWithoutResult = (answer: Answer, input: Input) =>
    answer.isError || spec.answeredInText === undefined
      ? explainAnswer(answer)
      : spec.answeredInText(answer.text, input);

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
            ...(use.answer === null
              ? []
              : explainWithoutResult(use.answer, input)),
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
