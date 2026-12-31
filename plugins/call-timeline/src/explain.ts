import type { EngineInterface } from "claude-code";

import type { Call, Flight } from "../plugin/types/index.d.ts";
import { note, output } from "./blocks.ts";
import { readLiveOutput } from "./live-output.ts";
import { restorePicture } from "./original-picture.ts";
import { findTool, isMcpTool } from "./tools.ts";
import { findUse } from "./uses.ts";
import type { Found } from "./uses.ts";

const WHY_MISSING: Readonly<Record<Exclude<Found["kind"], "found">, string>> = {
  gone: "Claude Code has compacted the conversation since. What this call did can't be read anymore.",
  unreadable:
    "This session can't read what this subagent did. A forked session has only the list.",
};

const explainUse = async (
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

/**
 * Finds what an expanded call shows. For a command that still runs, that includes
 * what it has printed so far. Once it is over its file is gone, while hooks can still
 * run, so a new file from then on is another command's.
 *
 * A tool of an MCP server has a long name, which is only here for sure as a whole. It is
 * written as in the settings that allow the tool.
 */
export const explainCall = async (
  $: EngineInterface,
  call: Call,
  flight: Flight | null
) => [
  ...(isMcpTool(call.tool) ? [note(call.tool)] : []),
  ...(await explainUse($, call, flight)),
];
