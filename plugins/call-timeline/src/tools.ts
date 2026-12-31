import { z } from "zod";

import type { Subject } from "../plugin/types/index.d.ts";
import { code, diff, note, output, prose } from "./blocks.ts";
import type { Block } from "./blocks.ts";
import { toFileUrl } from "./file-url.ts";
import { readCells } from "./notebook.ts";
import { splitPath } from "./paths.ts";
import { picture, readPrinted } from "./pictures.ts";
import { SHELLS } from "./shells.ts";
import { count, shortenEnd, toLines, toOneLine, writeNumber } from "./text.ts";
import { anyTool, defineTool } from "./tool.ts";
import type { Tool } from "./tool.ts";

const MAX_LINE_LENGTH = 4096;
const NOTEBOOK = /\.ipynb$/iu;

const toPath = (text: string) => ({ kind: "path", text }) satisfies Subject;
const toText = (text: string) => ({ kind: "text", text }) satisfies Subject;

const toLine = (text: string) => shortenEnd(toOneLine(text), MAX_LINE_LENGTH);

const lineSchema = z.string().transform(toLine);
const descriptionSchema = lineSchema.pipe(z.string().min(1));

const hunksSchema = z.array(
  z.object({
    lines: z.array(z.string()),
    newStart: z.number(),
    oldStart: z.number(),
  })
);

const countChanges = (hunks: z.infer<typeof hunksSchema>) => {
  const lines = hunks.flatMap((hunk) => hunk.lines);

  const countSign = (sign: string) =>
    writeNumber(lines.filter((line) => line.startsWith(sign)).length);

  return `+${countSign("+")} −${countSign("-")}`;
};

/** A picture as the result of a call has it: as a file, and as Claude got it. */
export const imageSchema = z.object({
  base64: z.string(),
  dimensions: z
    .object({ originalHeight: z.number(), originalWidth: z.number() })
    .optional()
    .catch(undefined),
  originalSize: z.number(),
});

const explainImage = (
  { base64, dimensions, originalSize }: z.infer<typeof imageSchema>,
  path: string
) =>
  picture({
    base64,
    bytes: originalSize,
    href: toFileUrl(path),
    name: toLine(splitPath(path).name),
    size:
      dimensions === undefined
        ? null
        : {
            height: dimensions.originalHeight,
            width: dimensions.originalWidth,
          },
  });

const linkToPicture = (path: string) =>
  ({
    caption: toLine(splitPath(path).name),
    drawing: null,
    href: toFileUrl(path),
    kind: "image",
  }) satisfies Block;

const readInText = (text: string, path: string) => {
  if (text === "") {
    return [linkToPicture(path)];
  }

  if (NOTEBOOK.test(path)) {
    const { language, source } = readCells(text);

    return code(source, { language });
  }

  return output(text);
};

const read = defineTool({
  input: z.object({ file_path: z.string() }),
  result: z.discriminatedUnion("type", [
    z.object({
      file: z.object({ content: z.string(), startLine: z.number() }),
      type: z.literal("text"),
    }),
    z.object({ file: imageSchema, type: z.literal("image") }),
  ]),
  subject: (input) => toPath(toLine(input.file_path)),
  note: (result) =>
    result.type === "text"
      ? count(toLines(result.file.content).length, "line")
      : "image",
  asked: () => [],
  answeredInText: (text, input) => readInText(text, input.file_path),
  answered: (result, input) =>
    result.type === "text"
      ? code(result.file.content, {
          path: toLine(input.file_path),
          startLine: result.file.startLine,
        })
      : [explainImage(result.file, input.file_path)],
});

const edit = defineTool({
  input: z.object({
    file_path: lineSchema,
    new_string: z.string(),
    old_string: z.string(),
  }),
  result: z.object({ structuredPatch: hunksSchema }),
  subject: (input) => toPath(input.file_path),
  note: (result) => countChanges(result.structuredPatch),
  asked: (input) => [
    note("Replace"),
    ...code(input.old_string, { path: input.file_path }),
    note("with"),
    ...code(input.new_string, { path: input.file_path }),
  ],
  answeredInText: () => [],
  answered: (result, input) => diff(input.file_path, result.structuredPatch),
});

const write = defineTool({
  input: z.object({ content: z.string(), file_path: lineSchema }),
  result: z.object({
    content: z.string(),
    structuredPatch: hunksSchema,
    type: z.enum(["create", "update"]),
  }),
  subject: (input) => toPath(input.file_path),
  note: (result) =>
    result.type === "create"
      ? `+${writeNumber(toLines(result.content).length)}`
      : countChanges(result.structuredPatch),
  asked: (input) =>
    code(input.content, { path: input.file_path, startLine: 1 }),
  answeredInText: () => [],
  answered: (result, input) =>
    result.type === "create"
      ? code(result.content, { path: input.file_path, startLine: 1 })
      : diff(input.file_path, result.structuredPatch),
});

const notebookEdit = defineTool({
  input: z.object({ new_source: z.string(), notebook_path: lineSchema }),
  result: z.object({ language: z.string(), new_source: z.string() }),
  subject: (input) => toPath(input.notebook_path),
  note: () => "",
  asked: (input) => code(input.new_source, {}),
  answeredInText: () => [],
  answered: (result) => code(result.new_source, { language: result.language }),
});

const explainPrinted = (text: string) => {
  if (text === "") {
    return [note("The command printed a picture, which can't be shown now.")];
  }

  const printed = readPrinted(text);

  return printed === null ? output(text) : [printed];
};

