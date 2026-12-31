import { describe, expect, test } from "claude-code/testing";

import {
  EDIT,
  EDITED,
  LONG_RUN,
  TEST,
  TESTED,
  TEST_FAILED,
  clearConversation,
  createWorld,
  drawPrompt,
  finishCalls,
  mountPane,
  runTimeline,
  startCall,
} from "./world.ts";

describe("the pane", () => {
  test("counts the calls that may need the person before the others", async ($, on) => {
    const world = createWorld(on);
    const waits = { sends: TESTED, waitSeconds: LONG_RUN };
    const runs = { runSeconds: LONG_RUN, sends: TESTED };
    const refusal = { refusal: "Not on this branch.", sends: TESTED };
    await startCall($, world, "failed", TEST, { sends: TEST_FAILED });
    await startCall($, world, "denied", TEST, refusal);
    await startCall($, world, "runs", TEST, runs);
    await startCall($, world, "waits", TEST, waits);
    const terminal = await mountPane($);
    const desktop = await mountPane($, { surface: "desktop" });

    const counts =
      "0.0s\u00A0· 1\u00A0waiting\u00A0· 1\u00A0running\u00A0· 1\u00A0failed\u00A0· 1\u00A0denied";

    expect(await terminal.findPath(counts)).toMatchObject({
      wrap: "truncate-end",
    });
    expect(await desktop.findPath(counts)).toMatchObject({ wrap: "wrap" });

    await finishCalls(world);
  });

  for (const surface of ["terminal", "desktop", "vscode"] as const) {
    test(`keeps the filter whole beside long totals in ${surface}`, async ($, on) => {
      createWorld(on);
      const { listBoxes } = await mountPane($, { surface });
      const boxes = await listBoxes();

      const header = boxes.findIndex(
        ({ alignItems }) => alignItems === "center"
      );

      expect(boxes[header + 1]).toEqual({ flexShrink: 0 });
    });
  }

  test("lists only the calls that the filter lets through", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    await startCall($, world, "test", TEST, { sends: TEST_FAILED });
    const { choose, readRow } = await mountPane($);
    await choose("failed");

    expect(await readRow("edit")).toBeNull();
    expect(await readRow("test")).not.toBeNull();
  });

  test("opens by itself where it fits beside the conversation", async ($, on) => {
    const world = createWorld(on);
    await drawPrompt($, true);
    await startCall($, world, "one", EDIT, { sends: EDITED });
    await startCall($, world, "two", EDIT, { sends: EDITED });

    expect(world.openings).toEqual([{ hasFocus: false }]);
  });

  test("doesn't open by itself where it would cover the conversation", async ($, on) => {
    const world = createWorld(on);
    await drawPrompt($, false);
    await startCall($, world, "edit", EDIT, { sends: EDITED });

    expect(world.openings).toEqual([]);
  });

  test("stays closed after the person closed it, until /timeline", async ($, on) => {
    const world = createWorld(on);
    world.isDismissed = true;
    await drawPrompt($, true);
    await startCall($, world, "one", EDIT, { sends: EDITED });
    await clearConversation($);
    await startCall($, world, "two", EDIT, { sends: EDITED });

    expect(world.openings).toEqual([]);

    await runTimeline($);

    expect(world.openings).toEqual([{ hasFocus: true }]);
    expect(world.isDismissed).toBe(false);
  });

  test("says so when it can't be shown", async ($, on) => {
    const world = createWorld(on);
    world.isPlaced = false;
    const { text } = await runTimeline($);

    expect(text).toBe("The timeline can't be shown: no-surface");
  });

  test(
    "opens only on /timeline when the setting is off",
    { options: { autoOpen: false } },
    async ($, on) => {
      const world = createWorld(on);
      await drawPrompt($, true);
      await startCall($, world, "edit", EDIT, { sends: EDITED });

      expect(world.openings).toEqual([]);
    }
  );
});
