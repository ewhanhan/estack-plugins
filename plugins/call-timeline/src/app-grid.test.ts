import { describe, expect, it } from "vite-plus/test";

import type { Call } from "../plugin/types/index.d.ts";
import { measureAppGrid } from "./app-grid.ts";

const slow: Call = {
  agent: null,
  id: "slow",
  phase: { kind: "done", ms: 62_000, note: "3 results", problem: "" },
  subject: { kind: "text", text: "open issues" },
  tool: "mcp__github__search_issues_and_pulls",
};

const quick: Call = {
  ...slow,
  id: "quick",
  phase: { kind: "done", ms: 5, note: "", problem: "" },
  tool: "Edit",
};

describe(measureAppGrid, () => {
  it("puts what a call is about below its name only in a narrow pane", () => {
    expect(measureAppGrid([slow], 49, 0)).toMatchObject({
      hasSubjectBelow: true,
    });

    expect(measureAppGrid([slow], 50, 0)).toMatchObject({
      hasSubjectBelow: false,
    });
  });

  it("lines up the bars, facts and durations only in a wide pane", () => {
    expect(measureAppGrid([slow, quick], 79, 0)).toMatchObject({
      durationColumns: 0,
      factColumns: 0,
      hasBars: false,
    });

    expect(measureAppGrid([slow, quick], 80, 0)).toMatchObject({
      durationColumns: "1m 02s".length,
      factColumns: "3 results".length,
      hasBars: true,
    });
  });

  it("gives no room to columns that every call leaves empty", () => {
    expect(measureAppGrid([quick], 120, 0)).toMatchObject({
      durationColumns: 0,
      factColumns: 0,
      hasBars: false,
    });
  });

  it("gives the names the room they need, up to 16 columns", () => {
    const short: Call = { ...slow, tool: "mcp__github__list_teams" };

    expect(measureAppGrid([quick], 60, 0).nameColumns).toBe("Edit".length);
    expect(measureAppGrid([quick, short], 200, 0).nameColumns).toBe(
      "list_teams".length
    );
    expect(measureAppGrid([slow, quick], 200, 0).nameColumns).toBe(16);
  });

  it("measures a pane without calls", () => {
    expect(measureAppGrid([], 120, 0)).toMatchObject({
      hasBars: false,
      nameColumns: 0,
    });
  });
});
