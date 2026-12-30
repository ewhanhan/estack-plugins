import { describe, expect, it } from "vite-plus/test";

import { countLines, shareLines } from "./lines.ts";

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

  it.each(["- add a test that reloads", "2. add a test that reloads"])(
    "indents the second line of the list item %s",
    (item) => {
      expect(countLines(item, 13)).toBe(3);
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
