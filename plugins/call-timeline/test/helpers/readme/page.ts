import type { Cell } from "@microsoft/tui-test";

const CELL = { height: 18, width: 8.4 };
const MARGIN = 12;

const PAPER = {
  dark: { background: "#161616", color: "#d4d4d4" },
  light: { background: "#ffffff", color: "#1f2328" },
} as const;

const escapeText = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;");

const writeCell = ({ bg, bold, char, dim, fg, italic, underline }: Cell) => {
  const styles = [
    fg !== "default" && `color: ${fg}`,
    bold && "font-weight: bold",
    dim && "opacity: 0.6",
    italic && "font-style: italic",
    underline && "text-decoration: underline",
  ].filter(Boolean);

  const paper = bg === "default" ? "" : `background: ${bg}`;

  return `<div style="${paper}"><span style="${styles.join("; ")}">${escapeText(char)}</span></div>`;
};

type PageProps = {
  readonly cells: readonly Cell[];
  readonly columns: number;
  readonly mode: keyof typeof PAPER;
};

/**
 * Writes what a terminal shows as a page. A browser has a font for every sign in it, and
 * the pictures that `@microsoft/tui-test` makes lack some of those that Claude Code uses.
 * The signs are above the background of every cell, else that would cut lines into pieces.
 *
 * It knows only colors that are written in full. Claude Code uses no others there.
 */
export const writePage = ({ cells, columns, mode }: PageProps) => {
  const { background, color } = PAPER[mode];

  return `<!doctype html>
<style>
  body { margin: 0; width: max-content }
  main {
    background: ${background};
    color: ${color};
    display: grid;
    font: 14px/${CELL.height}px Menlo, monospace;
    grid-auto-rows: ${CELL.height}px;
    grid-template-columns: repeat(${columns}, ${CELL.width}px);
    padding: ${MARGIN}px;
    white-space: pre;
  }
  span { position: relative; z-index: 1 }
</style>
<main>${cells.map(writeCell).join("")}</main>`;
};
