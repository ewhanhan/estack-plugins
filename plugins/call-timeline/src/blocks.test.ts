import { describe, expect, it } from "vite-plus/test";

import { code, diff, output, prose } from "./blocks.ts";

const writeLines = (amount: number, sign = "") =>
  Array.from({ length: amount }, (_line, index) => `${sign}line ${index + 1}`);

describe(code, () => {
  it("shows the start of a long file, and says how much more there is", () => {
    const [source, more] = code(writeLines(300).join("\n"), { startLine: 1 });

    expect(source).toMatchObject({ kind: "code", startLine: 1 });
    expect(source?.kind === "code" && source.source).toMatch(/line 250$/u);
    expect(more).toStrictEqual({ kind: "note", text: "… 50 more lines" });
  });
});

describe("a line that is too long", () => {
  it("isn't cut through an emoji", () => {
    const [source] = code(`${"a".repeat(399)}🎉`, {});

    expect(source).toMatchObject({ source: `${"a".repeat(399)}…` });
  });
});

describe(output, () => {
  it("shows the end of a long output, where the result is", () => {
    const [earlier, shown] = output(writeLines(251).join("\n"));

    expect(earlier).toStrictEqual({ kind: "note", text: "… 1 earlier line" });
    expect(shown?.text).toMatch(/line 251$/u);
  });

  it("removes terminal codes, which would empty the pane", () => {
    expect(output("\u001B[31mred\u001B[0m")).toStrictEqual([
      { kind: "output", text: "red" },
    ]);
  });

  it("says when there is none", () => {
    expect(output("\n")).toStrictEqual([{ kind: "note", text: "No output" }]);
  });

  it("counts no earlier lines when it is only the end of a file", () => {
    const text = writeLines(300).join("\n");

    expect(output(text, { isWhole: false })[0]).toStrictEqual({
      kind: "note",
      text: "… earlier output",
    });
  });
});

describe(prose, () => {
  it("shows the start of a page that is one very long line", () => {
    const [shown] = prose("word ".repeat(30_000));

    expect(shown?.text).toMatch(/^word word .*…$/u);
  });

  it("keeps a long paragraph whole, although it is one line", () => {
    const text = "word ".repeat(400);

    expect(prose(text)).toStrictEqual([{ kind: "prose", text }]);
  });
});

describe(diff, () => {
  it("keeps the sign of a line that has a carriage return in it", () => {
    const lines = ["-old\rone", "+new\rtwo\r"];
    const [changes] = diff("a.ts", [{ lines, newStart: 1, oldStart: 1 }]);

    expect(changes).toMatchObject({ source: "@@ -1,1 +1,1 @@\n-one\n+two" });
  });

  it("counts the lines of a hunk that it had to cut", () => {
    const hunk = { newStart: 1, oldStart: 1 };

    const [changes, more] = diff("a.ts", [
      { ...hunk, lines: writeLines(200, "+") },
      { lines: writeLines(100, "-"), newStart: 300, oldStart: 100 },
    ]);

    expect(changes).toMatchObject({ kind: "diff", path: "a.ts" });
    expect(changes?.kind === "diff" && changes.source).toContain(
      "@@ -1,0 +1,200 @@"
    );
    expect(changes?.kind === "diff" && changes.source).toContain(
      "@@ -100,50 +300,0 @@"
    );
    expect(more).toStrictEqual({ kind: "note", text: "… 50 more lines" });
  });
});
