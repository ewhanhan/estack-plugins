import type { Site } from "./mod.ts";
import type { Screen } from "./screen.ts";

const EDGE = 5;
const LINE = "─";
const MARK = "[-]";
const MORE = "↑";
const SIGN = 2;

/** A part of what a terminal shows. */
export type Region = {
  readonly height: number;
  readonly left: number;
  readonly top: number;
  readonly width: number;
};

const findPane = (screen: Screen) => {
  const top = screen.findIndex((row) => row.includes("╭"));
  const edge = screen[top] ?? [];
  const left = edge.indexOf("╭");
  const bottom = screen.findLastIndex((row) => row[left] === "╰");

  return top === -1
    ? null
    : ({
        left,
        top,
        height: bottom - top + 1,
        width: edge.lastIndexOf("╮") - left + 1,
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
 * update of Claude Code can change it. A pane has a frame. Above the prompt box, no mod can
 * draw in the last five columns. There, its first row has the mark `[-]`, and the line on
 * top of the prompt box goes to the edge. The row right above that line belongs to Claude
 * Code too.
 */
export const findSite = (screen: Screen, site: Site) =>
  site.component === "Pane" ? findPane(screen) : findAbovePrompt(screen);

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
