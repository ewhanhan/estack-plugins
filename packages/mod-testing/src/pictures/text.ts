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

/**
 * Reads the text of a part line by line, as the app breaks it. A word that is itself broken
 * is in the line where it begins.
 */
export const readLines = async (part: Locator) =>
  await part.evaluate(listLines);
