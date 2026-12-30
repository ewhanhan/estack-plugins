import wrapAnsi from "wrap-ansi";

const sum = (numbers: readonly number[]) =>
  numbers.reduce((total, number) => total + number, 0);

const LIST_MARKER = /^ *(?:[*+-]|\d+[).]) /u;

/**
 * How many lines a Text takes when it wraps at that many columns. Claude Code
 * can't measure a text before it is drawn, but `wrap-ansi` wraps it at the same
 * places. The tests hold it to lines that Claude Code drew.
 */
export const countLines = (text: string, columns: number) =>
  wrapAnsi(text, Math.max(columns, 1), { hard: true, trim: false }).split("\n")
    .length;

/**
 * How many lines a Markdown takes. There the lines of a list item all start after
 * its marker, which a Text doesn't do.
 */
export const countMarkdownLines = (text: string, columns: number) => {
  const lines = text.split("\n").map((line) => {
    const marker = LIST_MARKER.exec(line)?.[0] ?? "";

    return countLines(line.slice(marker.length), columns - marker.length);
  });

  return sum(lines);
};

/**
 * Shares the free lines between texts that need that many. They are dealt out
 * one at a time, in turns, to the texts that still need one, so that only the
 * longest are cut. What nobody needs is shared as well, in case a text takes more
 * lines than were counted. Nobody gets any when there isn't a line for each.
 */
export const shareLines = (needs: readonly number[], free: number) => {
  const shares = needs.map(() => 0);

  if (needs.filter((need) => need > 0).length > free) {
    return shares;
  }

  const longest = Math.max(...needs);
  let left = free;

  for (let line = 1; line <= longest; line += 1) {
    for (const [index, need] of needs.entries()) {
      if (need >= line && left > 0) {
        shares[index] = line;
        left -= 1;
      }
    }
  }

  const spare = Math.floor(left / needs.length);

  return shares.map((share) => share + spare);
};
