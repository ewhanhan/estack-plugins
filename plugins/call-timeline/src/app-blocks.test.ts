import { describe, expect, it } from "vite-plus/test";

import { fitToApp } from "./app-blocks.ts";
import type { Block } from "./blocks.ts";

const DESKTOP = { columns: 87, surface: "desktop" } as const;
const FILLED = 111;

const readFrom = (startLine: number, lineCount: number) =>
  ({
    kind: "code",
    path: "a.ts",
    source: Array.from({ length: lineCount }, () => "a").join("\n"),
    startLine,
  }) satisfies Block;

describe(fitToApp, () => {
  it.each([
    [998, 1],
    [95, 12],
    [1284, 12],
    [9998, 250],
  ])("numbers the lines from %d on when there are %d", (startLine, count) => {
    const code = readFrom(startLine, count);

    expect(fitToApp([code], DESKTOP)).toStrictEqual([code]);
  });

  it.each([
    [998, 3, "Lines 998–1,000"],
    [1284, 1, "Line 1,284"],
    [9998, 12, "Lines 9,998–10,009"],
    [99_990, 250, "Lines 99,990–100,239"],
  ])(
    "says which lines it shows where the desktop app would cut the numbers from %d on, of %d lines",
    (startLine, count, text) => {
      const code = readFrom(startLine, count);
      const { startLine: _startLine, ...unnumbered } = code;

      expect(fitToApp([code], DESKTOP)).toStrictEqual([
        { kind: "note", text },
        unnumbered,
      ]);
      expect(fitToApp([code], { ...DESKTOP, surface: "vscode" })).toStrictEqual(
        [code]
      );
    }
  );

  it.each<[string, Block, string]>([
    [
      "a command",
      { kind: "code", language: "bash", source: "npm test" },
      "npm test".padEnd(FILLED),
    ],
    [
      "a command of PowerShell",
      { kind: "code", language: "powershell", source: "Get-Date" },
      "Get-Date".padEnd(FILLED),
    ],
    [
      "what a command printed",
      { kind: "output", text: "> vitest\n1 passed" },
      `> vitest\n${"1 passed".padEnd(FILLED)}`,
    ],
    [
      "the input of a tool",
      { kind: "code", language: "json", source: '{\n  "id": 1\n}' },
      `{\n  "id": 1\n${"}".padEnd(FILLED)}`,
    ],
  ])("fills the desktop card with %s", (_what, block, source) => {
    expect(fitToApp([block], DESKTOP)).toMatchObject([
      { kind: "code", source },
    ]);
  });

  it.each<[string, Block, string]>([
    [
      "a command of several lines, which spaces can break",
      { kind: "code", language: "bash", source: "cat <<EOF\na\nEOF" },
      "cat <<EOF\na\nEOF",
    ],
    [
      "a printed patch",
      { kind: "output", text: "@@ -1 +1 @@\n-a\n+b" },
      "@@ -1 +1 @@\n-a\n+b",
    ],
    ["the code of a file", readFrom(1, 2), "a\na"],
    [
      "output that fills the card itself",
      { kind: "output", text: `${"a".repeat(FILLED)}\nb` },
      `${"a".repeat(FILLED)}\nb`,
    ],
  ])("adds no spaces to %s", (_what, block, source) => {
    expect(fitToApp([block], DESKTOP)).toMatchObject([
      { kind: "code", source },
    ]);
  });

  it("adds no spaces in VS Code, where every block fills the card", () => {
    expect(
      fitToApp([{ kind: "output", text: "1 passed" }], {
        ...DESKTOP,
        surface: "vscode",
      })
    ).toStrictEqual([{ kind: "code", language: "log", source: "1 passed" }]);
  });
});
