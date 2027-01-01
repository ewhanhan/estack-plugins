const LETTERS = new Intl.Segmenter();

/** What a terminal shows, row by row, and cell by cell. A wide letter takes two cells. */
export type Screen = readonly (readonly string[])[];

const readFirstPoints = (text: string) =>
  Array.from(
    LETTERS.segment(text.normalize()),
    ({ segment: [first = ""] }) => first
  )
    .join("")
    .trimEnd();

/**
 * Whether a text ends the way a row of the prompt box does, up to the cursor. The row may
 * have only the last part of the text.
 *
 * A letter can consist of several code points, such as a flag, or a thumb with a skin tone.
 * Often, a terminal has only the first of them in front of the cursor. So that is what
 * counts.
 */
export const endsLikeRow = (text: string, row: string) => {
  const word = readFirstPoints(row).split(/\s/u).at(-1) ?? "";

  return word !== "" && readFirstPoints(text).endsWith(word);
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
