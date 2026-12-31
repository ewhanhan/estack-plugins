import { read, update } from "claude-code";
import type { EngineInterface, On } from "claude-code";

import type { Filter } from "../plugin/types/index.d.ts";
import { callKey, entryKey, FILTER, PANE } from "./pane-keys.ts";
import { filter, openedId, readCalls } from "./state.ts";

const MOVES_INSTEAD_OF_SCROLLS: ReadonlyMap<string, string> = new Map([
  ["pane:scrollDown", "abovePrompt:next"],
  ["pane:scrollUp", "abovePrompt:previous"],
]);

/** Moves the pane, or the conversation. Tells whether that was possible. */
export const hasMoved = async (move: Promise<{ readonly deny?: string }>) => {
  try {
    const { deny } = await move;

    return deny === undefined;
  } catch {
    return false;
  }
};

const scrollToEnd = async ($: EngineInterface) => {
  await hasMoved($.ui.scroll({ in: PANE, to: "end" }));
};

const findNewest = async ($: EngineInterface) => {
  const { shown } = await readCalls($);
  const id = shown.at(-1)?.id ?? null;

  return { id, isExpanded: id === (await read($, openedId)) };
};

/** Where in the list the person is. */
export type Place = {
  /** Whether they are at the newest call, so the pane goes along with new ones. */
  isAtEnd: boolean;
};

/** Goes to the newest call, and stays at the newest from then on. */
export const goToEnd = async ($: EngineInterface, place: Place) => {
  place.isAtEnd = true;
  await scrollToEnd($);
};

/** Shows other calls, from the newest of them on. */
export const chooseFilter = async (
  $: EngineInterface,
  place: Place,
  chosen: Filter
) => {
  await update($, filter, () => chosen);
  await goToEnd($, place);
};

/**
 * Expands a call, or collapses it. Then it goes to that call, and puts the focus on it
 * again. Claude Code keeps the focus at its place in the list, and that changes when an
 * expanded call above it collapses.
 */
export const toggleCall = async (
  $: EngineInterface,
  place: Place,
  id: string
) => {
  const nowOpen = await update($, openedId, (current) =>
    current === id ? null : id
  );

  const isExpanded = nowOpen === id;

  if (isExpanded) {
    await hasMoved(
      $.ui.scroll({ in: PANE, to: { key: entryKey(id, isExpanded) } })
    );
  } else if (place.isAtEnd) {
    await scrollToEnd($);
  }

  await hasMoved($.ui.focus({ key: callKey(id, isExpanded), requestId: PANE }));
};

/**
 * Keeps the pane at the newest call until the person expands a call, scrolls away or
 * goes to an older one, and does so again when they are back at the newest. The up
 * and down keys go from call to call, also when there are more than fit, where Claude
 * Code would scroll. Where the pane can't be moved, the rest still works.
 *
 * Claude Code puts the focus on the newest call when the pane opens, after it was
 * scrolled to the end. That stops it from following, so each move of the focus to
 * the newest call makes it follow again. The filter is no place in the list, so a move
 * there changes nothing.
 */
export const followNewest = (on: On, place: Place) => {
  on("ui.scroll", { requestId: PANE }, async ($, e, next) => {
    const scrolled = await next(e);

    if (e.origin.kind === "person") {
      place.isAtEnd = e.offset + e.bodyRows >= e.contentRows;

      if (place.isAtEnd) {
        await scrollToEnd($);
      }
    }

    return scrolled;
  });

  on("ui.focus", { requestId: PANE }, async ($, e, next) => {
    const moved = await next(e);

    if (e.element !== undefined && e.element !== FILTER) {
      const { id, isExpanded } = await findNewest($);
      place.isAtEnd = id !== null && e.element === callKey(id, isExpanded);
      await hasMoved($.ui.scroll({ in: PANE, to: { key: e.element } }));

      if (place.isAtEnd && !isExpanded) {
        await scrollToEnd($);
      }
    }

    return moved;
  });

  on("ui.key", { component: "Pane", requestId: PANE }, async (_$, e, next) => {
    const action = MOVES_INSTEAD_OF_SCROLLS.get(e.action ?? "");

    return await next(action === undefined ? e : { ...e, action });
  });
};
