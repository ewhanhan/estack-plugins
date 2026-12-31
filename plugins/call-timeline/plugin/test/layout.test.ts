import { describe, expect, test } from "claude-code/testing";

import {
  EDIT,
  EDITED,
  SECOND,
  TEST,
  TESTED,
  TEST_FAILED,
  createWorld,
  mountPane,
  runTimeline,
  startCall,
} from "./world.ts";

const FRAME = "subtle";

describe("the layout", () => {
  test("is a card for each call, colored when it needs attention", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    await startCall($, world, "test", TEST, { sends: TEST_FAILED });
    const { listEdges } = await mountPane($);
    const [_frame, ...cards] = await listEdges();

    expect(cards).toEqual(["subtle", "error"]);
  });

  test(
    "is a row for each call when the setting says so, and a card for the expanded one",
    { options: { layout: "rows" } },
    async ($, on) => {
      const world = createWorld(on);
      await startCall($, world, "edit", EDIT, { sends: EDITED });
      const { listEdges, pressCall, readRow } = await mountPane($);

      expect(await listEdges()).toHaveLength(1);
      expect(await readRow("edit")).toBe("✓ Edit src/cart/total.ts +1 −1");

      await pressCall("edit");

      expect(await listEdges()).toHaveLength(2);
    }
  );

  test("is changed in /config when the person asks /timeline for another", async ($, on) => {
    const world = createWorld(on);

    expect(await runTimeline($, "rows")).toEqual({});
    expect(world.changedSettings).toEqual([
      { key: "call-timeline.layout", value: "rows" },
    ]);
    expect(world.openings).toEqual([{ hasFocus: true }]);
  });

  test("says why when it can't be changed", async ($, on) => {
    const world = createWorld(on);
    world.isSettingLocked = true;
    const { text } = await runTimeline($, "rows");

    expect(text).toBe(
      "The layout can't be changed: Your organization manages it."
    );
  });

  test("stays as it is when there is none with that name", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    const { listEdges } = await mountPane($);
    const { text } = await runTimeline($, "nonsense");

    expect(text).toMatch(
      /^The timeline has no layout "nonsense"\. It has: .*\bcards\b/u
    );
    expect(world.openings).toEqual([]);
    expect(await listEdges()).toHaveLength(2);
  });
});

describe("a small pane", () => {
  test("drops the bar, then the fact, then the duration", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    await startCall($, world, "test", TEST, { runSeconds: 5, sends: TESTED });
    await world.clock.advance(5 * SECOND);
    const { readRow, resize } = await mountPane($, { columns: 71 });

    expect(await readRow("edit")).toBe("✓ Edit src/cart/total.ts +1 −1");
    expect(await readRow("test")).toBe("✓ Bash npm test ━━━━━━ 5.0s");

    await resize({ columns: 46 });

    expect(await readRow("edit")).toBe("✓ Edit src/cart/total.ts +1 −1");
    expect(await readRow("test")).toBe("✓ Bash npm test 5.0s");

    await resize({ columns: 39 });

    expect(await readRow("edit")).toBe("✓ Edit src/cart/total.ts");
    expect(await readRow("test")).toBe("✓ Bash npm test 5.0s");

    await resize({ columns: 32 });

    expect(await readRow("test")).toBe("✓ Bash npm test");
  });

  test("lists rows where there is no room for two cards", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    const { listEdges, resize } = await mountPane($, { rows: 13 });

    expect(await listEdges()).toEqual([FRAME, "subtle"]);

    await resize({ rows: 12 });

    expect(await listEdges()).toEqual([FRAME]);
  });

  test("counts the lines with tasks as part of the cards", async ($, on) => {
    const world = createWorld(on);
    await startCall(
      $,
      world,
      "edit",
      { ...EDIT, agentId: "a" },
      { sends: EDITED }
    );
    const { listEdges, resize } = await mountPane($, { rows: 15 });

    expect(await listEdges()).toEqual([FRAME, "subtle"]);

    await resize({ rows: 14 });

    expect(await listEdges()).toEqual([FRAME]);
  });

  test("has no frame where Claude Code draws one", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "test", TEST, { sends: TEST_FAILED });
    const inline = await mountPane($, { placement: "inline" });
    const desktop = await mountPane($, { surface: "desktop" });

    expect(await inline.listEdges()).toEqual(["error"]);
    expect(await desktop.listEdges()).toEqual(["error"]);
  });

  test("shows the whole path of an expanded call", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    const { findPath, pressCall } = await mountPane($, { columns: 32 });

    expect(await findPath("src/cart/total.ts")).toMatchObject({
      wrap: "truncate-start",
    });

    await pressCall("edit");

    expect(await findPath("src/cart/total.ts")).toMatchObject({ wrap: "wrap" });
  });
});
