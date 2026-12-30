import { atom, update } from "claude-code";
import type { EngineInterface, Timer, UiCopyArgs } from "claude-code";

const COPIED_MS = 1500;

let timer: Timer | undefined;

/** The button that says "copied" now. */
export const copiedButton = atom({ key: "copied", plugin: "code-card" }, null);

export const clearCopied = async ($: EngineInterface) => {
  await update($, copiedButton, () => null);
};

/** Copies a text, and has the button say so for a moment. */
export const copy = async (
  $: EngineInterface,
  button: string,
  args: UiCopyArgs
) => {
  const result = await $.ui.copy(args);

  if (!result.isCopied) {
    $.ui.toast(`Couldn't copy: ${result.reason}`);

    return;
  }

  timer?.cancel();
  timer = $.clock.after(COPIED_MS, () => {
    void clearCopied($);
  });
  await update($, copiedButton, () => button);
};
