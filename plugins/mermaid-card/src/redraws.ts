import { atom, memberOf, update } from "claude-code";
import type { EngineInterface } from "claude-code";

/**
 * How often each place in the conversation had to be drawn again. A drawing that reads this
 * is drawn again when it changes. What is new is not in the state, because a picture is too
 * large for it.
 *
 * When Claude Code loads the mod again, the pictures are gone, but the state stays. Each
 * load has a shape of its own, so it takes none of what an earlier one has left.
 */
export const redraws = atom({ key: "redraws", plugin: "mermaid-card" }, 0, {
  // oxlint-disable-next-line anti-slop/no-shape-in-symbol-names -- Claude Code's own name for it.
  shape: crypto.randomUUID(),
});

/** Has Claude Code draw a place again. */
export const redraw = async ($: EngineInterface, place: string) => {
  await update(
    $,
    memberOf(redraws, { requestId: place }),
    (count) => count + 1
  );
};
