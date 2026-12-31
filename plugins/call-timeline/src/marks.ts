import type { ThemeKey } from "claude-code";

import type { Phase } from "../plugin/types/index.d.ts";

const SPINNER = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"] as const;

/**
 * How each phase looks. Each has an icon of its own, so that it can be told
 * without color. A quiet phase needs nothing from the person, so it is drawn dim
 * and leaves color to the others.
 */
export const MARKS: Readonly<
  Record<
    Phase["kind"],
    {
      readonly color: ThemeKey;
      readonly icon: string;
      readonly isQuiet: boolean;
    }
  >
> = {
  denied: { color: "error", icon: "⊘", isQuiet: false },
  done: { color: "inactive", icon: "✓", isQuiet: true },
  failed: { color: "error", icon: "✗", isQuiet: false },
  running: { color: "claude", icon: SPINNER[0], isQuiet: false },
  stopped: { color: "inactive", icon: "■", isQuiet: true },
  waiting: { color: "permission", icon: "?", isQuiet: false },
};

/** The icon of a phase at that moment. That of a running call turns. */
export const readIcon = ({ kind }: Phase, now: number) =>
  kind === "running"
    ? SPINNER[Math.floor(now / 1000) % SPINNER.length]
    : MARKS[kind].icon;
