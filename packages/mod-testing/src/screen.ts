const LETTERS = new Intl.Segmenter();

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
