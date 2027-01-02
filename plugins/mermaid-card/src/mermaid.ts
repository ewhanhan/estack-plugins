import { detectType, initialize, parse, render, supportsFormat } from "mermaid";
import type { StyledTextRun } from "mermaid";
import * as z from "zod/mini";

import type { Mode } from "./colors.ts";

/**
 * A diagram as text, and in `rows` the same text in parts that say what they are. One that
 * isn't valid is `invalid`, one without anything in it is `empty`, and one of a type
 * without text is `none`.
 */
export type TextDrawing =
  | {
      readonly columns: number;
      readonly kind: "text";
      readonly rows: readonly (readonly StyledTextRun[])[];
      readonly text: string;
    }
  | { readonly kind: "empty" | "invalid" | "none" };

/** The pixels for one column, with which the letters of Mermaid are about as tall as a row. */
export const COLUMN = 8;

const ID = "m";
const DARK = "#1f2020";
const LIGHT = "#ffffff";

const ownColorsSchema = z.object({ background: z.optional(z.string()) });

initialize({ output: { cssVariables: false } });

const chooseColors = async (source: string, mode: Mode) => {
  const { config } = await parse(source);
  const own = config.theme;

  if (own !== undefined) {
    const usual = own.includes("dark") ? DARK : LIGHT;
    const { data } = ownColorsSchema.safeParse(config.themeVariables);

    return { background: data?.background ?? usual, theme: own };
  }

  return {
    background: mode === null ? LIGHT : undefined,
    theme: mode === "dark" ? ("dark" as const) : ("default" as const),
  };
};

/** Draws a diagram as text. Mermaid makes it narrower to fit, but can't always. */
export const drawText = async (source: string, maxWidth: number) => {
  const none: TextDrawing = { kind: "none" };
  const invalid: TextDrawing = { kind: "invalid" };
  const empty: TextDrawing = { kind: "empty" };

  try {
    if (!supportsFormat(detectType(source), "ascii")) {
      return none;
    }

    const { columns, styledRows, text } = await render(ID, source, {
      ascii: { maxWidth },
      format: "ascii",
      styled: true,
    });

    if (text.trim() === "") {
      return empty;
    }

    const drawing: TextDrawing = {
      columns,
      text,
      kind: "text",
      rows: styledRows,
    };

    return drawing;
  } catch {
    return invalid;
  }
};

/**
 * Draws a diagram as an SVG that resvg can read. That knows no CSS variables, so the colors
 * are in the drawing itself.
 *
 * The drawing has no background where that of the terminal fits. It gets one where nobody
 * knows that, and when the diagram sets a theme of its own. The letters of such a theme can
 * be white, so the drawing then gets the background that the theme names.
 */
export const drawSvg = async (source: string, columns: number, mode: Mode) => {
  const { background, theme } = await chooseColors(source, mode);

  const { height, svg, width } = await render(ID, source, {
    availableWidth: columns * COLUMN,
    config: { theme },
  });

  return { background, height, svg, width };
};
