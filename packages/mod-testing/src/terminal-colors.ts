import type { Colors } from "@microsoft/tui-test";

import type { Mode } from "./drawing.ts";

/**
 * The colors of a terminal. A program gets the named ones by their number, 0 to 15, and has
 * no say in how they look. These are the ones of GitHub, which are easy to read as text.
 */
export const COLORS = {
  dark: {
    background: "#1e1e1e",
    black: "#2f3742",
    blue: "#58a6ff",
    brightBlack: "#656c76",
    brightBlue: "#79c0ff",
    brightCyan: "#56d4dd",
    brightGreen: "#56d364",
    brightMagenta: "#d2a8ff",
    brightRed: "#ffa198",
    brightWhite: "#ffffff",
    brightYellow: "#e3b341",
    cyan: "#39c5cf",
    foreground: "#d4d4d4",
    green: "#3fb950",
    magenta: "#be8fff",
    red: "#ff7b72",
    white: "#f0f6fc",
    yellow: "#d29922",
  },
  light: {
    background: "#ffffff",
    black: "#1f2328",
    blue: "#0969da",
    brightBlack: "#393f46",
    brightBlue: "#218bff",
    brightCyan: "#3192aa",
    brightGreen: "#1a7f37",
    brightMagenta: "#a475f9",
    brightRed: "#a40e26",
    brightWhite: "#818b98",
    brightYellow: "#633c01",
    cyan: "#1b7c83",
    foreground: "#1f1f1f",
    green: "#116329",
    magenta: "#8250df",
    red: "#cf222e",
    white: "#59636e",
    yellow: "#4d2d00",
  },
} as const satisfies Record<Mode, Colors>;
