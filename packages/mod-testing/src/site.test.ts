import { describe, expect, it } from "vite-plus/test";

import { findFrameGaps, findPicture, findPromptBox, findSite } from "./site.ts";

const COLUMNS = 40;
const EFFORT = "                    ◐ medium · /effort";
const LINE = "─".repeat(COLUMNS);
const PROMPT_BOX = [LINE, "❯", LINE, "  ⏸ manual mode on · ? for shortcuts …"];
const PANE = { component: "Pane", id: "list", title: "List" } as const;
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

  it.each([
    {
      height: 4,
      rows: [
        "⏺ Done.           │                   ✕",
        "│ a │ b │         │Nothing yet.",
        "                  │[ Clear ]",
        "                  │",
        "◐ medium · /effort│",
        ...PROMPT_BOX,
      ],
      what: "nothing else",
    },
    {
      height: 3,
      rows: [
        "│ a │ b │         │ List   Another    ✕",
        "⏺ Done.           │╭──────────────────╮",
        "                  ││ Nothing yet.     │",
        "                  │╰──────────────────╯",
        ...PROMPT_BOX,
      ],
      what: "a frame of its own, and with tabs",
    },
    {
      height: 2,
      rows: [
        "⏺ Running ls      │                   ✕",
        "──────────────────│Nothing yet.",
        " ❯ 1. Yes         │[ Clear ]",
      ],
      what: "a question of Claude Code up to the last row",
    },
  ])("finds a pane beside the conversation with $what", ({ height, rows }) => {
    expect(findSite(draw(...rows), PANE)).toStrictEqual({
      height,
      left: 19,
      top: 1,
      width: 21,
    });
  });

  it("finds a pane above the prompt box in the frame of Claude Code", () => {
    const screen = draw(
      "╭────────────────────────────────────✕─╮",
      "│ A frame that is part of an answer    │",
      "╰──────────────────────────────────────╯",
      "╭────────────────────────────────────✕─╮",
      "│ ╭─────────╮                          │",
      "│ ╰─────────╯                          │",
      "╰──────────────────────────────────────╯",
      EFFORT,
      ...PROMPT_BOX
    );

    expect(findSite(screen, PANE)).toStrictEqual({
      height: 2,
      left: 2,
      top: 4,
      width: 36,
    });
  });

  it("finds no pane without its close mark at the end of a row", () => {
    const box = draw(
      "╭──────────────────────────────────────╮",
      "│ A box in an answer                   │",
      "╰──────────────────────────────────────╯",
      ...PROMPT_BOX
    );

    const table = draw("│ a │ b │", "│ 1 │ 2 │", ...PROMPT_BOX);
    const results = draw("  │ ✕ a fails", "  │ ✕ b fails", ...PROMPT_BOX);

    expect(findSite(box, PANE)).toBeNull();
    expect(findSite(table, PANE)).toBeNull();
    expect(findSite(results, PANE)).toBeNull();
  });
});

describe(findPicture, () => {
  it("leaves out the empty rows below what a mod has drawn", () => {
    const screen = draw(
      "⏺ Done.           │                   ✕",
      "                  │Nothing yet.",
      "                  │",
      "                  │[ Clear ]",
      "                  │",
      "◐ medium · /effort│",
      ...PROMPT_BOX
    );

    expect(findPicture(screen, PANE)).toStrictEqual({
      height: 3,
      left: 19,
      top: 1,
      width: 21,
    });
  });

  it("has the frame that Claude Code draws around a pane", () => {
    const screen = draw(
      "╭────────────────────────────────────✕─╮",
      "│ Nothing yet.                         │",
      "│                                      │",
      "╰──────────────────────────────────────╯",
      EFFORT,
      ...PROMPT_BOX
    );

    expect(findPicture(screen, PANE)).toStrictEqual({
      height: 4,
      left: 0,
      top: 0,
      width: 40,
    });
  });

  it("has only what is above the prompt box, for a mod that draws there", () => {
    const screen = draw("✻ Baked for 0s", WAITING, EFFORT, ...PROMPT_BOX);

    expect(findPicture(screen, { component: "AbovePrompt" })).toStrictEqual({
      height: 1,
      left: 0,
      top: 1,
      width: 35,
    });
  });

  it("finds nothing in a pane that is still empty, or isn't all there", () => {
    const beside = draw(
      "⏺ Done.           │                   ✕",
      "                  │",
      ...PROMPT_BOX
    );

    const empty = draw(
      "╭────────────────────────────────────✕─╮",
      "│                                      │",
      "╰──────────────────────────────────────╯",
      ...PROMPT_BOX
    );

    const open = draw(
      "╭────────────────────────────────────✕─╮",
      "│ Nothing yet.                         │"
    );

    expect(findPicture(beside, PANE)).toBeNull();
    expect(findPicture(empty, PANE)).toBeNull();
    expect(findPicture(open, PANE)).toBeNull();
  });
});

describe(findFrameGaps, () => {
  const ALL = { height: 4, left: 0, top: 0, width: COLUMNS };

  it("finds the lines that are too wide for their frame", () => {
    const screen = draw(
      "╭──────────────────────────────────────╮",
      "│ A text with as much room as it needs │",
      "│ A text that is wider than the frame is",
      "╰──────────────────────────────────────╯"
    );

    expect(findFrameGaps(screen, ALL)).toStrictEqual([2]);
  });

  it("finds nothing where there is no frame around it", () => {
    const screen = draw(
      WAITING,
      "╭───────────────╮ ╭───────────────╮",
      "│ 1: • Fix it   │ │ 2: ↑ Commit   │",
      "╰───────────────╯ ╰───────────────╯"
    );

    expect(findFrameGaps(screen, ALL)).toStrictEqual([]);
  });
});

describe(findPromptBox, () => {
  const ANSWER = ["⏺ Two lines:", `  ${"─".repeat(38)}`, `  ${"─".repeat(38)}`];
  const NAMED = " a-long-name-that-a-session-can-have-… ─";

  it.each([
    { rows: ["❯ Look around.", "  Then stop."], what: "a draft" },
    { rows: ["!"], what: "the shell mode" },
    { above: NAMED, rows: ["❯"], what: "the name of the session in its line" },
    {
      above: "─── ↑ 27 more ──────────────────────────",
      rows: ["  line 28", "  line 29", "  line 30"],
      what: "only the end of a long draft",
    },
    {
      above: "─── ↑ 16 more  a-long-name-that-a-ses… ─",
      below: "─── ↓ 11 more ──────────────────────────",
      rows: ["  line 17", "  line 18", "  line 19"],
      what: "only the middle of a long draft",
    },
  ])(
    "finds the text of a box with $what",
    ({ above = LINE, below = LINE, rows }) => {
      const screen = draw(
        ...ANSWER,
        above,
        ...rows,
        below,
        "  ⏸ manual mode on"
      );

      expect(findPromptBox(screen)).toStrictEqual({
        height: rows.length,
        left: 2,
        top: 4,
        width: 38,
      });
    }
  );

  it("finds no box while something else has its place", () => {
    const question = [LINE, " Do you want to proceed?", " ❯ 1. Yes"];

    expect(findPromptBox(draw(...question))).toBeNull();
    expect(findPromptBox(draw(...ANSWER, "", ...question))).toBeNull();
    expect(findPromptBox(draw("❯ Look around.", "", ...ANSWER))).toBeNull();
  });
});
