import { describe, expect, test } from "claude-code/testing";

import {
  createChain,
  createWorld,
  drawBlock,
  FLOWCHART,
  isLeftAlone,
  readLook,
  setTheme,
  SLOW,
  waitForPictures,
  watchForPictures,
} from "./world.ts";

const DRAWN = [
  "┌───────┐      ┌───◇────┐",
  "│ Start ├─────►◇ Ready? ◇",
  "└───────┘      └───◇────┘",
].join("\n");

describe("a terminal without pictures", () => {
  test("has the text of a diagram in a card", SLOW, async ($, on) => {
    const { clock } = createWorld(on, { hasPictures: () => false });
    const ui = await drawBlock($, FLOWCHART);

    expect(await watchForPictures(clock, ui)).toEqual([]);
    expect(await ui.find({ text: " mermaid ", type: "Text" })).toBeDefined();
    expect(await ui.find({ text: DRAWN, type: "Text" })).toBeDefined();
    expect(await ui.find({ type: "Image" })).toBeUndefined();
  });

  test("has the source when the text is too wide", SLOW, async ($, on) => {
    const { clock } = createWorld(on, { hasPictures: () => false });
    const ui = await drawBlock($, createChain("LR", 12), { columns: 120 });

    expect(await watchForPictures(clock, ui)).toEqual([]);
    expect(await ui.drawn()).toMatchObject({ type: "engine" });
  });
});

describe("a diagram as text", () => {
  test("has the colors of the theme", SLOW, async ($, on) => {
    createWorld(on, { hasPictures: () => false });
    const ui = await drawBlock($, FLOWCHART);

    expect(await readLook(ui, "┌───────┐")).toEqual({ color: "suggestion" });
    expect(await readLook(ui, "├─────►")).toEqual({ dimColor: true });
    expect(await readLook(ui, "Start")).toEqual({});
  });

  test("has a color for each line of a chart", SLOW, async ($, on) => {
    createWorld(on, { hasPictures: () => false });

    const ui = await drawBlock(
      $,
      "xychart\n  x-axis [Mon, Tue]\n  line [10, 90]\n  line [90, 10]"
    );

    const { color: first } = await readLook(ui, "●");
    const { color: second } = await readLook(ui, "◆");

    expect(first).toBeDefined();
    expect(second).toBeDefined();
    expect(first).not.toBe(second);
  });

  test("has letters that can be read on its own fill", SLOW, async ($, on) => {
    createWorld(on, { hasPictures: () => false });
    const ui = await drawBlock($, `${FLOWCHART}\n  style A fill:pink`);

    expect(await readLook(ui, "Start")).toEqual({
      backgroundColor: "#ffc0cb",
      color: "#000000",
    });
  });

  test("has its own lines only where they can be seen", SLOW, async ($, on) => {
    createWorld(on, { hasPictures: () => false, theme: "dark" });
    const ui = await drawBlock($, `${FLOWCHART}\n  style A stroke:#333`);

    expect(await readLook(ui, "┌───────┐")).toEqual({ color: "suggestion" });

    await setTheme($, "dark", "light");

    expect(await readLook(ui, "┌───────┐")).toEqual({ color: "#333333" });
  });
});

for (const [name, source] of [
  ["a diagram", FLOWCHART],
  ["a source that is too wide as text", createChain("LR", 12)],
] as const) {
  test(
    `the test for pictures is over nothing of ${name}`,
    SLOW,
    async ($, on) => {
      createWorld(on, { hasPictures: () => false });
      const ui = await drawBlock($, source);

      expect(await ui.findAll({ type: "Image" })).toHaveLength(1);
      expect(JSON.stringify(await ui.drawn())).not.toContain("absolute");
    }
  );
}

test(
  "a diagram that isn't on the screen doesn't turn off the pictures of the next one",
  SLOW,
  async ($, on) => {
    const { clock } = createWorld(on, {
      hasPictures: (requestId) => requestId === "shown",
    });

    const hidden = await drawBlock($, FLOWCHART, { requestId: "hidden" });

    expect(await watchForPictures(clock, hidden)).toEqual([]);

    const shown = await drawBlock($, FLOWCHART, { requestId: "shown" });

    expect(await waitForPictures(clock, shown)).toHaveLength(1);
  }
);

test(
  "a diagram that is on the screen only after a few tries gets its picture",
  SLOW,
  async ($, on) => {
    let tries = 0;

    const { clock } = createWorld(on, {
      hasPictures: () => {
        tries += 1;

        return tries > 3;
      },
    });

    const ui = await drawBlock($, FLOWCHART);

    expect(await waitForPictures(clock, ui)).toHaveLength(1);
  }
);

test(
  "with pictures off, a diagram stays text where the terminal has pictures",
  { ...SLOW, options: { showPictures: false } },
  async ($, on) => {
    const { clock } = createWorld(on);
    const ui = await drawBlock($, FLOWCHART);

    expect(await watchForPictures(clock, ui)).toEqual([]);
    expect(await ui.find({ text: DRAWN, type: "Text" })).toBeDefined();
  }
);

test(
  "a diagram stays text when the font can't be read",
  SLOW,
  async ($, on) => {
    const { clock } = createWorld(on, { hasFont: false });
    const ui = await drawBlock($, FLOWCHART);

    expect(await watchForPictures(clock, ui)).toEqual([]);
    expect(await ui.find({ text: DRAWN, type: "Text" })).toBeDefined();
    expect(await isLeftAlone(ui)).toBe(false);
  }
);
