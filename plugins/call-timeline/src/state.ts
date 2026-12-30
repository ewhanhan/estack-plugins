import { atom, update } from "claude-code";
import type { EngineInterface } from "claude-code";

import type { Call, Flight } from "../plugin/types/index.d.ts";
import { createBatch } from "./batch.ts";
import type { Change } from "./batch.ts";

/** Names the calls that the mod waits for, for a hook on a change to them. */
// oxlint-disable-next-line sonarjs/no-duplicate-string -- Claude Code reads the names from the source, so it needs each as a literal.
export const FLIGHTS = { key: "flights", plugin: "call-timeline" } as const;

/** What the session keeps. `plugin/types/index.d.ts` says what each one is. */
export const calls = atom({ key: "calls", plugin: "call-timeline" }, [], {
  // oxlint-disable-next-line anti-slop/no-shape-in-symbol-names -- Claude Code's own name for it.
  shape: "calls-3",
});

const batchOfCalls = createBatch<readonly Call[]>();

/** Changes the list of calls, and saves it with the conversation. */
export const changeCalls = async (
  $: EngineInterface,
  change: Change<readonly Call[]>
) =>
  await batchOfCalls(
    change,
    async (all) => await update($, calls, all, { lasts: "transcript" })
  );

export const flights = atom({ key: "flights", plugin: "call-timeline" }, []);

const batchOfFlights = createBatch<readonly Flight[]>();

/** Changes which calls the mod waits for. */
export const changeFlights = async (
  $: EngineInterface,
  change: Change<readonly Flight[]>
) => await batchOfFlights(change, async (all) => await update($, flights, all));

export const filter = atom({ key: "filter", plugin: "call-timeline" }, "all");

export const isDismissed = atom(
  { key: "isDismissed", plugin: "call-timeline" },
  false
);

export const openedId = atom(
  { key: "openedId", plugin: "call-timeline" },
  null
);
