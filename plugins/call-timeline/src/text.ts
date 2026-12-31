const ESCAPES =
  // oxlint-disable-next-line no-control-regex, sonarjs/no-control-regex -- These are the characters to remove.
  /\u001B(?:\[[\d:;<=>?]*[ -/]*[@-~]|[P\]X^_][^\u0007\u001B]*(?:\u0007|\u001B\\)|[ -/]+[0-~]|.)/gu;

const CONTROLS = /(?![\t\n\r])\p{Cc}/gu;

const dropOverwritten = (line: string) =>
  line.split("\r").findLast((written) => written !== "") ?? "";

/**
 * Removes colors and other terminal codes, which a pane refuses to draw. Of a
 * line that a progress bar wrote over again and again, the last version stays.
 */
export const toPlain = (text: string) =>
  text
    .replaceAll(ESCAPES, "")
    .replaceAll(CONTROLS, "")
    .split("\n")
    .map(dropOverwritten)
    .join("\n");

/** Writes a text on one line. */
export const toOneLine = (text: string) =>
  toPlain(text).replaceAll(/\s+/gu, " ").trim();

const characters = new Intl.Segmenter("en", { granularity: "grapheme" });

const findCharacter = (text: string, index: number) => {
  const character = characters.segment(text).containing(index);
  const start = character?.index ?? index;

  return { end: start + (character?.segment.length ?? 0), start };
};

/**
 * Cuts the end off a text that is longer than `maxLength`, and marks the cut. An emoji
 * can be many characters long, and stays whole or goes.
 */
export const shortenEnd = (text: string, maxLength: number) =>
  text.length > maxLength
    ? `${text.slice(0, findCharacter(text, maxLength - 1).start)}…`
    : text;

/** Cuts off the start instead, for a text whose end says the most, as in a path. */
export const shortenStart = (text: string, maxLength: number) =>
  text.length > maxLength
    ? `…${text.slice(findCharacter(text, text.length - maxLength).end)}`
    : text;

/** Keeps a few words on the same line, wherever the text around them breaks. */
export const keepTogether = (words: string) => words.replaceAll(" ", "\u00A0");

/** Splits a text into lines. The line break at its end doesn't start another. */
export const toLines = (text: string) =>
  text === "" ? [] : text.replace(/\n$/u, "").split("\n");

/** Writes a number so that it can be read, as in `1,284` and `1.5`. */
export const writeNumber = (amount: number) =>
  amount.toLocaleString("en-US", { maximumFractionDigits: 1 });

/** Counts things in words, as in `1 line` and `2 lines`. */
export const count = (amount: number, noun: string) =>
  `${writeNumber(amount)} ${noun}${amount === 1 ? "" : "s"}`;