const commandSchema = z.object({
  command: z.string(),
  description: descriptionSchema.optional().catch(undefined),
});

const printedSchema = z.object({
  backgroundTaskId: z.string().optional(),
  isImage: z.boolean().default(false),
  isWhole: z.boolean().default(true),
  stderr: z.string(),
  stdout: z.string(),
});

const defineShell = (language: string) => {
  const explainCommand = ({
    command,
    description,
  }: z.infer<typeof commandSchema>) => [
    ...(description === undefined ? [] : [note(description)]),
    ...code(command, { language }),
  ];

  return defineTool({
    input: commandSchema,
    result: printedSchema,
    subject: ({ command, description }) => toText(description ?? command),
    note: (result) => {
      if (result.isImage) {
        return "image";
      }

      return result.backgroundTaskId === undefined ? "" : "in background";
    },
    asked: explainCommand,
    answered: (result, input) => [
      ...explainCommand(input),
      ...(result.isImage
        ? [
            ...explainPrinted(result.stdout),
            ...(result.stderr === "" ? [] : output(result.stderr)),
          ]
        : output([result.stdout, result.stderr].filter(Boolean).join("\n"), {
            isWhole: result.isWhole,
          })),
    ],
  });
};

const watchSchema = z.object({ description: descriptionSchema });

const monitor: Tool = {
  ...anyTool,
  readSubject: (use) => {
    const { data } = watchSchema.safeParse(use.input);

    return data === undefined
      ? anyTool.readSubject(use)
      : toText(data.description);
  },
};

const webFetch = defineTool({
  input: z.object({ url: lineSchema }),
  result: z.object({ code: z.number(), result: z.string() }),
  subject: (input) => toText(input.url),
  note: (result) => `HTTP ${result.code}`,
  asked: (input) => [note(input.url)],
  answeredInText: (text) => prose(text),
  answered: (result, input) => [note(input.url), ...prose(result.result)],
});

const webSearch = defineTool({
  input: z.object({ query: lineSchema }),
  result: z.object({
    results: z.array(
      z.union([
        z.string().transform(() => []),
        z
          .object({
            content: z.array(z.object({ title: z.string(), url: z.string() })),
          })
          .transform(({ content }) => content),
      ])
    ),
  }),
  subject: (input) => toText(input.query),
  note: (result) => count(result.results.flat().length, "result"),
  asked: (input) => [note(input.query)],
  answered: (result, input) => [
    note(input.query),
    ...output(
      result.results
        .flat()
        .map(({ title, url }) => `${title}\n${url}`)
        .join("\n\n")
    ),
  ],
});

const toolSearch = defineTool({
  input: z.object({ query: lineSchema }),
  result: z.object({ matches: z.array(z.string()) }),
  subject: (input) => toText(input.query),
  note: () => "",
  asked: (input) => [note(input.query)],
  answered: (result, input) => [
    note(input.query),
    ...output(result.matches.join("\n"), { none: "No tools found" }),
  ],
});

const agent = defineTool({
  input: z.object({ description: z.string(), prompt: z.string() }),
  result: z.object({
    content: z.array(z.object({ text: z.string() })).default([]),
    status: z.string(),
    totalToolUseCount: z.number().optional(),
  }),
  subject: (input) => toText(input.description),
  note: (result) =>
    result.totalToolUseCount === undefined
      ? "in background"
      : count(result.totalToolUseCount, "call"),
  asked: (input) => prose(input.prompt),
  answered: (result, input) => [
    ...prose(input.prompt),
    ...result.content.flatMap(({ text }) => prose(text)),
  ],
});

const TOOLS: ReadonlyMap<string, Tool> = new Map([
  ...Array.from(
    SHELLS,
    ([tool, language]) => [tool, defineShell(language)] as const
  ),
  ["Agent", agent],
  ["Edit", edit],
  ["Monitor", monitor],
  ["NotebookEdit", notebookEdit],
  ["Read", read],
  ["ToolSearch", toolSearch],
  ["WebFetch", webFetch],
  ["WebSearch", webSearch],
  ["Write", write],
]);

/**
 * Finds what the timeline knows about a tool. To show another tool better than
 * `anyTool` does, define it above and add it to `TOOLS`.
 *
 * Paths, addresses, searches and the descriptions of commands are read as one line
 * without terminal codes, because a single control character keeps the whole pane from
 * being drawn.
 *
 * Claude describes most commands in a few words, which say more in a short line than the
 * start of the command does. That is Claude's word for it, so an expanded call has the
 * command itself below.
 *
 * Every picture that `Read` found has a link to its file, which needs the path as it
 * came. `Write` shows a new file whole, because it has no changes. An `Agent` in
 * the background has no report to show: that comes later, in the conversation.
 *
 * What Claude reads of an edit only says that it worked. So when an edit has no result,
 * it shows what Claude asked for. A picture that `Read` found has no text.
 */
export const findTool = (name: string) => TOOLS.get(name) ?? anyTool;

/**
 * Names a tool. For one of an MCP server that is what it does, and then whose it is, as
 * in `create_issue (github)`. Where that is longer than `maxLength`, only what it does is
 * left, which can still be longer.
 */
export const nameTool = (
  tool: string,
  maxLength = Number.POSITIVE_INFINITY
) => {
  const [prefix, server = "", ...rest] = tool.split("__");
  const action = rest.join("__");

  if (prefix !== "mcp" || server === "" || action === "") {
    return tool;
  }

  const whole = `${action} (${server})`;

  return whole.length > maxLength ? action : whole;
};
