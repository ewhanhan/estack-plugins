import { describe, expect, it } from "vite-plus/test";

import { readCells } from "./notebook.ts";

describe(readCells, () => {
  it("writes the cells and what they printed below each other", () => {
    const text = [
      '<cell id="a"><cell_type>markdown</cell_type># Title\ntext</cell id="a">',
      '<cell id="b">if ready:\n    print(1)\n\n\nprint(2)</cell id="b">\n\n1\n2\n\n\n42',
      '<cell id="c"></cell id="c">',
      '<cell id="d"><cell_type>raw</cell_type>  raw text</cell id="d">',
    ].join("\n");

    expect(readCells(text)).toStrictEqual({
      language: "python",
      source:
        "# Title\ntext\n\nif ready:\n    print(1)\n\n\nprint(2)\n\n1\n2\n\n\n42\n\n  raw text",
    });
  });

  it("knows the language of the cells", () => {
    const text =
      '<cell id="a"><cell_type>markdown</cell_type># Title</cell id="a">\n<cell id="b"><language>R</language>print(1)</cell id="b">';

    expect(readCells(text)).toStrictEqual({
      language: "R",
      source: "# Title\n\nprint(1)",
    });
  });
});
