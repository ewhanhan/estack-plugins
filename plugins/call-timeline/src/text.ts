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

/** Fits a text on one line of at most that many characters. */
export const toOneLine = (text: string, maxLength: number) =>
  toPlain(text).replaceAll(/\s+/gu, " ").trim().slice(0, maxLength);

/** Splits a text into lines. The line break at its end doesn't start another. */
export const toLines = (text: string) =>
  text === "" ? [] : text.replace(/\n$/u, "").split("\n");

/** Counts things in words, as in `1 line` and `2 lines`. */
export const count = (amount: number, noun: string) =>
  `${amount.toLocaleString("en-US")} ${noun}${amount === 1 ? "" : "s"}`;
