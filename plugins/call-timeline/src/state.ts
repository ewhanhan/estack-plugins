import { atom } from "claude-code";

/** What the session keeps. `plugin/types/index.d.ts` says what each one is. */
// oxlint-disable-next-line sonarjs/no-duplicate-string -- Claude Code reads the names from the source, so it needs each as a literal.
export const calls = atom({ key: "calls", plugin: "call-timeline" }, [], {
  // oxlint-disable-next-line anti-slop/no-shape-in-symbol-names -- Claude Code's own name for it.
  shape: "calls-1",
});

export const filter = atom({ key: "filter", plugin: "call-timeline" }, "all");

export const isDismissed = atom(
  { key: "isDismissed", plugin: "call-timeline" },
  false
);

export const openedId = atom(
  { key: "openedId", plugin: "call-timeline" },
  null
);
