import type { StyledTextRun } from "mermaid";
import { describe, expect, it } from "vite-plus/test";

import { colorText } from "./colors.ts";
import type { Mode } from "./colors.ts";

const getLook = (run: Omit<StyledTextRun, "text">, mode: Mode = "dark") =>
  colorText([[{ ...run, text: "x" }]], mode)[0]?.look;

describe(colorText, () => {
  it.each([
    ["a border", { role: "border" }, { color: "suggestion" }],
    ["an arrow", { role: "connector" }, { dimColor: true }],
    [
      "an arrow of a series",
      { role: "connector", series: 1 },
      { dimColor: true },
    ],
    ["an axis", { role: "axis" }, { dimColor: true }],
    ["a label", { role: "label" }, {}],
    ["a label of a series", { role: "label", series: 1 }, {}],
    ["the inside of a box", { role: "fill" }, {}],
    ["a series", { role: "series", series: 1 }, { color: "success" }],
    [
      "a border of a series",
      { role: "border", series: 1 },
      { color: "success" },
    ],
    ["a flow", { role: "fill", series: 1 }, { color: "success" }],
    ["where two series meet", { role: "series" }, {}],
  ] as const)("gives %s its color of the theme", (_, run, look) => {
    expect(getLook(run)).toStrictEqual(look);
  });

  it("gives each of six series a color of its own, and then starts again", () => {
    const colors = Array.from(
      { length: 7 },
      (_, series) => getLook({ series, role: "series" })?.color
    );

    expect(new Set(colors).size).toBe(6);
    expect(colors[6]).toBe(colors[0]);
  });

  it.each([
    ["a light fill", { background: "#f9f" }, "#ff99ff", "#000000"],
    ["a dark fill", { background: "#7f1d1d" }, "#7f1d1d", "#ffffff"],
    ["a name", { background: "pink" }, "#ffc0cb", "#000000"],
    ["a function", { background: "rgb(0, 0, 128)" }, "#000080", "#ffffff"],
    [
      "its own letters",
      { background: "#ff0000", foreground: "yellow" },
      "#ff0000",
      "#ffff00",
    ],
  ])(
    "has letters that can be read on %s",
    (_, style, backgroundColor, color) => {
      expect(getLook({ style, role: "label" })).toStrictEqual({
        backgroundColor,
        color,
      });
    }
  );

  it.each(["transparent", "#11223380", "nonsense"])(
    "ignores the fill %s, which a terminal can't draw",
    (background) => {
      expect(getLook({ role: "border", style: { background } })).toStrictEqual({
        color: "suggestion",
      });
    }
  );

  it("keeps the letters of the theme when the diagram sets no fill for its own", () => {
    expect(
      getLook({ role: "label", style: { foreground: "#ff0000" } })
    ).toStrictEqual({});
  });

  it.each([
    ["dark", "#333", { dimColor: true }],
    ["light", "#333", { color: "#333333" }],
    ["unknown", "#333", { dimColor: true }],
    ["dark", "#ff3", { color: "#ffff33" }],
    ["light", "#ff3", { dimColor: true }],
    ["unknown", "#ff3", { dimColor: true }],
    ["dark", "#f87171", { color: "#f87171" }],
    ["light", "#f87171", { color: "#f87171" }],
    ["unknown", "#f87171", { color: "#f87171" }],
  ] as const)(
    "on a background that is %s, draws an arrow in %s only if it can be seen",
    (background, foreground, look) => {
      const mode = background === "unknown" ? null : background;

      expect(
        getLook({ role: "connector", style: { foreground } }, mode)
      ).toStrictEqual(look);
    }
  );

  it("keeps bold and italic letters", () => {
    expect(
      getLook({ role: "label", style: { bold: true, italic: true } })
    ).toStrictEqual({ italic: true, weight: "bold" });
  });

  it("keeps the text, in as few parts as it can", () => {
    const pieces = colorText(
      [
        [
          { role: "border", text: "│" },
          { role: "fill", text: " " },
          { role: "label", text: "A" },
          { text: "  " },
        ],
        [{ text: " " }, { role: "connector", text: "─" }],
        [],
        [{ role: "axis", text: "┼" }],
      ],
      "dark"
    );

    expect(pieces.map(({ text }) => text)).toStrictEqual([
      "│",
      " A  \n ",
      "─",
      "\n\n",
      "┼",
    ]);
  });

  it("keeps neighbors in one part when the diagram gives them the same colors", () => {
    const style = { background: "#333", foreground: "#f9f" };

    const pieces = colorText(
      [
        [
          { role: "fill", text: " ", style },
          { role: "label", text: "A", style },
          { role: "label", style: { ...style, bold: true }, text: "B" },
          { role: "fill", style: { background: "#333" }, text: " " },
        ],
      ],
      "dark"
    );

    expect(pieces.map(({ text }) => text)).toStrictEqual([" A", "B", " "]);
  });
});
