import type { EngineInterface } from "claude-code";

import type { Call } from "../plugin/types/index.d.ts";
import { note, output } from "./blocks.ts";
import { readLiveOutput } from "./live-output.ts";
import type { Flights } from "./recording.ts";
import { findTool } from "./tools.ts";
import { findUse } from "./uses.ts";
import type { RecentUses } from "./uses.ts";

export type Sources = {
  readonly flights: Flights;
  readonly recent: RecentUses;
};

/**
 * Finds what an expanded call shows. For a command that still runs, that includes
 * what it has printed so far.
 */
export const explainCall = async (
  $: EngineInterface,
  call: Call,
  { flights, recent }: Sources
) => {
  const use = await findUse($, recent, call);

  if (use === null) {
    return [note("This call is no longer in the conversation.")];
  }

  const blocks = findTool(call.tool).explain(use);
  const shell = flights.get(call.id)?.shell ?? null;

  if (shell === null) {
    return blocks;
  }

  const live = await readLiveOutput($, shell);

  return live === null
    ? [...blocks, note("The output appears when the command finishes.")]
    : [...blocks, ...output(live)];
};
