const WIDE =
  /[\p{Emoji_Presentation}\p{Script=Hangul}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\u3000-\u303F\uFF01-\uFF60]/gu;

const countColumns = (text: string) => text.replaceAll(WIDE, "  ").length;

const sum = (numbers: readonly number[]) =>
  numbers.reduce((total, number) => total + number, 0);

const LIST_MARKER = /^ *(?:[*+-]|\d+[).]) /u;

const countWrapped = (line: string, columns: number) => {
  const room = Math.max(columns, 1);
  let lines = 1;
  let used = -1;

  for (const word of line.split(" ")) {
    const width = countColumns(word);

    if (used + 1 + width <= room) {
      used += 1 + width;
    } else {
      const fullLines = Math.floor((width - 1) / room);
      lines += fullLines + (used === -1 ? 0 : 1);
      used = width - fullLines * room;
    }
  }

  return lines;
};

/**
 * How many lines a text takes when it wraps between words at that many columns.
 * Claude Code can't measure a text before it is drawn, so this counts by the same
 * rules. A character of Chinese, Japanese or Korean, or an emoji, is two columns
 * wide. The lines of a list item all start after its marker.
 */
export const countLines = (text: string, columns: number) => {
  const lines = text.split("\n").map((line) => {
    const marker = LIST_MARKER.exec(line)?.[0] ?? "";

    return countWrapped(line.slice(marker.length), columns - marker.length);
  });

  return sum(lines);
};

/**
 * Shares the free lines between texts that need that many. Each gets what it
 * needs, up to a limit that is the same for all, so that only the longest are
 * cut. What nobody needs is shared as well, in case a text takes more lines than
 * were counted. Nobody gets any when there isn't a line for each.
 */
export const shareLines = (needs: readonly number[], free: number) => {
  const cutAt = (limit: number) => needs.map((need) => Math.min(need, limit));
  const longest = Math.max(...needs);
  let limit = 0;

  while (limit < longest && sum(cutAt(limit + 1)) <= free) {
    limit += 1;
  }

  const shares = cutAt(limit);
  const spare = Math.floor((free - sum(shares)) / needs.length);

  return shares.map((share) => share + spare);
};
