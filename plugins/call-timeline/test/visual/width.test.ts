import { expect } from "@playwright/test";

import { test } from "../fixtures/picture.fixture.ts";
import { readDrawings } from "../helpers/pictures/drawings.ts";
import { MOD } from "../mod.ts";

const CASE = "a failure, cards";
const CODE_SIZES = [11, 13, 20];
const LINE_HEIGHT = 1.45;

const setCodeSize = ({ pixels, line }: { line: number; pixels: number }) => {
  const { dataset, style } = document.documentElement;
  dataset["codeFontSize"] = String(pixels);
  style.setProperty("--epitaxy-code-font-size", `${pixels}px`);
  style.setProperty("--epitaxy-code-leading", `${line}px`);
};

const FILLED = { missing: 0, scrolling: 0 };

const drawings = await readDrawings(MOD);

const MEASURED = drawings.filter(
  ({ name, view }) => name.join(", ") === CASE && view.app === "desktop"
);

test("there is a card to measure", () => {
  expect(
    MEASURED,
    `plugin/test/cases.ts no longer has "${CASE}". Give test/visual/width.test.ts another case with a command and its output.`
  ).not.toHaveLength(0);
});

const measureBlock = (block: Element) => {
  // oxlint-disable-next-line unicorn/consistent-function-scoping -- The page gets only this function.
  const countScrolling = (element: Element): number => {
    const { overflowX } = getComputedStyle(element);
    const canScroll = overflowX === "auto" || overflowX === "scroll";
    const isWider = element.scrollWidth > element.clientWidth;

    return [...(element.shadowRoot ?? element).children]
      .map(countScrolling)
      .reduce((sum, count) => sum + count, canScroll && isWider ? 1 : 0);
  };

  const { width = 0 } = block.parentElement?.getBoundingClientRect() ?? {};

  return {
    missing: Math.round(width - block.getBoundingClientRect().width),
    scrolling: countScrolling(block),
  };
};

for (const drawing of MEASURED) {
  const { width } = drawing.view.window;

  for (const pixels of CODE_SIZES) {
    test(`the input and the output fill a card ${width} pixels wide, with code of ${pixels} pixels`, async ({
      showDrawing,
    }) => {
      const { page, site } = await showDrawing(drawing, "dark");

      await page.evaluate(setCodeSize, {
        line: Math.round(pixels * LINE_HEIGHT),
        pixels,
      });

      const blocks = site.getByRole("group", { name: / code$/u });

      await expect(blocks).toHaveCount(2);

      const command = await blocks.first().evaluate(measureBlock);
      const output = await blocks.last().evaluate(measureBlock);

      expect(command).toEqual(FILLED);
      expect(output).toEqual(FILLED);
    });
  }
}
