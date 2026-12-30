import { describe, expect, it } from "vite-plus/test";

import { countLines, countMarkdownLines, shareLines } from "./lines.ts";

const DRAWN_BY_CLAUDE_CODE = [
  {
    what: "a word after a line that is full",
    text: "abcdefgh ijklmno pqrstuvwxyz abcd",
    columns: 16,
    lines: 3,
  },
  {
    what: "a long word that starts beside a short one",
    text: "in abcdefghijklmnopqrst",
    columns: 16,
    lines: 2,
  },
  {
    what: "a list item, which a Text doesn't indent",
    text: "- abcd efghijkl mnopqr st uvwxy",
    columns: 16,
    lines: 2,
  },
  { what: "a tab", text: "\tabcde fghij kl", columns: 16, lines: 2 },
  { what: "joined emoji", text: "👩‍💻👩‍💻👩‍💻 ab", columns: 16, lines: 1 },
  {
    what: "emoji with a skin tone",
    text: "👍🏽👍🏽👍🏽👍🏽 abc",
    columns: 16,
    lines: 1,
  },
  {
    what: "accents that are separate characters",
    text: `${"e\u0301".repeat(9)} ab`,
    columns: 16,
    lines: 1,
  },
  {
    what: "wide characters that leave the last column empty",
    text: "日本語の確認変更追加実行日本語",
    columns: 15,
    lines: 3,
  },
  {
    what: "wide characters beside a short word",
    text: "go 日本語確認変更追加",
    columns: 16,
    lines: 2,
  },
  {
    what: "vowels and tones above a letter",
    text: "ที่ที่ที่ที่ที่ที่ ab",
    columns: 16,
    lines: 1,
  },
] as const;

describe(countLines, () => {
  it("wraps between words", () => {
    expect(countLines("Run the tests in add.test.js.", 15)).toBe(2);
  });

  it("fits a line that is exactly as wide as the room", () => {
    expect(countLines("Run the tests", 13)).toBe(1);
  });

  it("counts each line of a list, and the empty lines", () => {
    expect(countLines("Handle:\n\n- negative numbers\n- decimals", 20)).toBe(4);
  });

  it("breaks a word that is wider than the room", () => {
    expect(countLines("src/components/settings/theme.ts", 10)).toBe(4);
  });

  it("counts the spaces before an indented line", () => {
    expect(countLines("    decimals", 11)).toBe(2);
  });

  it.each(DRAWN_BY_CLAUDE_CODE)(
    "counts as many lines as Claude Code 2.1.358 draws for $what",
    ({ columns, lines, text }) => {
      expect(countLines(text, columns)).toBe(lines);
    }
  );

  it.each(["日本語のテスト", "テストを実行", "테스트를 실행", "🚀🚀🚀🚀🚀🚀"])(
    "counts two columns for each wide character of %s",
    (text) => {
      expect(countLines(text, 11)).toBe(2);
    }
  );

  it("gives a finite number when there is no room at all", () => {
    expect(countLines("Run", 0)).toBe(3);
  });
});

describe(countMarkdownLines, () => {
  it.each(["- add a test that reloads", "2. add a test that reloads"])(
    "indents the second line of the list item %s",
    (item) => {
      expect(countMarkdownLines(item, 13)).toBe(3);
    }
  );

  it("counts as many lines as Claude Code draws for a list item", () => {
    expect(countMarkdownLines("- abcd efghijkl mnopqr st uvwxy", 16)).toBe(3);
  });

  it("counts the lines around a list, and the empty ones", () => {
    expect(
      countMarkdownLines("Handle:\n\n- negative numbers\n- decimals", 20)
    ).toBe(4);
  });
});

describe(shareLines, () => {
  it("gives the lines that short texts don't need to the longer one", () => {
    expect(shareLines([3, 1, 2], 6)).toStrictEqual([3, 1, 2]);
  });

  it("cuts only the longest text when there are too few lines", () => {
    expect(shareLines([9, 1, 2], 7)).toStrictEqual([4, 1, 2]);
  });

  it("leaves no line empty while a text is cut", () => {
    expect(shareLines([3, 1, 2], 4)).toStrictEqual([2, 1, 1]);
  });

  it("gives an odd line to the first of the texts that need it", () => {
    expect(shareLines([5, 5, 5], 8)).toStrictEqual([3, 3, 2]);
  });

  it("shares what nobody needs, in case a text takes more than was counted", () => {
    expect(shareLines([3, 1, 2], 12)).toStrictEqual([5, 3, 4]);
  });

  it("gives nothing when there isn't a line for each", () => {
    expect(shareLines([3, 1], 1)).toStrictEqual([0, 0]);
  });

  it("never gives more lines than there are", () => {
    const counts = [0, 1, 2, 5, 9];

    const totals = counts.flatMap((first) =>
      counts.flatMap((second) =>
        counts.map((free) => {
          const [one = 0, two = 0] = shareLines([first, second], free);

          return one + two <= free;
        })
      )
    );

    expect(totals).not.toContain(false);
  });
});
