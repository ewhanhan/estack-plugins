import type { EngineInterface } from "claude-code";

import type { Call, Flight } from "../plugin/types/index.d.ts";
import { note, output } from "./blocks.ts";
import { readLiveOutput } from "./live-output.ts";
import { restorePicture } from "./original-picture.ts";
import { findTool } from "./tools.ts";
import { findUse } from "./uses.ts";
import type { Found } from "./uses.ts";

const WHY_MISSING: Readonly<Record<Exclude<Found["kind"], "found">, string>> = {
  gone: "This call is no longer in the conversation.",
  unreadable:
    "This session can't read what this subagent did. A forked session has only the list.",
};

/**
 * Finds what an expanded call shows. For a command that still runs, that includes
 * what it has printed so far. Once it is over its file is gone, while hooks can still
 * run, so a new file from then on is another command's.
 */
export const explainCall = async (
  $: EngineInterface,
  call: Call,
  flight: Flight | null
) => {
  const found = await findUse($, call);

  if (found.kind !== "found") {
    return [note(WHY_MISSING[found.kind])];
  }

  const use = await restorePicture($, call.id, found.use);
  const blocks = findTool(call.tool).explain(use);

  if (flight === null || !flight.isRunningCommand) {
    return blocks;
  }

  const { phase } = call;
  const isPrinting = phase.kind === "running" && phase.ms === null;

  const live = isPrinting ? await readLiveOutput($, flight.earlierFiles) : null;

  return live === null
    ? [...blocks, note("The output appears when the command finishes.")]
    : [...blocks, ...output(live, "No output yet")];
};
