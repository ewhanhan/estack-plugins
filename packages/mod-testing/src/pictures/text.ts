import type { Locator } from "@playwright/test";

const listLines = (element: Element) => {
  const lines = new Map<number, string>();
  const range = document.createRange();
  const texts = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);

  while (texts.nextNode() !== null) {
    const { currentNode: node } = texts;

    for (const { 0: word, index } of (node.textContent ?? "").matchAll(
      /\S+\s*/gu
    )) {
      range.setStart(node, index);
      range.setEnd(node, index + 1);
      const { top } = range.getBoundingClientRect();
      lines.set(top, `${lines.get(top) ?? ""}${word}`);
    }
  }

  return [...lines.values()].map((line) => line.trim());
};

const findText = (element: Element) => {
  const range = document.createRange();
  range.selectNodeContents(element);
  const { height, width, x, y } = range.getBoundingClientRect();

  return { height, width, x, y };
};

/**
 * Reads the text of a part line by line, as the app breaks it. A word that is itself broken
 * is in the line where it begins.
 */
export const readLines = async (part: Locator) =>
  await part.evaluate(listLines);

/**
 * Measures where the text of a part stands in the page. That is what you see in a screenshot,
 * while `boundingBox` of Playwright also has the invisible room around a button.
 */
export const measureText = async (part: Locator) =>
  await part.evaluate(findText);
