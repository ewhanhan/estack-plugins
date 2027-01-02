import { describe, expect, test } from "claude-code/testing";

import {
  countBytes,
  createChain,
  createWorld,
  drawBlock,
  finishPictures,
  FLOWCHART,
  listPictures,
  readWidth,
  SLOW,
  waitForPictures,
} from "./world.ts";

const MOST_BYTES = 2 * 1024 * 1024;
const COLUMN = 8;

const LARGE = [
  createChain("TD", 7),
  "  N0 --> A[A longer name] & B[Another longer name] & C[The last of them]",
  "  N0 --> D[And one more here] & E[One more after that]",
].join("\n");

describe("a picture", () => {
  test(
    "has the text of its diagram for a screen reader",
    SLOW,
    async ($, on) => {
      const { clock } = createWorld(on);
      const ui = await drawBlock($, FLOWCHART);

      expect(await waitForPictures(clock, ui)).toMatchObject([
        { alt: expect.stringContaining("│ Start ├─────►◇ Ready? ◇") },
      ]);
    }
  );

  test(
    "is there at once when the diagram is drawn again",
    SLOW,
    async ($, on) => {
      const { clock } = createWorld(on);
      const first = await waitForPictures(clock, await drawBlock($, FLOWCHART));
      const again = await drawBlock($, FLOWCHART, { requestId: "again" });

      expect(first).toHaveLength(1);
      expect(await listPictures(again)).toEqual(first);
    }
  );

  test("comes to each place that waits for it", SLOW, async ($, on) => {
    const { clock } = createWorld(on);
    const first = await drawBlock($, FLOWCHART, { requestId: "first" });
    const second = await drawBlock($, FLOWCHART, { requestId: "second" });

    expect(await waitForPictures(clock, first)).toHaveLength(1);
    expect(await waitForPictures(clock, second)).toHaveLength(1);
  });

  test("of a tall diagram ends above the prompt", SLOW, async ($, on) => {
    const { clock } = createWorld(on);
    const ui = await drawBlock($, createChain("TD", 4), { rows: 30 });

    expect(await waitForPictures(clock, ui)).toMatchObject([{ rows: 20 }]);
  });

  test(
    "of a wide diagram ends at the edge of the card",
    SLOW,
    async ($, on) => {
      const { clock } = createWorld(on);
      const ui = await drawBlock($, createChain("LR", 4), { columns: 100 });

      expect(await waitForPictures(clock, ui)).toMatchObject([{ columns: 91 }]);
    }
  );

  test("stays while the window gets wider", SLOW, async ($, on) => {
    const { clock } = createWorld(on);
    const first = await drawBlock($, FLOWCHART, { columns: 100 });
    const pictures = await waitForPictures(clock, first);
    await first.unmount();
    const wider = await drawBlock($, FLOWCHART, { columns: 120 });

    expect(pictures).toHaveLength(1);
    expect(await listPictures(wider)).toEqual(pictures);
  });

  test("goes when the window gets too narrow for it", SLOW, async ($, on) => {
    const { clock } = createWorld(on);
    const source = createChain("LR", 4);
    const first = await drawBlock($, source, { columns: 120 });
    const pictures = await waitForPictures(clock, first);
    await first.unmount();
    const narrower = await drawBlock($, source, { columns: 90 });

    expect(pictures).toHaveLength(1);
    expect(await listPictures(narrower)).toEqual([]);
    expect(await waitForPictures(clock, narrower)).toHaveLength(1);
  });

  test(
    "is drawn only for the last of several window sizes",
    SLOW,
    async ($, on) => {
      const { clock } = createWorld(on);
      await waitForPictures(clock, await drawBlock($, "flowchart LR\n  First"));

      for (const columns of [110, 111, 112]) {
        // oxlint-disable-next-line no-await-in-loop -- A window has one size after another.
        const ui = await drawBlock($, FLOWCHART, {
          columns,
          requestId: "resized",
        });

        // oxlint-disable-next-line no-await-in-loop -- A window has one size after another.
        await ui.unmount();
      }

      await finishPictures($, clock);

      const sizes = await Promise.all(
        [110, 111, 112].map(async (columns) => {
          const requestId = `new ${columns}`;
          const ui = await drawBlock($, FLOWCHART, { columns, requestId });

          return await listPictures(ui);
        })
      );

      expect(sizes.map(({ length }) => length)).toEqual([0, 0, 1]);
    }
  );

  test("that would be too small to read stays text", SLOW, async ($, on) => {
    const { clock } = createWorld(on);
    const ui = await drawBlock($, createChain("TD", 20), { rows: 20 });
    await finishPictures($, clock);

    expect(await listPictures(ui)).toEqual([]);
    expect(await ui.find({ text: /Step 20/u, type: "Text" })).toBeDefined();
  });

  test(
    "of a large diagram is sharp, and small enough for Claude Code",
    SLOW,
    async ($, on) => {
      const { clock } = createWorld(on);
      const ui = await drawBlock($, LARGE, { columns: 200, rows: 90 });
      const [picture] = await waitForPictures(clock, ui);

      if (picture === undefined) {
        throw new Error("There is no picture.");
      }

      const sharpness = readWidth(picture) / (picture.columns * COLUMN);

      expect(sharpness).toBeGreaterThanOrEqual(1.25);
      expect(countBytes(picture)).toBeLessThanOrEqual(MOST_BYTES);
    }
  );
});
