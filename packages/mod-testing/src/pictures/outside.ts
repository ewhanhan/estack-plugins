type Outside = { readonly over: number; readonly words: string };

/**
 * Lists what sticks out of the room of a mod at the right, and the words that a box in it
 * cuts off without a sign. It runs in the page, so it can't use anything from outside
 * itself. What ends in "…", or what the person can scroll to, isn't lost. A flex box never
 * draws the "…", even when its style asks for one. Spaces can stick out, because nobody
 * misses them, and a mod can fill a block of code with them. So of an element in a line of
 * text, only the words count. What an app hides to measure with it doesn't count either. The
 * desktop app hides its elements in a shadow root, with slots in it for the code.
 */
export const findOutside = (site: Element) => {
  const siteEnd = site.getBoundingClientRect().right;

  // oxlint-disable-next-line unicorn/consistent-function-scoping -- The page gets only this function.
  const findWord = (text: Text, end: number) => {
    const range = document.createRange();

    for (const { 0: word, index } of text.data.matchAll(/\S+/gu)) {
      range.setStart(text, index);
      range.setEnd(text, index + word.length);
      const over = range.getBoundingClientRect().right - end;

      if (over > 1) {
        return [{ over, words: text.data.slice(index) }];
      }
    }

    return [];
  };

  // oxlint-disable-next-line unicorn/consistent-function-scoping -- See above.
  const readChildren = (element: Element) =>
    element instanceof HTMLSlotElement
      ? element.assignedNodes()
      : (element.shadowRoot ?? element).childNodes;

  const search = (parent: Element, end: number): Outside[] =>
    [...readChildren(parent)].flatMap((node) => {
      if (node instanceof Text) {
        return findWord(node, end);
      }

      if (!(node instanceof Element)) {
        return [];
      }

      if (node instanceof HTMLSlotElement) {
        return search(node, end);
      }

      const { right, width } = node.getBoundingClientRect();

      const { display, overflowX, textOverflow, visibility } =
        getComputedStyle(node);

      const isHidden = width <= 1 || visibility === "hidden";

      const isText = display === "inline" && node.textContent !== "";

      if (!isHidden && !isText && right > siteEnd + 1) {
        return [{ over: right - siteEnd, words: node.textContent }];
      }

      const isCut = overflowX === "hidden" || overflowX === "clip";
      const hasSign = textOverflow === "ellipsis" && !display.includes("flex");

      if (isHidden || (overflowX !== "visible" && (!isCut || hasSign))) {
        return [];
      }

      return search(node, isCut ? Math.min(end, right) : end);
    });

  return search(site, siteEnd).map(
    ({ over, words }) =>
      `"${words.trim().slice(0, 40) || "Something without text"}" sticks out by ${Math.ceil(over)} pixels`
  );
};
