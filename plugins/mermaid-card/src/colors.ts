import { contrastRatio, formatColor, parseColor } from "@mermaid-js/core/theme";
import type { Rgba } from "@mermaid-js/core/theme";
import type { TextProps } from "claude-code";
import type { StyledTextRun } from "mermaid";

/** The colors of a person's Claude Code. It is `null` when a mod can't tell. */
export type Mode = "dark" | "light" | null;

type Look = Pick<TextProps, (typeof LOOK)[number]>;

type Piece = { readonly look: Look; readonly text: string };

const LOOK = [
  "backgroundColor",
  "color",
  "dimColor",
  "italic",
  "weight",
] as const satisfies readonly (keyof TextProps)[];

const BLACK: Rgba = [0, 0, 0, 1];
const WHITE: Rgba = [255, 255, 255, 1];
const DARK: Rgba = [31, 32, 32, 1];

const LEAST_CONTRAST = 2;

const PLAIN: Look = {};
const BORDER: Look = { color: "suggestion" };
const DIM: Look = { dimColor: true };

const SERIES: readonly Look[] = [
  { color: "suggestion" },
  { color: "success" },
  { color: "warning" },
  { color: "merged" },
  { color: "error" },
  { color: "planMode" },
];

const chooseUsualLook = ({ role, series }: StyledTextRun) => {
  if (role === "connector" || role === "axis") {
    return DIM;
  }

  if (role !== "label" && series !== undefined) {
    return SERIES[series % SERIES.length] ?? PLAIN;
  }

  return role === "border" ? BORDER : PLAIN;
};

const readColor = (value = "") => {
  const color = parseColor(value);

  return color?.[3] === 1 ? color : undefined;
};

const chooseLetters = (fill: Rgba) =>
  contrastRatio(BLACK, fill) > contrastRatio(WHITE, fill) ? BLACK : WHITE;

const isVisible = (color: Rgba, mode: Mode) =>
  (mode === "light" || contrastRatio(color, DARK) >= LEAST_CONTRAST) &&
  (mode === "dark" || contrastRatio(color, WHITE) >= LEAST_CONTRAST);

const chooseOwnColors = ({ role, style }: StyledTextRun, mode: Mode) => {
  const color = readColor(style?.foreground);
  const fill = readColor(style?.background);

  if (fill !== undefined) {
    return {
      backgroundColor: formatColor(fill),
      color: formatColor(color ?? chooseLetters(fill)),
    } satisfies Look;
  }

  return color !== undefined && role !== "label" && isVisible(color, mode)
    ? ({ color: formatColor(color) } satisfies Look)
    : null;
};

const chooseLook = (run: StyledTextRun, mode: Mode) => {
  const usual = chooseUsualLook(run);
  const { style } = run;

  if (style === undefined) {
    return usual;
  }

  return {
    ...(chooseOwnColors(run, mode) ?? usual),
    ...(style.bold === true && { weight: "bold" }),
    ...(style.italic === true && { italic: true }),
  } satisfies Look;
};

const looksSame = (one: Look, other: Look) =>
  LOOK.every((name) => one[name] === other[name]);

/**
 * Gives each part of a diagram its colors: those of the person's theme, and those that the
 * diagram sets where they can be read.
 *
 * Letters in a color of the diagram need its fill behind them, and otherwise keep the color
 * of the theme. On a fill without a color for letters, they are black or white. A line in a
 * color of the diagram needs a contrast of 2 to the background of the terminal. The dark gray
 * that many diagrams set has 1.3 on a dark one.
 *
 * Claude Code knows few names of colors, so each color is in hex. Neighbors that look the
 * same are one part, because a large diagram has thousands.
 */
export const colorText = (
  rows: readonly (readonly StyledTextRun[])[],
  mode: Mode
) => {
  const pieces: Piece[] = [];

  const add = (look: Look, text: string) => {
    const last = pieces.at(-1);

    if (last !== undefined && looksSame(last.look, look)) {
      pieces.splice(-1, 1, { look, text: last.text + text });
    } else {
      pieces.push({ look, text });
    }
  };

  for (const [index, row] of rows.entries()) {
    if (index > 0) {
      add(PLAIN, "\n");
    }

    for (const run of row) {
      add(chooseLook(run, mode), run.text);
    }
  }

  return pieces;
};
