import wrapAnsi from "wrap-ansi";

const LIST_MARKER = /^ *(?:[*+-]|\d+[).]) /u;

const UNSPACED = String.raw`[\p{scx=Han}\p{scx=Hira}\p{scx=Kana}\p{scx=Thai}\p{scx=Lao}\p{scx=Khmer}\p{scx=Myanmar}]`;

const SPLIT_WORD = new RegExp(
  String.raw`(?!${UNSPACED})[\p{L}\p{M}\p{N}]\n(?!${UNSPACED})[\p{L}\p{N}]`,
  "u"
);

const wrap = (line: string, columns: number) =>
  wrapAnsi(line, Math.max(columns, 1), { hard: true, trim: false });

const measure = (wrappedLines: readonly string[]) => ({
  lines: wrappedLines.join("\n").split("\n").length,
  splitsWord: wrappedLines.some((line) => SPLIT_WORD.test(line)),
});

/**
 * How many lines a Text takes when it wraps at that many columns, and whether
 * that splits a word. Claude Code can't measure a text before it is drawn, but
 * `wrap-ansi` wraps it at the same places. The tests hold it to lines that Claude
 * Code drew.
 *
 * A word is split when a line ends between two of its letters or digits. A path
 * that continues after a slash isn't, and neither is a text in a language that is
 * written without spaces, such as Japanese, where any line can end that way.
 */
export const measureText = (text: string, columns: number) =>
  measure(text.split("\n").map((line) => wrap(line, columns)));

/**
 * The same for a Markdown. There the lines of a list item all start after its
 * marker, which a Text doesn't do.
 */
export const measureMarkdown = (text: string, columns: number) =>
  measure(
    text.split("\n").map((line) => {
      const marker = LIST_MARKER.exec(line)?.[0] ?? "";

      return wrap(line.slice(marker.length), columns - marker.length);
    })
  );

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
