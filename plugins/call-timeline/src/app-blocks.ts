import type { RenderSurface } from "claude-code";

import { note } from "./blocks.ts";
import type { Block } from "./blocks.ts";
import { SHELLS } from "./shells.ts";
import { writeNumber } from "./text.ts";

const HUNK_START = /^@@ -\d+(?:,\d+)? \+\d+(?:,\d+)? @@/mu;
const SPARE_DIGITS = 2;
const NARROWEST_LETTER_PIXELS = 6.6;

/** How large a column and a row are in the desktop app. */
export const CELL_PIXELS = { height: 20, width: 8.4 };

const countDigits = (amount: number) => String(amount).length;

const describeLines = (first: number, last: number) =>
  first === last
    ? `Line ${writeNumber(first)}`
    : `Lines ${writeNumber(first)}–${writeNumber(last)}`;

const fitNumbers = (block: Block & { readonly kind: "code" }) => {
  const { startLine, ...unnumbered } = block;

  if (startLine === undefined) {
    return [block];
  }

  const lineCount = block.source.split("\n").length;
  const last = startLine + lineCount - 1;

  return countDigits(last) <= countDigits(lineCount) + SPARE_DIGITS
    ? [block]
    : [note(describeLines(startLine, last)), unnumbered];
};

const COMMAND_LANGUAGES: ReadonlySet<string | undefined> = new Set(
  SHELLS.values()
);

const isSafeToFill = ({ language, source }: Block & { kind: "code" }) =>
  language === "json" ||
  language === "log" ||
  (COMMAND_LANGUAGES.has(language) && !source.includes("\n"));

const fillWidth = (text: string, columns: number) => {
  const lines = text.split("\n");
  const last = lines.at(-1) ?? "";

  const lettersPerLine = Math.ceil(
    (columns * CELL_PIXELS.width) / NARROWEST_LETTER_PIXELS
  );

  return lines.some((line) => line.length >= lettersPerLine)
    ? text
    : `${text}${" ".repeat(lettersPerLine - last.length)}`;
};

const writeOutputAsCode = (block: Block) =>
  block.kind === "output"
    ? ({
        kind: "code",
        language: HUNK_START.test(block.text) ? "diff" : "log",
        source: block.text,
      } satisfies Block)
    : block;

type Card = {
  /** How many columns there are for the blocks. */
  readonly columns: number;
  readonly surface: RenderSurface;
};

const fitToDesktop = (block: Block, columns: number) => {
  if (block.kind !== "code") {
    return [block];
  }

  return isSafeToFill(block)
    ? [{ ...block, source: fillWidth(block.source, columns) }]
    : fitNumbers(block);
};

/**
 * Changes what a call shows to what the apps draw best.
 *
 * Output becomes code, because the desktop app gives code a button to copy it, and
 * colors. For most output, the language of log files fits best.
 *
 * The desktop app makes a block of code only as wide as its longest line, and nothing
 * else can widen it. So there, spaces at the end fill the card. There are enough for the
 * smallest size of code that people can choose in the app, and those that don't fit are
 * not drawn. They are copied too, so only text gets them that they can't break: not files,
 * patches, or commands of several lines, where the last one can be the end of a heredoc.
 *
 * The desktop app makes the room for line numbers only two digits wider than the number
 * of lines needs, and cuts off the start of longer ones: of three lines from 1284 on,
 * the first would be 284. So there, a line above such code says which lines it has.
 */
export const fitToApp = (
  blocks: readonly Block[],
  { columns, surface }: Card
) => {
  const drawable = blocks.map(writeOutputAsCode);

  return surface === "desktop"
    ? drawable.flatMap<Block>((block) => fitToDesktop(block, columns))
    : drawable;
};
