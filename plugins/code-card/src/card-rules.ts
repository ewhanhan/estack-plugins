import type { RenderPropsOf, RenderViewport } from "claude-code";

import { CARD_COLUMNS } from "./code-card.tsx";

const PLAIN_TEXT = new Set(["", "ascii", "plaintext", "text", "txt"]);
const WIDE_CHARACTER = /[\u{2E80}-\u{10FFFF}]|\p{Emoji_Presentation}/gu;
const TAB = 8;

const countColumns = (line: string) =>
  line
    .replaceAll(WIDE_CHARACTER, "xx")
    .split("\t")
    .reduce(
      (columns, text) => columns - (columns % TAB) + TAB + text.length,
      -TAB
    );

const fits = (source: string, columns: number) =>
  source
    .split("\n")
    .every((line) => countColumns(line) <= columns - CARD_COLUMNS);

const isPlainText = (language: string) => PLAIN_TEXT.has(language);

/**
 * Whether to draw a block as a card.
 *
 * Claude Code asks for a block when it opens, and again when it closes. Until it
 * closes there is no code to copy. Outside fullscreen, Claude Code takes no
 * clicks, so the buttons would do nothing.
 *
 * A line that is too long wraps in the card. That is fine for code, but it takes
 * a diagram apart, and plain text is often a diagram. Without a card there is more
 * room. So plain text that doesn't fit gets no card.
 */
export const getsCard = (
  { isClosed, language, source }: RenderPropsOf["CodeBlock"],
  viewport: RenderViewport | undefined
) => {
  if (!isClosed || source.trim() === "" || viewport?.isFullscreen === false) {
    return false;
  }

  return (
    !isPlainText(language) ||
    viewport === undefined ||
    fits(source, viewport.columns)
  );
};
