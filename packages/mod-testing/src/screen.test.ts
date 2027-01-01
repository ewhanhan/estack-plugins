import { describe, expect, it } from "vite-plus/test";

import { endsLikeRow, findText, isHint } from "./screen.ts";

describe(endsLikeRow, () => {
  it.each([
    { ends: false, row: "❯ ", text: "Look around." },
    { ends: false, row: "  ", text: "Look around." },
    { ends: false, row: "❯ Look aro", text: "Look around." },
    { ends: false, row: "❯ Thanks", text: "Thanks 👍🏽" },
    { ends: false, row: "❯ to 🇫", text: "to 🇩🇪" },
    { ends: false, row: "❯ Hello", text: "!" },
    { row: "❯ Look around.", text: "Look around." },
    { row: "❯ Look around. ", text: "Look around. " },
    { row: "  the last line", text: "One line,\nand the last line" },
    { row: "  half of a wo", text: "The first half of a wo" },
    { row: "❯ Hello there!", text: "!" },
    { row: "❯ Hello there, you", text: ", you" },
    { row: "❯ café", text: "cafe\u0301" },
    { row: "❯ to 🇩", text: "to 🇩🇪" },
    { row: "❯ Thanks 👍", text: "Thanks 👍🏽" },
    { row: "❯ by 👩", text: "by 👩🏽‍💻" },
    { row: "❯ like ❤️ ", text: "like ❤️" },
    { row: "❯ end 1⃣ ", text: "end 1️⃣" },
    { row: "❯ 你好", text: "你好" },
    { row: "❯ नमस्ते", text: "नमस्ते" },
    { row: "❯ to 🇩🇪you", text: "to 🇩🇪  you" },
    { row: "❯ Look ", text: " " },
    { row: "  ", text: "\n" },
  ])("compares $text with the row $row", ({ ends = true, row, text }) => {
    expect(endsLikeRow(text, row)).toBe(ends);
  });
});

describe(isHint, () => {
  const TEXT = 'Try "edit <filepath> to…"';

  it.each([
    { hint: true, isGray: true, text: TEXT, what: "a gray text" },
    { text: TEXT, what: "the same text in another color" },
    { text: "x", what: "a single letter" },
    { text: "", what: "an empty box" },
  ])("looks at $what", ({ hint = false, isGray = false, text }) => {
    const cells = Array.from(`${text} `, (char, column) => ({
      char,
      dim: isGray && column > 0,
    }));

    expect(isHint(cells)).toBe(hint);
  });
});

describe(findText, () => {
  const SCREEN = [
    ["│", " ", "1", ":", " ", "测", "", "试", "", " ", "│"],
    ["│", " ", "👍🏽", "", " ", "T", "e", "s", "t", "s", "│"],
  ];

  it("finds a text behind wide letters by its cell", () => {
    expect(findText(SCREEN, "Tests")).toStrictEqual({ column: 5, row: 1 });
    expect(findText(SCREEN, "试")).toStrictEqual({ column: 7, row: 0 });
  });

  it("finds nothing when no single row has the text", () => {
    expect(findText(SCREEN, "Docs")).toBeNull();
    expect(findText(SCREEN, "│\n│")).toBeNull();
  });
});
