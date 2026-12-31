import { expect, test } from "@playwright/test";

import { openInVsCode } from "../helpers/apps/vscode.ts";
import { PICTURES } from "../helpers/pictures/pictures.ts";

const SUBJECT = "a failure, cards, dark";
const LEAST_PIXELS = 6;

const MEASURED = PICTURES.filter(
  ({ drawing, subject }) => subject === SUBJECT && drawing.view.app === "vscode"
);

test("there is a card to measure", () => {
  expect(
    MEASURED,
    `plugin/test/cases.ts no longer has "${SUBJECT}". Give test/visual/edge.test.ts another case with an expanded call.`
  ).not.toHaveLength(0);
});

const measureRoom = (pane: Element) => {
  const card = [...pane.querySelectorAll("div")].find((box) => {
    const { borderLeftStyle, borderTopLeftRadius } = getComputedStyle(box);

    const hasEdge =
      borderLeftStyle === "solid" && borderTopLeftRadius !== "0px";

    return hasEdge && box.querySelector("button") !== null;
  });

  if (card === undefined) {
    return null;
  }

  const texts = document.createTreeWalker(card, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  const rects: DOMRect[] = [];

  while (texts.nextNode() !== null) {
    range.selectNodeContents(texts.currentNode);
    rects.push(...range.getClientRects());
  }

  const drawn = rects.filter(({ width }) => width > 1);
  const edge = card.getBoundingClientRect();

  return {
    bottom: edge.bottom - Math.max(...drawn.map(({ bottom }) => bottom)),
    left: Math.min(...drawn.map(({ left }) => left)) - edge.left,
    right: edge.right - Math.max(...drawn.map(({ right }) => right)),
    top: Math.min(...drawn.map(({ top }) => top)) - edge.top,
  };
};

for (const { drawing, width } of MEASURED) {
  test(`VS Code leaves room between a call and its edge, in a window of ${width} pixels`, async ({
    browser,
  }) => {
    const { page, pane } = await openInVsCode(browser, drawing, "dark");
    const room = await pane.evaluate(measureRoom);
    await page.close();

    expect(room).not.toBeNull();
    expect(Math.min(...Object.values(room ?? {}))).toBeGreaterThanOrEqual(
      LEAST_PIXELS
    );
  });
}
