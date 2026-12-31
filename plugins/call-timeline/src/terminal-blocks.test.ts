import { describe, expect, it } from "vite-plus/test";

import type { Block } from "./blocks.ts";
import { fitToTerminal } from "./terminal-blocks.ts";

const COLUMNS = 40;

const fit = (lines: readonly string[]) =>
  fitToTerminal([{ kind: "prose", text: lines.join("\n") }], COLUMNS);

const findText = ([block]: readonly Block[]) =>
  block?.kind === "prose" ? block.text.split("\n") : [];

const fill = (length: number) => "a".repeat(length);

const drawSmall = (cell: string) => ["|a|b|", "|-|-|", `|${cell}|1|`];

describe(fitToTerminal, () => {
  it("writes each row of a table that is too wide as a paragraph", () => {
    const blocks = fit([
      "Two fields:",
      "| Field | **Type** | |",
      "|:------|:--------:|-|",
      "| `redeemed_by_customer` | string | a \\| b |",
      "| amount |",
      "Both are new.",
    ]);

    expect(findText(blocks)).toStrictEqual([
      "Two fields:",
      "",
      "**Field:** `redeemed_by_customer`",
      "**Type:** string",
      "a | b",
      "",
      "**Field:** amount",
      "**Type:** ",
      "",
      "Both are new.",
    ]);
  });

  it.each([
    ["letters", fill(30), fill(31)],
    ["wide letters", "割".repeat(15), `${"割".repeat(15)}a`],
    ["emoji", "✅".repeat(15), `${"✅".repeat(15)}a`],
  ])("leaves a table with %s that just fits", (_what, fitting, wide) => {
    expect(findText(fit(drawSmall(fitting)))).toStrictEqual(drawSmall(fitting));
    expect(findText(fit(drawSmall(wide)))).toStrictEqual([
      "",
      `**a:** ${wide}`,
      "**b:** 1",
    ]);
  });

  it("names the columns of a table without rows", () => {
    expect(
      findText(fit([`| ${fill(20)} | ${fill(21)} |`, "| - | - |"]))
    ).toStrictEqual(["", `**${fill(20)}:** `, `**${fill(21)}:** `]);
  });

  it.each([
    ["a list", "   "],
    ["a quote", "> "],
  ])("keeps a table in %s where it is", (_where, margin) => {
    const table = ["a | b", "- | -", `${fill(40)} | 1`];

    expect(
      findText(fit(table.map((line) => `${margin}${line}`)))
    ).toStrictEqual([
      margin,
      `${margin}**a:** ${fill(40)}`,
      `${margin}**b:** 1`,
      margin,
    ]);
  });

  it("rewrites only the tables that need it, and none in code", () => {
    const table = ["| a |", "| - |", `| ${fill(40)} |`];
    const paragraph = ["", `**a:** ${fill(40)}`, ""];
    const small = ["| b |", "| - |", "| 1 |"];

    expect(
      findText(
        fit([
          ...table,
          "",
          "- ```md",
          ...table,
          "~~~",
          "```js",
          "```",
          ...small,
          "",
          "~~~~",
          "~~~",
          ...table,
          "~~~~",
          "```a```",
          ...table,
          "The end.",
        ])
      )
    ).toStrictEqual([
      ...paragraph,
      "",
      "- ```md",
      ...table,
      "~~~",
      "```js",
      "```",
      ...small,
      "",
      "~~~~",
      "~~~",
      ...table,
      "~~~~",
      "```a```",
      ...paragraph,
      "The end.",
    ]);
  });

  it.each([
    ["a heading with a line below it", [fill(50), "---"]],
    ["lines of another table", [`| ${fill(50)} | b |`, "+---+---+"]],
    ["a line with fewer columns", [`| ${fill(50)} | b |`, "|---|"]],
    ["a last line", [`| ${fill(50)} | b |`]],
  ])("takes no %s for a table", (_what, lines) => {
    expect(findText(fit(lines))).toStrictEqual(lines);
  });

  it("cuts what became too long", () => {
    const rows = Array.from({ length: 200 }, () => `| ${fill(40)} | 1 |`);
    const blocks = fit(["| a | b |", "| - | - |", ...rows]);

    expect(findText(blocks)).toHaveLength(250);
    expect(blocks.slice(1)).toStrictEqual([
      { kind: "note", text: "… 350 more lines" },
    ]);
  });

  it("leaves everything else as it is", () => {
    const blocks: readonly Block[] = [
      { kind: "output", text: `| a |\n| - |\n| ${fill(50)} |` },
      { kind: "note", text: "Replace" },
      { kind: "prose", text: `# Title\n\n${fill(50)}` },
    ];

    expect(fitToTerminal(blocks, COLUMNS)).toStrictEqual(blocks);
  });
});
