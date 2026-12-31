import { expect, test } from "@playwright/test";

import { openInDesktop } from "../helpers/apps/desktop.ts";
import { PICTURES } from "../helpers/pictures/pictures.ts";

const SUBJECT = "a failure, cards, dark";
const CODE_SIZES = [11, 13, 20];
const LINE_HEIGHT = 1.45;

const setCodeSize = ({ pixels, line }: { line: number; pixels: number }) => {
  const { dataset, style } = document.documentElement;
  dataset["codeFontSize"] = String(pixels);
  style.setProperty("--epitaxy-code-font-size", `${pixels}px`);
  style.setProperty("--epitaxy-code-leading", `${line}px`);
};

const FILLED = { missing: 0, scrolling: 0 };

const MEASURED = PICTURES.filter(
  ({ drawing, subject }) =>
    subject === SUBJECT && drawing.view.app === "desktop"
);

test("there is a card to measure", () => {
  expect(
    MEASURED,
    `plugin/test/cases.ts no longer has "${SUBJECT}". Give test/visual/width.test.ts another case with a command and its output.`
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

for (const { drawing, width } of MEASURED) {
  for (const pixels of CODE_SIZES) {
    test(`the input and the output fill a card ${width} pixels wide, with code of ${pixels} pixels`, async ({
      browser,
    }) => {
      const { page, pane } = await openInDesktop(browser, drawing, "dark");

      await page.evaluate(setCodeSize, {
        line: Math.round(pixels * LINE_HEIGHT),
        pixels,
      });

      const blocks = pane.getByRole("group", { name: / code$/u });

      await expect(blocks).toHaveCount(2);

      const command = await blocks.first().evaluate(measureBlock);
      const output = await blocks.last().evaluate(measureBlock);
      await page.close();

      expect(command).toEqual(FILLED);
      expect(output).toEqual(FILLED);
    });
  }
}
