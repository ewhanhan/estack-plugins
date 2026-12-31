import { describe, expect, it } from "vite-plus/test";

import type { Call } from "../plugin/types/index.d.ts";
import { keepFitting, measureExpanded, measureGrid } from "./terminal-grid.ts";

const slow: Call = {
  agent: null,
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

  it("gives a name no room for what is left out of it", () => {
    const short: Call = { ...slow, tool: "mcp__github__list_teams" };

    expect(measureGrid([short], 120, 0).nameColumns).toBe("list_teams".length);
  });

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

describe(measureExpanded, () => {
  const edited: Call = {
    ...slow,
    phase: { kind: "done", ms: 5, note: "+1 −1", problem: "" },
    subject: { kind: "path", text: "src/cart/total.ts" },
    tool: "Edit",
  };

  const measureInList = (textColumns: number) =>
    measureExpanded(edited, measureGrid([slow, edited], textColumns, 0), 0);

  it("leaves no room for a time that the call itself doesn't have", () => {
    expect(measureInList(120)).toMatchObject({
      durationColumns: 0,
      factColumns: 5,
    });
  });

  it("gives up the fact to show the path on one line", () => {
    const { factColumns, nameColumns } = measureInList(28);

    expect(factColumns).toBe(0);
    expect(28 - 2 - nameColumns - 1).toBeGreaterThanOrEqual(
      edited.subject.text.length
    );
  });

  it("compares the bar with those of the other calls", () => {
    expect(measureInList(120).longestMs).toBe(62_000);
  });
});
