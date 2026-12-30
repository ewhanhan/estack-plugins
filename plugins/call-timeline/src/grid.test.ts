import { describe, expect, it } from "vite-plus/test";

import type { Call } from "../plugin/types/index.d.ts";
import { keepFitting, measureGrid } from "./grid.ts";

const slow: Call = {
  agentId: null,
  id: "slow",
  phase: { kind: "done", ms: 62_000, note: "3 results", problem: "" },
  subject: { kind: "text", text: "open issues" },
  tool: "mcp__github__search_issues_and_pulls",
};

describe(keepFitting, () => {
  it("keeps the columns that fit with the space before each", () => {
    expect(keepFitting([4, 5], 13)).toStrictEqual([4, 5]);
    expect(keepFitting([4, 5], 12)).toStrictEqual([4, 0]);
  });

  it("drops what comes after a column that doesn't fit", () => {
    expect(keepFitting([4, 9, 1], 8)).toStrictEqual([4, 0, 0]);
  });

  it("takes no room for a column that is empty", () => {
    expect(keepFitting([0, 5], 7)).toStrictEqual([0, 5]);
  });
});

describe(measureGrid, () => {
  it.each([16, 24, 32, 40, 48, 64, 120])(
    "fits a line of %d columns, and leaves room for what a call is about",
    (textColumns) => {
      const grid = measureGrid([slow], textColumns, 0);

      const extras = [
        grid.barColumns,
        grid.factColumns,
        grid.durationColumns,
      ].filter((width) => width > 0);

      const taken =
        2 +
        grid.nameColumns +
        1 +
        extras.reduce((sum, width) => sum + 2 + width, 0);

      expect(textColumns - taken).toBeGreaterThanOrEqual(
        Math.min(14, Math.floor(textColumns / 2))
      );
    }
  );

  it("gives no room to columns that every call leaves empty", () => {
    const quick: Call = {
      ...slow,
      phase: { kind: "done", ms: 5, note: "", problem: "" },
    };

    expect(measureGrid([quick], 120, 0)).toMatchObject({
      barColumns: 0,
      durationColumns: 0,
      factColumns: 0,
    });
  });
});
