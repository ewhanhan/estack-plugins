import type { Call, Filter, Phase } from "../plugin/types/index.d.ts";

const MAX_CALLS = 200;

const MAX_SAVED_LENGTH = 90_000;

const isActive = ({ phase }: Call) =>
  phase.kind === "running" || phase.kind === "waiting";

const hasFailed = ({ phase }: Call) =>
  phase.kind === "failed" || phase.kind === "denied";

/** To add a filter, add it to the `Filter` type and here. The order is shown. */
export const FILTERS: Readonly<
  Record<
    Filter,
    {
      readonly label: string;
      readonly none: string;
      readonly test: (call: Call) => boolean;
    }
  >
> = {
  all: { label: "All", none: "No tool calls yet.", test: () => true },
  active: { label: "Running", none: "Nothing is running.", test: isActive },
  failed: { label: "Failed", none: "Nothing has failed.", test: hasFailed },
};

export const isFilter = (value: string): value is Filter =>
  Object.hasOwn(FILTERS, value);

const keepNewest = (calls: readonly Call[]) => {
  let size = 0;

  const newestTooMany = calls.findLastIndex((call) => {
    size += JSON.stringify(call).length + 1;

    return size > MAX_SAVED_LENGTH;
  });

  return calls.slice(Math.max(newestTooMany + 1, calls.length - MAX_CALLS));
};

/**
 * Adds a call. One that Claude Code raises a second time isn't listed twice. The
 * oldest calls go when there are more than 200, or more than Claude Code saves:
 * 100,000 characters.
 */
export const addCall = (calls: readonly Call[], call: Call) =>
  keepNewest([...calls.filter(({ id }) => id !== call.id), call]);

export const changePhase = (
  calls: readonly Call[],
  id: string,
  change: (phase: Phase) => Phase
) =>
  calls.map((call) =>
    call.id === id ? { ...call, phase: change(call.phase) } : call
  );

/**
 * Ends the calls that nothing follows anymore. A call is followed while a hook waits for
 * its result. After a resume no hook does. After a reload it still does, in the old copy
 * of the mod.
 */
export const stopOrphans = (
  calls: readonly Call[],
  isFollowed: (id: string) => boolean
) =>
  calls.map((call) =>
    isActive(call) && !isFollowed(call.id)
      ? ({
          ...call,
          phase: { kind: "stopped", ms: null, note: "", problem: "" },
        } satisfies Call)
      : call
  );

/**
 * Whether someone else made the call than the one before it. The first call counts as
 * following one of Claude's own.
 */
export const changesCaller = (call: Call, before: Call | undefined) =>
  (call.agent?.id ?? null) !== (before?.agent?.id ?? null);

/** How long a call has run so far, or ran. The wait before it doesn't count. */
export const measure = ({ phase }: Call, now: number) => {
  if (phase.kind === "waiting") {
    return 0;
  }

  return phase.ms ?? (phase.kind === "running" ? now - phase.since : 0);
};
