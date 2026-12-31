import { atom, read, update } from "claude-code";
import type { EngineInterface } from "claude-code";

import type { Call, Flight } from "../plugin/types/index.d.ts";
import { createBatch } from "./batch.ts";
import type { Change } from "./batch.ts";
import { FILTERS, stopOrphans } from "./calls.ts";
import { findFlight } from "./flights.ts";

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

/**
 * Reads the list: all calls, and those that the filter shows. What draws them and what
 * goes to the newest both read them here, because they have to agree on which one that
 * is.
 */
export const readCalls = async ($: EngineInterface) => {
  const running = await read($, flights);
  const recorded = await read($, calls);
  const { test } = FILTERS[await read($, filter)];

  const all = stopOrphans(recorded, (id) => findFlight(running, id) !== null);

  return { all, shown: all.filter(test) };
};
