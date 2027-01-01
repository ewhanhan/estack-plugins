import { describe, expect, it } from "vite-plus/test";

import { getsCard } from "./card-rules.ts";

const block = { isClosed: true, language: "ts", source: "a" };
const viewport = { columns: 48, isFullscreen: true, rows: 40 };

describe(getsCard, () => {
  it.each([
    ["code", block],
    ["code that is too wide", { ...block, source: "a".repeat(200) }],
    [
      "plain text that fits",
      { ...block, language: "", source: "a".repeat(40) },
    ],
    [
      "wide characters that fit",
      { ...block, language: "", source: "字".repeat(20) },
    ],
    [
      "tabs that fit",
      {
        ...block,
        language: "",
        source: `1234567\t12345678\t${"a".repeat(16)}`,
      },
    ],
  ])("gives %s a card", (_name, props) => {
    expect(getsCard(props, viewport)).toBeTruthy();
  });

  it.each([
    ["an open block", { ...block, isClosed: false, source: "" }],
    ["an empty block", { ...block, source: "\n" }],
    [
      "plain text that is too wide",
      { ...block, language: "txt", source: `a\n${"a".repeat(41)}` },
    ],
    [
      "wide characters that don't fit",
      { ...block, language: "", source: `${"字".repeat(20)}a` },
    ],
    [
      "tabs that don't fit",
      {
        ...block,
        language: "",
        source: `1234567\t12345678\t${"a".repeat(17)}`,
      },
    ],
  ])("gives %s no card", (_name, props) => {
    expect(getsCard(props, viewport)).toBeFalsy();
  });

  it("gives no card outside fullscreen", () => {
    expect(getsCard(block, { ...viewport, isFullscreen: false })).toBeFalsy();
  });

  it("gives plain text a card when the width isn't known", () => {
    expect(getsCard({ ...block, language: "" }, undefined)).toBeTruthy();
  });
});
