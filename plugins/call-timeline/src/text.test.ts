import { describe, expect, it } from "vite-plus/test";

import { count, toLines, toOneLine, toPlain } from "./text.ts";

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
  it("joins the lines and cuts what is too long", () => {
    expect(toOneLine("  git add .\n  git commit", 16)).toBe("git add . git co");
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
