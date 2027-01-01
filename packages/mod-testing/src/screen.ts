import type { Cell } from "@microsoft/tui-test";

const LETTERS = new Intl.Segmenter();

/** What a terminal shows, row by row, and cell by cell. A wide letter takes two cells. */
export type Screen = readonly (readonly string[])[];

const readWords = (text: string) =>
  Array.from(
    LETTERS.segment(text.normalize()),
    ({ segment: [first = ""] }) => first
  )
    .join("")
    .trimEnd()
    .split(/\s+/u);

/**
 * Whether a text ends the way a row of the prompt box does, up to the cursor. The row may
 * have only the last part of the text, and the text may continue a word that was there
 * before. The row can also end like that before the text arrives. So compare it with what
 * it was then.
 *
 * A letter can consist of several code points, such as a flag, or a thumb with a skin tone.
 * Often, a terminal has only the first of them in front of the cursor. So that is what
 * counts.
 *
 * Spaces can't be seen at the end of a full row, and a letter that is wider than Claude Code
 * thinks covers those behind it. So spaces don't count, and every row ends like a text that
 * has nothing else.
 */
export const endsLikeRow = (text: string, row: string) => {
  const word = readWords(row).at(-1) ?? "";
  const written = readWords(text).join("");

  return (
    written === "" ||
    (word !== "" && (written.endsWith(word) || word.endsWith(written)))
  );
};

/**
 * Whether the prompt box is empty and shows a hint, such as `Try "edit <filepath> to…"`. A
 * hint is dim, except for its first letter, which is under the cursor.
 */
export const isHint = (cells: readonly Pick<Cell, "char" | "dim">[]) => {
  const [, ...rest] = cells.filter(({ char }) => char.trim() !== "");

  return rest.length > 0 && rest.every(({ dim }) => dim);
};

/**
 * Finds the first cell of a text. A wide letter takes two cells, and the second one is
 * empty. So the place of a text in its row says nothing about its cell.
 */
export const findText = (screen: Screen, text: string) => {
  const row = screen.findIndex((cells) => cells.join("").includes(text));
  const cells = screen[row] ?? [];

  const columns = cells.flatMap((cell, column) =>
    Array.from({ length: cell.length }, () => column)
  );

  const column = columns[cells.join("").indexOf(text)];

  return column === undefined ? null : { column, row };
};
