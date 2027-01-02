import type { On } from "claude-code";
import { describe, expect, test } from "claude-code/testing";
import type { Engine } from "claude-code/testing";

import {
  createWorld,
  drawBlock,
  FLOWCHART,
  readPixels,
  setTheme,
  SLOW,
  startSession,
  waitForPictures,
} from "./world.ts";

const ONLY_LETTERS = "info";
const WHITE = [255, 255, 255, 255];
const CLEAR = [0, 0, 0, 0];

const readColors = async ($: Engine, on: On, theme: string, source: string) => {
  const { clock } = createWorld(on, { theme });
  await startSession($);
  const [picture] = await waitForPictures(clock, await drawBlock($, source));

  if (picture === undefined) {
    throw new Error("There is no picture.");
  }

  return readPixels(picture);
};

const getInk = (colors: readonly (readonly number[])[]) =>
  colors.flatMap(([red = 0, green = 0, blue = 0, alpha]) =>
    alpha === 255 ? [red, green, blue] : []
  );

describe("a picture", () => {
  test(
    "has light letters on nothing with a dark theme",
    SLOW,
    async ($, on) => {
      const colors = await readColors($, on, "dark-daltonized", ONLY_LETTERS);

      expect(colors[0]).toEqual(CLEAR);
      expect(Math.min(...getInk(colors))).toBeGreaterThan(128);
    }
  );

  test(
    "has dark letters on nothing with a light theme",
    SLOW,
    async ($, on) => {
      const colors = await readColors($, on, "light", ONLY_LETTERS);

      expect(colors[0]).toEqual(CLEAR);
      expect(Math.max(...getInk(colors))).toBeLessThan(128);
    }
  );

  for (const [name, theme, source] of [
    ["when the theme follows the system", "auto", FLOWCHART],
    ["with a theme of one's own", "custom:sea", FLOWCHART],
    [
      "when the diagram has a light theme",
      "dark",
      `---\nconfig:\n  theme: forest\n---\n${FLOWCHART}`,
    ],
  ] as const) {
    test(`is on white ${name}`, SLOW, async ($, on) => {
      const [corner] = await readColors($, on, theme, source);

      expect(corner).toEqual(WHITE);
    });
  }

  test(
    "is on the background that the diagram names, which its letters fit",
    SLOW,
    async ($, on) => {
      const [corner] = await readColors(
        $,
        on,
        "light",
        `---\nconfig:\n  theme: base\n  themeVariables:\n    background: "#112233"\n---\n${FLOWCHART}`
      );

      expect(corner).toEqual([0x11, 0x22, 0x33, 255]);
    }
  );

  test("keeps the color of what is half transparent", SLOW, async ($, on) => {
    const source = `${FLOWCHART}\n  style A fill:#ff8000,fill-opacity:0.5`;

    expect(await readColors($, on, "dark", source)).toContainEqual([
      255, 128, 0, 128,
    ]);
  });

  test("changes when the theme does", SLOW, async ($, on) => {
    const { clock } = createWorld(on, { theme: "auto" });
    await startSession($);
    const ui = await drawBlock($, FLOWCHART);
    const before = await waitForPictures(clock, ui);

    await setTheme($, "auto", "dark");

    const after = await waitForPictures(clock, ui);

    const corners = [...before, ...after].map(
      (picture) => readPixels(picture)[0]
    );

    expect(corners).toEqual([WHITE, CLEAR]);
  });
});
