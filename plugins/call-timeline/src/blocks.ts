import { count, shortenEnd, toLines, toPlain } from "./text.ts";

/** A picture that some terminals draw. */
export type Drawing = {
  /** What stands in its place in the others. */
  readonly alt: string;
  readonly height: number;
  readonly png: string;
  readonly width: number;
};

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
      /** What is written below it. It doesn't repeat the `alt` of the drawing. */
      readonly caption: string;
      /** Null when no terminal can draw it. */
      readonly drawing: Drawing | null;
      /** The address of its file. Null when a link can't have it. */
      readonly href: string | null;
      readonly kind: "image";
    }
  | { readonly kind: "note"; readonly text: string }
  | { readonly kind: "output"; readonly text: string }
  | { readonly kind: "prose"; readonly text: string };

export type Hunk = {
  readonly lines: readonly string[];
  readonly newStart: number;
  readonly oldStart: number;
};

const MAX_LENGTH = 30_000;
const MAX_LINES = 250;
const MAX_LINE_LENGTH = 400;
const MAX_PARAGRAPH_LENGTH = 4000;

const takeFitting = (lines: readonly string[], maxLineLength: number) => {
  const fitting: string[] = [];
  let length = 0;

  for (const line of lines.slice(0, MAX_LINES)) {
    const short = shortenEnd(line, maxLineLength);
    length += short.length;

    if (length > MAX_LENGTH) {
      break;
    }

    fitting.push(short);
  }

  return fitting;
};

/** A few words about the call, or about what isn't shown. */
export const note = (text: string) => ({ kind: "note", text }) satisfies Block;

const noteHidden = (hidden: number, noun: "earlier line" | "more line") =>
  hidden > 0 ? [note(`… ${count(hidden, noun)}`)] : [];

/**
 * Source code. Like the other blocks it is cut, and says so. Claude Code draws 100,000
 * characters of a pane and leaves out the rest, so without the cut the calls below it
 * would disappear.
 */
export const code = (
  text: string,
  hints: { language?: string; path?: string; startLine?: number }
) => {
  const lines = toLines(toPlain(text));
  const shown = takeFitting(lines, MAX_LINE_LENGTH);

  return [
    { ...hints, kind: "code", source: shown.join("\n") },
    ...noteHidden(lines.length - shown.length, "more line"),
  ] satisfies readonly Block[];
};

type OutputOptions = {
  /** Whether the text is all of it. Else it is the end, and nobody counted the rest. */
  readonly isWhole?: boolean;
  /** What to say when there is none. */
  readonly none?: string;
};

/** What a command printed. The end matters most, so the start is cut off. */
export const output = (
  text: string,
  { isWhole = true, none = "No output" }: OutputOptions = {}
) => {
  const lines = toLines(toPlain(text).trim());
  const shown = takeFitting(lines.toReversed(), MAX_LINE_LENGTH).toReversed();

  return shown.length === 0
    ? [note(none)]
    : ([
        ...(isWhole
          ? noteHidden(lines.length - shown.length, "earlier line")
          : [note("… earlier output")]),
        { kind: "output", text: shown.join("\n") },
      ] satisfies readonly Block[]);
};

/** Text for people, with Markdown in it, where a line is often a whole paragraph. */
export const prose = (text: string) => {
  const lines = toLines(toPlain(text));
  const shown = takeFitting(lines, MAX_PARAGRAPH_LENGTH);

  return [
    { kind: "prose", text: shown.join("\n") },
    ...noteHidden(lines.length - shown.length, "more line"),
  ] satisfies readonly Block[];
};

const writeHunk = ({ lines, newStart, oldStart }: Hunk) => {
  const countWithout = (sign: string) =>
    lines.filter((line) => !line.startsWith(sign) && !line.startsWith("\\"))
      .length;

  return [
    `@@ -${oldStart},${countWithout("+")} +${newStart},${countWithout("-")} @@`,
    ...lines,
  ].join("\n");
};

const cleanChange = (line: string) =>
  `${line.slice(0, 1)}${toPlain(line.slice(1))}`;

/**
 * The changes to a file. The lines of each hunk are counted after the cut,
 * because Claude Code doesn't draw a diff whose counts are off.
 */
export const diff = (path: string, hunks: readonly Hunk[]) => {
  const changes = hunks.flatMap(({ lines }) => lines.map(cleanChange));
  const shown = takeFitting(changes, MAX_LINE_LENGTH);
  let start = 0;

  const kept = hunks.flatMap((hunk) => {
    const lines = shown.slice(start, start + hunk.lines.length);
    start += hunk.lines.length;

    return lines.length === 0 ? [] : [writeHunk({ ...hunk, lines })];
  });

  return [
    { kind: "diff", source: kept.join("\n"), path },
    ...noteHidden(changes.length - shown.length, "more line"),
  ] satisfies readonly Block[];
};
