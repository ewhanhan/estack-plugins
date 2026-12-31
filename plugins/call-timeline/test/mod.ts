import path from "node:path";

import { PANE } from "../src/pane-keys.ts";
import type { Mod } from "./helpers/session/mod.ts";

/** The timeline, as the drivers know it. In a terminal, Claude Code draws a frame around it. */
export const MOD: Mod = {
  name: "call-timeline",
  findInTerminal: (screen) => {
    const top = screen.findIndex((row) => row.includes("╭"));
    const edge = screen[top] ?? [];
    const left = edge.indexOf("╭");
    const bottom = screen.findLastIndex((row) => row[left] === "╰");

    return top === -1
      ? null
      : {
          left,
          top,
          height: bottom - top + 1,
          width: edge.lastIndexOf("╮") - left + 1,
        };
  },
  root: path.join(import.meta.dirname, ".."),
  site: { component: "Pane", id: PANE, title: "Timeline" },
};
