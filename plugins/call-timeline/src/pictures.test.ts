import { describe, expect, it } from "vite-plus/test";

import { MAX_PNG_LENGTH, picture, readPrinted } from "./pictures.ts";

const PNG = "iVBORw0KGgoAAAANSUhEUgAAAKAAAABa";
const FLAT_PNG = "iVBORw0KGgoAAAANSUhEUgAAAKAAAAAA";

describe(picture, () => {
  it.each([
    ["draws the largest PNG file", MAX_PNG_LENGTH, true],
    ["describes one that is larger", MAX_PNG_LENGTH + 1, false],
  ])("%s that Claude Code draws", (_what, length, isDrawn) => {
    const { drawing } = picture({
      base64: PNG.padEnd(length, "A"),
      bytes: 1,
      href: null,
      name: "a.png",
      size: { height: 90, width: 160 },
    });

    expect(drawing !== null).toBe(isDrawn);
  });
});

describe(readPrinted, () => {
  it("draws a PNG file, and reads its size from its start", () => {
    const base64 = PNG.padEnd(4096, "A");

    expect(readPrinted(`data:image/png;base64,${base64}\n`)).toStrictEqual({
      caption: "160×90 · 3 KB",
      drawing: { alt: "PNG picture", height: 90, png: base64, width: 160 },
      href: null,
      kind: "image",
    });
  });

  it.each([
    ["another format", "data:image/jpeg;base64,/9j/", "JPEG picture · 1 KB"],
    [
      "a format with a longer name",
      "data:image/svg+xml;charset=utf-8;base64,PHN2Zz4=",
      "SVG picture · 1 KB",
    ],
    [
      "a JPEG that says it's a PNG",
      "data:image/png;base64,/9j/",
      "PNG picture · 1 KB",
    ],
    [
      "a PNG file without pixels",
      `data:image/png;base64,${FLAT_PNG}`,
      "PNG picture · 1 KB",
    ],
    [
      "a PNG file that ends too early",
      `data:image/png;base64,${PNG.slice(0, -2)}`,
      "PNG picture · 1 KB",
    ],
  ])("describes %s", (_what, text, caption) => {
    expect(readPrinted(text)).toMatchObject({ caption, drawing: null });
  });

  it.each([
    "",
    "data:image/png;base64,",
    "data:image/svg+xml,%3Csvg%3E",
    "data:text/plain;base64,YQ==",
    "one, two",
  ])("finds no picture in %j", (text) => {
    expect(readPrinted(text)).toBeNull();
  });
});
