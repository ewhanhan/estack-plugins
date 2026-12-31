import { describe, expect, it } from "vite-plus/test";

import { endsLikeRow, findText } from "./screen.ts";

describe(endsLikeRow, () => {
  it.each([
    { ends: false, row: "❯ ", text: "Look around." },
    { ends: false, row: "  ", text: "Look around." },
    { ends: false, row: "❯ Look aro", text: "Look around." },
    { ends: false, row: "❯ Thanks", text: "Thanks 👍🏽" },
    { ends: false, row: "❯ to 🇫", text: "to 🇩🇪" },
    { row: "❯ Look around.", text: "Look around." },
    { row: "❯ Look around. ", text: "Look around. " },
    { row: "  the last line", text: "One line,\nand the last line" },
    { row: "  half of a wo", text: "The first half of a wo" },
    { row: "❯ café", text: "cafe\u0301" },
    { row: "❯ to 🇩", text: "to 🇩🇪" },
    { row: "❯ Thanks 👍", text: "Thanks 👍🏽" },
    { row: "❯ by 👩", text: "by 👩🏽‍💻" },
    { row: "❯ like ❤️ ", text: "like ❤️" },
    { row: "❯ end 1⃣ ", text: "end 1️⃣" },
    { row: "❯ 你好", text: "你好" },
    { row: "❯ नमस्ते", text: "नमस्ते" },
  ])("compares $text with the row $row", ({ ends = true, row, text }) => {
    expect(endsLikeRow(text, row)).toBe(ends);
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
