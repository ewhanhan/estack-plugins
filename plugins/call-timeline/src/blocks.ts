import { count, toLines, toPlain } from "./text.ts";

/**
 * A part of an expanded call. To show something in a new way, add a kind here,
 * and the type checker points to the one place that draws them.
 */
export type Block =
  | {
      readonly kind: "code";
      readonly language?: string;
      /** A path to tell the language from. It isn't drawn. */
      readonly path?: string;
      readonly source: string;
      /** The number of the first line. Without it, lines aren't numbered. */
      readonly startLine?: number;
    }
  | { readonly kind: "diff"; readonly path: string; readonly source: string }
  | {
      readonly alt: string;
      readonly height: number;
      readonly kind: "image";
      readonly png: string;
      readonly width: number;
    }
  | { readonly kind: "note"; readonly text: string }
  | { readonly kind: "output"; readonly text: string }
  | { readonly kind: "prose"; readonly text: string };

export type Hunk = {
  readonly lines: readonly string[];
  readonly newStart: number;
  readonly oldStart: number;
};

const MAX_LINES = 250;
const MAX_LINE_LENGTH = 400;

const cutLine = (line: string) =>
  line.length > MAX_LINE_LENGTH ? `${line.slice(0, MAX_LINE_LENGTH)}…` : line;

/** A few words about the call, or about what isn't shown. */
export const note = (text: string) => ({ kind: "note", text }) satisfies Block;

const noteHidden = (total: number, noun: "earlier line" | "more line") =>
  total > MAX_LINES ? [note(`… ${count(total - MAX_LINES, noun)}`)] : [];

/**
 * Source code. Like the other blocks, it is cut to what fits in the 100,000
 * characters that Claude Code draws at once, and says so.
 */
export const code = (
  text: string,
  hints: { language?: string; path?: string; startLine?: number }
) => {
  const lines = toLines(toPlain(text));
  const source = lines.slice(0, MAX_LINES).map(cutLine).join("\n");

  return [
    { ...hints, kind: "code", source },
    ...noteHidden(lines.length, "more line"),
  ] satisfies readonly Block[];
};

/** What a command printed. The end matters most, so the start is cut off. */
export const output = (text: string) => {
  const lines = toLines(toPlain(text).trim());
  const shown = lines.slice(-MAX_LINES).map(cutLine).join("\n");

  return shown === ""
    ? [note("No output")]
    : ([
        ...noteHidden(lines.length, "earlier line"),
        { kind: "output", text: shown },
      ] satisfies readonly Block[]);
};

/** Text for people, with Markdown in it. */
export const prose = (text: string) => {
  const lines = toLines(toPlain(text));

  return [
    { kind: "prose", text: lines.slice(0, MAX_LINES).join("\n") },
    ...noteHidden(lines.length, "more line"),
  ] satisfies readonly Block[];
};

const writeHunk = ({ lines, newStart, oldStart }: Hunk) => {
  const countWithout = (sign: string) =>
    lines.filter((line) => !line.startsWith(sign) && !line.startsWith("\\"))
      .length;

  return [
    `@@ -${oldStart},${countWithout("+")} +${newStart},${countWithout("-")} @@`,
    ...lines.map((line) => cutLine(toPlain(line))),
  ].join("\n");
};

/**
 * The changes to a file. The lines of each hunk are counted after the cut,
 * because Claude Code doesn't draw a diff whose counts are off.
 */
export const diff = (path: string, hunks: readonly Hunk[]) => {
  let total = 0;

  const kept = hunks.flatMap((hunk) => {
    const lines = hunk.lines.slice(0, Math.max(0, MAX_LINES - total));
    total += hunk.lines.length;

    return lines.length === 0 ? [] : [writeHunk({ ...hunk, lines })];
  });

  return [
    { kind: "diff", source: kept.join("\n"), path },
    ...noteHidden(total, "more line"),
  ] satisfies readonly Block[];
};
