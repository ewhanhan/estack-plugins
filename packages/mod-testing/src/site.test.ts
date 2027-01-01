import { describe, expect, it } from "vite-plus/test";

import { findSite } from "./site.ts";

const COLUMNS = 40;
const EFFORT = "                    ◐ medium · /effort";
const LINE = "─".repeat(COLUMNS);
const PROMPT_BOX = [LINE, "❯", LINE, "  ⏸ manual mode on · ? for shortcuts …"];
const WAITING = " ✻ Suggesting…         0: ✕ Dismiss [-]";

const draw = (...rows: readonly string[]) =>
  rows.map((row) =>
    Array.from({ length: COLUMNS }, (_, column) => row[column] ?? " ")
  );

describe(findSite, () => {
  it.each([
    { rows: [WAITING], what: "one row" },
    {
      rows: [
        " 1: • Finish the dark mode switch…  [-]",
        " 2: ↑ Commit this",
        "           4: ▾ More   0: ✕ Dismiss",
      ],
      what: "several rows",
    },
    {
      rows: [
        " ✻ Sugg…   4: ▴ Less   0: ✕ Dismiss [-]",
        "╭───────────────╮ ╭───────────────╮",
        "│ 1: • Fix it   │ │ 2: ↑ Commit   │",
        "╰───────────────╯ ╰───────────────╯",
      ],
      what: "cards",
    },
    {
      rows: [WAITING, "─".repeat(35), " 1: • Leave the mark [-]"],
      what: "a line and a mark of the mod's own",
    },
    { below: "", rows: [WAITING], what: "a row outside the fullscreen mode" },
  ])("finds $what above the prompt box", ({ below = EFFORT, rows }) => {
    const screen = draw("✻ Baked for 0s", ...rows, below, ...PROMPT_BOX);

    expect(findSite(screen, { component: "AbovePrompt" })).toStrictEqual({
      height: rows.length,
      left: 0,
      top: 1,
      width: 35,
    });
  });

  it("goes by the last mark on the screen, and by the line below it", () => {
    const screen = draw(WAITING, LINE, WAITING, EFFORT, ...PROMPT_BOX);

    expect(findSite(screen, { component: "AbovePrompt" })).toStrictEqual({
      height: 1,
      left: 0,
      top: 2,
      width: 35,
    });
  });

  it("finds the prompt box when the name of the session hides its line", () => {
    const line = " a-long-name-that-a-session-can-have-… ─";
    const screen = draw(WAITING, EFFORT, line, "❯", LINE);

    expect(findSite(screen, { component: "AbovePrompt" })).toStrictEqual({
      height: 1,
      left: 0,
      top: 0,
      width: 35,
    });
  });

  it("finds nothing above the prompt box without the mark or the box", () => {
    const noMark = draw("✻ Baked for 0s", EFFORT, ...PROMPT_BOX);

    const noBox = draw(WAITING, " Do you want to proceed?", " ❯ 1. Yes");

    expect(findSite(noMark, { component: "AbovePrompt" })).toBeNull();
    expect(findSite(noBox, { component: "AbovePrompt" })).toBeNull();
  });

  it("finds a pane by its frame", () => {
    const site = { component: "Pane", id: "list", title: "List" } as const;

    const screen = draw(
      "                  │                    ✕",
      "⏺ Done.           │╭──────────────────╮",
      "                  ││ Nothing yet.     │",
      "                  │╰──────────────────╯",
      "◐ medium · /effort│",
      ...PROMPT_BOX
    );

    expect(findSite(screen, site)).toStrictEqual({
      height: 3,
      left: 19,
      top: 1,
      width: 20,
    });
    expect(findSite(draw("⏺ Done.", ...PROMPT_BOX), site)).toBeNull();
  });
});
