import type { TuiTest } from "@microsoft/tui-test";

import type { View } from "../../../plugin/test/views.ts";

/** What a terminal shows of the pane. */
export type Screen = {
  /** The column in which the pane begins. */
  readonly left: number;
  /** What each row of the terminal has from there on. */
  readonly lines: readonly string[];
  /** The row with the upper edge of the pane. */
  readonly top: number;
};

/**
 * Reads what a terminal shows of the pane. It goes cell by cell, because a wide letter
 * takes two cells and only one place in a text. That takes long, so to see whether
 * anything changed, read only the text.
 */
export const readScreen = async (
  terminal: Pick<TuiTest, "cells" | "text">,
  { height, width }: View["window"]
) => {
  const text = await terminal.text();
  const top = text.split("\n").findIndex((line) => line.includes("╭"));
  const edge = await terminal.cells(0, Math.max(top, 0), width, 1);

  const left = Math.max(
    edge.findIndex(({ char }) => char === "╭"),
    0
  );

  const columns = width - left;
  const cells = await terminal.cells(left, 0, columns, height);

  const lines = Array.from({ length: height }, (_, row) =>
    cells
      .slice(row * columns, (row + 1) * columns)
      .map(({ char }) => char)
      .join("")
      .trimEnd()
  );

  return { left, lines, top } satisfies Screen;
};

const CARD_TOP = /^.{1,3}╭/u;
const FULL_LINE = /\S │.│$/u;
const LEFT_FRAME = /^│ │ ?/u;
const RIGHT_FRAME = /│.│$/u;
const FOCUS = /^(?:│┃│ |│ │┃)/u;

/** A call in the list, as a card. */
export type Card = {
  /** What an expanded call shows below its line. Null when it isn't expanded. */
  readonly details: readonly string[] | null;
  /** The line of the call, and the one below it that says what went wrong. */
  readonly head: readonly string[];
  /** Whether the keys act on this call. Claude Code marks it with a "┃" at its left. */
  readonly isFocused: boolean;
  /** The row with the line of the call. */
  readonly row: number;
  /** The line of the call. */
  readonly title: string;
};

const removeFrame = (line: string) =>
  line.replace(LEFT_FRAME, "").replace(RIGHT_FRAME, "").trimEnd();

const joinBroken = (lines: readonly string[]) =>
  lines
    .map((line) =>
      FULL_LINE.test(line) ? removeFrame(line) : `${removeFrame(line)}\n`
    )
    .join("")
    .trimEnd()
    .split("\n");

/**
 * Lists the cards that are in sight. An empty line in one is where its details begin. Of
 * those, it puts the lines together that are broken because they are too long, so that a
 * path is in one piece. A space where a line broke is lost. When not all calls fit, there
 * is a scroll bar between the frame of the card and that of the pane.
 */
export const findCards = ({ lines: marked, top }: Screen) => {
  const lines = marked.map((line) => line.replace(FOCUS, "│ │ "));

  const starts = lines.flatMap((line, row) =>
    row > top && CARD_TOP.test(line) ? [row + 1] : []
  );

  return starts.map((row) => {
    const rest = lines.slice(row);
    const end = rest.findIndex((line) => !line.startsWith("│ │"));
    const inside = end === -1 ? rest : rest.slice(0, end);
    const middle = inside.findIndex((line) => removeFrame(line) === "");

    return {
      row,
      details: middle === -1 ? null : joinBroken(inside.slice(middle + 1)),
      head: inside
        .slice(0, middle === -1 ? undefined : middle)
        .map(removeFrame),
      isFocused: FOCUS.test(marked[row] ?? ""),
      title: removeFrame(inside[0] ?? ""),
    } satisfies Card;
  });
};
