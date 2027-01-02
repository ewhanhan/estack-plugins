import { atom, memberOf, update } from "claude-code";
import type { EngineInterface, Timer, UiCopyArgs } from "claude-code";

type Button = {
  readonly place: string;
  readonly id: string;
};

const COPIED_MS = 1500;

const timers = new Map<string, Timer>();

/**
 * The button of each place that says "copied" now.
 *
 * When Claude Code loads the mod again, the timers stop, but the state stays. Each
 * load has a shape of its own, so it takes none of what an earlier one has left.
 */
export const copiedButton = atom(
  { key: "copied", plugin: "mermaid-card" },
  null,
  {
    // oxlint-disable-next-line anti-slop/no-shape-in-symbol-names -- Claude Code's own name for it.
    shape: crypto.randomUUID(),
  }
);

/** Copies a text, and has the button say so for a moment. */
export const copy = async (
  $: EngineInterface,
  { id, place }: Button,
  args: UiCopyArgs
) => {
  const result = await $.ui.copy(args);

  if (!result.isCopied) {
    $.ui.toast(`Couldn't copy: ${result.reason}`);

    return;
  }

  const copied = memberOf(copiedButton, { requestId: place });
  timers.get(place)?.cancel();

  timers.set(
    place,
    $.clock.after(COPIED_MS, () => {
      void update($, copied, () => null);
    })
  );
  await update($, copied, () => id);
};
