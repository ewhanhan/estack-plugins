import type { Site } from "./mod.ts";
import type { Screen } from "./screen.ts";

const EDGE = 5;
const LINE = "─";
const MARK = "[-]";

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
