import type { Site } from "./mod.ts";
import type { Screen } from "./screen.ts";

const CLOSE = "✕";
const CORNER = "✕─╮";
const EDGE = 5;
const FRAME = 2;
const LINE = "─";
const MARK = "[-]";
const MORE = "↑";
const SIDE = "│";
const SIGN = 2;

/** A part of what a terminal shows. */
export type Region = {
  readonly height: number;
  readonly left: number;
  readonly top: number;
  readonly width: number;
};

const findBesideConversation = (screen: Screen) => {
  const [marks = [], ...rows] = screen;
  const side = marks.lastIndexOf(SIDE);

  return side === -1 || marks.at(-2) !== CLOSE
    ? null
    : ({
        height: [...rows, []].findIndex((row) => row[side] !== SIDE),
        left: side + 1,
        top: 1,
        width: marks.length - side - 1,
      } satisfies Region);
};

const findFrame = (screen: Screen) => {
  const top = screen.findLastIndex((row) => row.join("").endsWith(CORNER));
  const { length: width } = screen[top] ?? [];
  const bottom = screen.findIndex(([first], row) => row > top && first === "╰");

  return top === -1 || bottom === -1
    ? null
    : ({ height: bottom - top + 1, left: 0, top, width } satisfies Region);
};

const findInFrame = (screen: Screen) => {
  const frame = findFrame(screen);

  return frame === null
    ? null
    : ({
        height: frame.height - 2,
        left: FRAME,
        top: frame.top + 1,
        width: frame.width - 2 * FRAME,
      } satisfies Region);
};

const findAbovePrompt = (screen: Screen) => {
  const edges = screen.map((row) => row.slice(-EDGE).join("").trim());
  const top = edges.lastIndexOf(MARK);
  const { length: columns } = screen[top] ?? [];

  const promptBox = edges.findIndex(
    (edge, row) => row > top && edge.endsWith(LINE)
  );

  return top === -1 || promptBox === -1
    ? null
    : ({
        top,
        height: promptBox - top - 1,
        left: 0,
        width: columns - EDGE,
      } satisfies Region);
};

/**
 * Finds what a mod has drawn in a terminal. Null when it shows nothing there.
 *
 * It goes by what Claude Code draws around a mod. That's the same for every mod, but an
 * update of Claude Code can change it.
 *
 * A pane has the mark `✕`. Beside the conversation, the mark is at the end of the first row,
 * and the pane is below it, to the right of a line. In a small window, the pane is above the
 * prompt box. Then it has a frame, with the mark in it. Nothing there says whose pane it is.
 *
 * Another mod above the prompt box can't draw in the last five columns. There, its first row
 * has the mark `[-]`, and the line on top of the prompt box goes to the edge. The row right
 * above that line belongs to Claude Code too.
 */
export const findSite = (screen: Screen, site: Site) =>
  site.component === "Pane"
    ? (findBesideConversation(screen) ?? findInFrame(screen))
    : findAbovePrompt(screen);

const countRows = (screen: Screen, { height, left, top, width }: Region) =>
  screen
    .slice(top, top + height)
    .findLastIndex((row) =>
      row.slice(left, left + width).some((cell) => cell.trim() !== "")
    ) + 1;

/**
 * Finds what belongs in a picture of a mod: what it has drawn, without the empty rows at the
 * end. Null as long as it shows nothing.
 *
 * In a small window, the frame that Claude Code draws around a pane is in the picture too.
 * It shows whether a text that is too wide runs over it.
 */
export const findPicture = (screen: Screen, site: Site) => {
  const drawn = findSite(screen, site);

  if (drawn === null || countRows(screen, drawn) === 0) {
    return null;
  }

  const isFramed =
    site.component === "Pane" && findBesideConversation(screen) === null;

  const region = (isFramed ? findFrame(screen) : null) ?? drawn;

  return { ...region, height: countRows(screen, region) } satisfies Region;
};

/**
 * Lists the lines in which something covers the right side of the frame around a region. The
 * frame can be the one of Claude Code, or one that the mod has drawn around everything.
 */
export const findFrameGaps = (
  screen: Screen,
  { height, left, top, width }: Region
) => {
  const edge = screen
    .slice(top, top + height)
    .map((row) => row[left + width - 1]);

  return edge[0] === "╮"
    ? edge
        .slice(1, edge.indexOf("╯"))
        .flatMap((cell, index) => (cell === SIDE ? [] : [index + 1]))
    : [];
};

/**
 * Finds the text in the prompt box of a terminal. Null when there is no prompt box.
 *
 * The box is between the last two lines that reach the edge of the screen. Only their end
 * counts, because a long name of the session can take the place of the rest. Claude's answer
 * can have such lines too, but it's indented. So the text needs a sign in front of it: `❯`,
 * or `!` in shell mode. When it has more rows than the box has room for, its first row can
 * be out of sight. Then the upper line says how many rows are, such as `↑ 27 more`.
 */
export const findPromptBox = (screen: Screen) => {
  const lines = screen.flatMap((row, index) =>
    row.at(-1) === LINE ? [index] : []
  );

  const [above = 0, below = 0] = lines.slice(-2);
  const [first] = screen.slice(above + 1, below);
  const hasMore = screen[above]?.includes(MORE) === true;

  return first === undefined || (first[0] === " " && !hasMore)
    ? null
    : ({
        height: below - above - 1,
        left: SIGN,
        top: above + 1,
        width: first.length - SIGN,
      } satisfies Region);
};
