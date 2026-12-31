import type { RenderPropsOf, RenderViewport } from "claude-code";

import { CARD_COLUMNS } from "./code-card.tsx";

const PLAIN_TEXT = new Set(["", "ascii", "plaintext", "text", "txt"]);
const WIDE_CHARACTER = /[\u{2E80}-\u{10FFFF}]|\p{Emoji_Presentation}/gu;

const countColumns = (line: string) =>
  line.replaceAll(WIDE_CHARACTER, "xx").length;

const fits = (source: string, columns: number) =>
  source
    .split("\n")
    .every((line) => countColumns(line) <= columns - CARD_COLUMNS);

/**
 * Whether a block has no language, or one that says it isn't code. Its lines are
 * never wrapped. Where a pane beside the reply takes some of the width, they can
 * be too long even in a card, and are then cut off.
 */
export const isPlainText = (language: string) => PLAIN_TEXT.has(language);

/**
 * Whether to draw a block as a card.
 *
 * Claude Code asks for a block when it opens, and again when it closes. Until it
 * closes there is no code to copy. Outside fullscreen, Claude Code takes no
 * clicks, so the buttons would do nothing.
 *
 * A line that is too long wraps in the card. That is fine for code, but it takes
 * a diagram apart, and plain text is often a diagram. Claude Code's own drawing
 * scrolls sideways instead, but not inside a card. So plain text that doesn't fit
 * gets no card.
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
