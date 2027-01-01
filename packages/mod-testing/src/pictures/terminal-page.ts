import type { Cell, Color, Colors } from "@microsoft/tui-test";

import type { Mode } from "../drawing.ts";
import { COLORS } from "../terminal-colors.ts";

const CELL = { height: 17, width: 8.5 };
const FONT_SIZE = 14;

const ASCII = /^[ -~]?$/u;
const LINE = /[\u2500-\u257F]/u;
const BLOCK = /[\u2580-\u259F]/u;

const STEPS = [0, 95, 135, 175, 215, 255];
const GRAYS = Array.from({ length: 24 }, (_, step) => 8 + 10 * step);

const NAMES = [
  "black",
  "red",
  "green",
  "yellow",
  "blue",
  "magenta",
  "cyan",
  "white",
  "brightBlack",
  "brightRed",
  "brightGreen",
  "brightYellow",
  "brightBlue",
  "brightMagenta",
  "brightCyan",
  "brightWhite",
] as const satisfies readonly (keyof Colors)[];

const LINE_STYLES = {
  curly: "wavy",
  dashed: "dashed",
  dotted: "dotted",
  double: "double",
  none: "solid",
  single: "solid",
} as const satisfies Record<Cell["underline_style"], string>;

const FIXED = [
  ...STEPS.flatMap((red) =>
    STEPS.flatMap((green) =>
      STEPS.map((blue) => `rgb(${red} ${green} ${blue})`)
    )
  ),
  ...GRAYS.map((gray) => `rgb(${gray} ${gray} ${gray})`),
];

const listColors = (mode: Mode) =>
  new Map<Color, string>(
    [...NAMES.map((name) => COLORS[mode][name]), ...FIXED].entries()
  );

const NUMBERED = { dark: listColors("dark"), light: listColors("light") };

const writeStyle = (cell: Cell, mode: Mode) => {
  const read = (color: Color, normal: string) =>
    color === "default" ? normal : (NUMBERED[mode].get(color) ?? String(color));

  const front = read(cell.fg, COLORS[mode].foreground);
  const back = read(cell.bg, COLORS[mode].background);
  const [ink, paper] = cell.inverse ? [back, front] : [front, back];

  const lines = [
    cell.underline && "underline",
    cell.strike && "line-through",
  ].filter(Boolean);

  const lineStyle = LINE_STYLES[cell.underline_style];
  const lineColor = read(cell.underline_color, "currentcolor");

  return [
    `--paper: ${paper}`,
    `color: ${ink}`,
    cell.dim && `color: color-mix(in srgb, ${ink}, ${paper})`,
    cell.invisible && "color: transparent",
    cell.bold && "font-weight: bold",
    cell.italic && "font-style: italic",
    lines.length > 0 &&
      `text-decoration: ${lines.join(" ")} ${lineStyle} ${lineColor}`,
  ]
    .filter(Boolean)
    .join("; ");
};

const findKind = (sign: string, isWide: boolean) => {
  if (isWide) {
    return "wide";
  }

  if (BLOCK.test(sign)) {
    return "block";
  }

  return LINE.test(sign) ? "line" : "narrow";
};

const writeSign = (sign: string, isWide: boolean) =>
  ASCII.test(sign)
    ? sign.replace("&", "&amp;").replace("<", "&lt;")
    : `<bdi class="${findKind(sign, isWide)}">${sign}</bdi>`;

const writeRow = (row: readonly Cell[], mode: Mode) => {
  const runs: { signs: string; readonly style: string }[] = [];

  for (const [column, cell] of row.entries()) {
    const style = writeStyle(cell, mode);
    const isCut = column === 0 && cell.char === "";
    const isWide = row[column + 1]?.char === "";
    const signs = isCut ? " " : writeSign(cell.char, isWide);
    const run = runs.at(-1);

    if (run?.style === style) {
      run.signs += signs;
    } else {
      runs.push({ signs, style });
    }
  }

  const spans = runs.map(
    ({ signs, style }) => `<span style="${style}">${signs}</span>`
  );

  return `<div>${spans.join("")}</div>`;
};

/**
 * Writes what a part of a terminal shows as a page, with a `<div>` for each row, and a
 * `<span>` for each piece of it that looks the same. Take its picture at twice the size, so
 * that a cell has whole pixels.
 *
 * A sign that isn't ASCII can come from another font, in another width. So it gets a box as
 * wide as its cells, and what is behind it stays in its column. That also keeps Arabic in the
 * order of the cells. A sign that takes two cells is an emoji wherever it can be one, because
 * Menlo has a plain `⚡` too.
 *
 * A row is a bit lower than the lines of a frame in Menlo, so that they touch. Bold Menlo has
 * no such lines. A block such as `█` is lower than a row, so it's stretched. The paper is
 * behind the signs of every cell, else it would cut off what sticks out of a cell.
 */
export const writeTerminalPage = (cells: readonly Cell[], mode: Mode) => {
  const rows = [...Map.groupBy(cells, ({ y }) => y).values()];

  return `<!doctype html>
<meta charset="utf-8">
<style>
  body { background: ${COLORS[mode].background}; margin: 0 }
  main {
    font: ${FONT_SIZE}px/${CELL.height}px Menlo, monospace;
    letter-spacing: calc(${CELL.width}px - 1ch);
    white-space: pre;
    width: max-content;
  }
  span, bdi { display: inline-block; height: ${CELL.height}px; vertical-align: top }
  span { position: relative }
  span::before {
    background: var(--paper);
    content: "";
    inset: 0;
    position: absolute;
    z-index: -1;
  }
  bdi { text-decoration: inherit; width: ${CELL.width}px }
  .line { font-weight: normal }
  .block { transform: scaleY(1.19); transform-origin: 0 ${FONT_SIZE}px }
  .wide {
    font-variant-emoji: emoji;
    letter-spacing: calc(${2 * CELL.width}px - 1em);
    width: ${2 * CELL.width}px;
  }
</style>
<main>${rows.map((row) => writeRow(row, mode)).join("")}</main>`;
};
