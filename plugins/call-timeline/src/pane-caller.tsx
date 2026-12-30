import type { Elements } from "claude-code";

import type { Call } from "../plugin/types/index.d.ts";

/** How many lines it takes, as long as the task fits on one. */
export const CALLER_ROWS = 1;

type CallerProps = Pick<Call, "agent"> & {
  readonly parts: Pick<Elements["terminal"], "Text">;
  /** What happens to a task that is too long for the line. */
  readonly wrap: "truncate-end" | "wrap";
};

/** Tells who made the calls below it: a subagent, by its task, or Claude itself. */
export const Caller = ({ agent, parts: { Text }, wrap }: CallerProps) => (
  <Text dimColor wrap={wrap}>
    {agent === null ? "Claude" : `↳ ${agent.task}`}
  </Text>
);
