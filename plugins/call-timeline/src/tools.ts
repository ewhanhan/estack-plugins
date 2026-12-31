import { z } from "zod";

import type { Subject } from "../plugin/types/index.d.ts";
import { code, diff, note, output, prose } from "./blocks.ts";
import type { Block } from "./blocks.ts";
import { toFileUrl } from "./file-url.ts";
import { splitPath } from "./paths.ts";
import { count, shortenEnd, toLines, toOneLine } from "./text.ts";
import { anyTool, defineTool } from "./tool.ts";
import type { Tool } from "./tool.ts";

const MAX_LINE_LENGTH = 4096;
const KB = 1024;
const PNG_HEADER = "iVBORw0KGgoAAAANSUhEUg";

/** The largest PNG file that Claude Code draws. */
export const MAX_PNG_BYTES = 2 * KB * KB;

const MAX_DRAWN_PNG_LENGTH = Math.floor((MAX_PNG_BYTES * 4) / 3);

const toPath = (text: string) => ({ kind: "path", text }) satisfies Subject;
const toText = (text: string) => ({ kind: "text", text }) satisfies Subject;

const toLine = (text: string) => shortenEnd(toOneLine(text), MAX_LINE_LENGTH);

const lineSchema = z.string().transform(toLine);

const hunksSchema = z.array(
  z.object({
    lines: z.array(z.string()),
    newStart: z.number(),
    oldStart: z.number(),
  })
);

const writeNumber = (amount: number) =>
  amount.toLocaleString("en-US", { maximumFractionDigits: 1 });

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
    .optional(),
  originalSize: z.number(),
});

const writeSize = (bytes: number) => {
  const size = Math.ceil(bytes / KB);

  return size < KB ? `${writeNumber(size)} KB` : `${writeNumber(size / KB)} MB`;
};

const explainImage = (
  { base64, dimensions, originalSize }: z.infer<typeof imageSchema>,
  path: string
) => {
  const name = toLine(splitPath(path).name);

  const facts = [
    ...(dimensions === undefined
      ? []
      : [`${dimensions.originalWidth}×${dimensions.originalHeight}`]),
    writeSize(originalSize),
  ].join(" · ");

  const drawing =
    dimensions === undefined ||
    !base64.startsWith(PNG_HEADER) ||
    base64.length > MAX_DRAWN_PNG_LENGTH
      ? null
      : {
          alt: name,
          height: dimensions.originalHeight,
          png: base64,
          width: dimensions.originalWidth,
        };

  return {
    drawing,
    caption: drawing === null ? `${name} · ${facts}` : facts,
    href: toFileUrl(path),
    kind: "image",
  } satisfies Block;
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
  answered: (result) => code(result.new_source, { language: result.language }),
});

const bash = defineTool({
  input: z.object({ command: z.string() }),
  result: z.object({
    backgroundTaskId: z.string().optional(),
    stderr: z.string(),
    stdout: z.string(),
  }),
  subject: (input) => toText(input.command),
  note: (result) =>
    result.backgroundTaskId === undefined ? "" : "in background",
  asked: (input) => code(input.command, { language: "bash" }),
  answered: (result, input) => [
    ...code(input.command, { language: "bash" }),
    ...output([result.stdout, result.stderr].filter(Boolean).join("\n")),
  ],
});

const webFetch = defineTool({
  input: z.object({ url: lineSchema }),
  result: z.object({ code: z.number(), result: z.string() }),
  subject: (input) => toText(input.url),
  note: (result) => `HTTP ${result.code}`,
  asked: (input) => [note(input.url)],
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
  ["Agent", agent],
  ["Bash", bash],
  ["Edit", edit],
  ["NotebookEdit", notebookEdit],
  ["Read", read],
  ["WebFetch", webFetch],
  ["WebSearch", webSearch],
  ["Write", write],
]);

/**
 * Finds what the timeline knows about a tool. To show another tool better than
 * `anyTool` does, define it above and add it to `TOOLS`.
 *
 * Paths, addresses and searches are read as one line without terminal codes, because a
 * single control character keeps the whole pane from being drawn.
 *
 * Terminals draw only PNG, so `Read` describes other pictures in words. Every picture
 * has a link to its file, which needs the path as it came. It looks
 * at the picture itself, because one bad picture keeps the whole pane from being
 * drawn. `Write` shows a new file whole, because it has no changes. An `Agent` in
 * the background has no report to show: that comes later, in the conversation.
 */
export const findTool = (name: string) => TOOLS.get(name) ?? anyTool;

const readMcpName = (tool: string) => {
  const [prefix, server, ...action] = tool.split("__");

  return prefix === "mcp" && server !== undefined && action.length > 0
    ? { action: action.join("__"), server }
    : null;
};

/** Whether a tool belongs to an MCP server. */
export const isMcpTool = (tool: string) => readMcpName(tool) !== null;

/**
 * Names a tool. For one of an MCP server that is what it does, and then whose it is, as
 * in `create_issue (github)`. Where that is longer than `maxLength`, only what it does is
 * left, which can still be longer.
 */
export const nameTool = (
  tool: string,
  maxLength = Number.POSITIVE_INFINITY
) => {
  const name = readMcpName(tool);

  if (name === null) {
    return tool;
  }

  const whole = `${name.action} (${name.server})`;

  return whole.length > maxLength ? name.action : whole;
};
