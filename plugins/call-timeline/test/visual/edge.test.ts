import { expect } from "@playwright/test";

import { test } from "../fixtures/picture.fixture.ts";
import { readDrawings } from "../helpers/pictures/drawings.ts";
import { MOD } from "../mod.ts";

const CASE = "a failure, cards";
const LEAST_PIXELS = 6;

const drawings = await readDrawings(MOD);

const MEASURED = drawings.filter(
  ({ name, view }) => name.join(", ") === CASE && view.app === "vscode"
);

test("there is a card to measure", () => {
  expect(
    MEASURED,
    `plugin/test/cases.ts no longer has "${CASE}". Give test/visual/edge.test.ts another case with an expanded call.`
  ).not.toHaveLength(0);
});

const measureRoom = (site: Element) => {
  const card = [...site.querySelectorAll("div")].find((box) => {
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

for (const drawing of MEASURED) {
  const { width } = drawing.view.window;

  test(`VS Code leaves room between a call and its edge, in a window of ${width} pixels`, async ({
    showDrawing,
  }) => {
    const { site } = await showDrawing(drawing, "dark");
    const room = await site.evaluate(measureRoom);

    expect(room).not.toBeNull();
    expect(Math.min(...Object.values(room ?? {}))).toBeGreaterThanOrEqual(
      LEAST_PIXELS
    );
  });
}
