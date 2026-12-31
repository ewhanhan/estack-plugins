import { describe, expect, it } from "vite-plus/test";

import {
  count,
  shortenEnd,
  shortenStart,
  toLines,
  toOneLine,
  toPlain,
} from "./text.ts";

const CODER = "👩🏽‍💻";

describe(toPlain, () => {
  it("removes colors, links and other terminal codes", () => {
    const text =
      "\u001B[31mred\u001B[0m \u001B]8;;https://a.b\u0007link\u001B]8;;\u0007 \u0008end";

    expect(toPlain(text)).toBe("red link end");
  });

  it("removes the code that resets a color in xterm", () => {
    expect(toPlain("\u001B[31mError\u001B(B\u001B[m: no such host")).toBe(
      "Error: no such host"
    );
  });

  it("removes a picture that is drawn with terminal codes", () => {
    expect(toPlain("a\u001BPq#0;2;0;0;0~-\u001B\\b")).toBe("ab");
    expect(toPlain("a\u001B_Ga=T,f=100;iVBORw0K\u001B\\b")).toBe("ab");
  });

  it("keeps the last version of a line that was written over", () => {
    expect(toPlain("10%\r50%\r100%\ndone\r\n")).toBe("100%\ndone\n");
  });

  it("keeps indentation and spaces", () => {
    expect(toPlain("\tif (a) {  \n \n")).toBe("\tif (a) {  \n \n");
  });
});

describe(toOneLine, () => {
  it("joins the lines", () => {
    expect(toOneLine("  git add .\n  git commit")).toBe("git add . git commit");
  });
});

describe(shortenEnd, () => {
  it("keeps the start of a text, and shows that more follows", () => {
    expect(shortenEnd("git commit", 10)).toBe("git commit");
    expect(shortenEnd("git commit", 9)).toBe("git comm…");
  });

  it("never cuts through an emoji", () => {
    expect(shortenEnd(`Hi ${CODER} there`, 6)).toBe("Hi …");
    expect(shortenEnd(`Hi ${CODER} there`, 4 + CODER.length)).toBe(
      `Hi ${CODER}…`
    );
  });
});

describe(shortenStart, () => {
  it("keeps the end of a text, and shows that more is before it", () => {
    expect(shortenStart("src/total.ts", 12)).toBe("src/total.ts");
    expect(shortenStart("src/total.ts", 9)).toBe("…total.ts");
  });

  it("never cuts through an emoji", () => {
    expect(shortenStart(`docs/${CODER}.md`, 6)).toBe("….md");
    expect(shortenStart(`docs/${CODER}.md`, 4 + CODER.length)).toBe(
      `…${CODER}.md`
    );
  });
});

describe(toLines, () => {
  it("doesn't count the line break at the end as a line", () => {
    expect(toLines("a\nb\n")).toStrictEqual(["a", "b"]);
    expect(toLines("")).toStrictEqual([]);
  });
});

describe(count, () => {
  it("writes one and many", () => {
    expect(count(1, "line")).toBe("1 line");
    expect(count(1200, "line")).toBe("1,200 lines");
  });
});
