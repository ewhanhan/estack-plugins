import type { EngineInterface } from "claude-code";

import type { Call, Flight } from "../plugin/types/index.d.ts";
import { note, output } from "./blocks.ts";
import { readLiveOutput } from "./live-output.ts";
import { restorePicture } from "./original-picture.ts";
import { MAX_NAME_COLUMNS } from "./pane-facts.ts";
import { findTool, nameTool } from "./tools.ts";
import { findUse } from "./uses.ts";
import type { Found } from "./uses.ts";

const WHY_MISSING: Readonly<Record<Exclude<Found["kind"], "found">, string>> = {
  gone: "What this call did can't be read anymore. Most likely, Claude Code has compacted the conversation since.",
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
    : [
        ...blocks,
        ...output(live.text, { isWhole: live.isWhole, none: "No output yet" }),
      ];
};

/**
 * Finds what an expanded call shows. For a command that still runs, that includes
 * what it has printed so far. Once it is over its file is gone, while hooks can still
 * run, so a new file from then on is another command's.
 *
 * The settings that allow a tool name it as a whole. Where the line of the call names it
 * in another way, or has no room for all of its name, that name is here.
 */
export const explainCall = async (
  $: EngineInterface,
  call: Call,
  flight: Flight | null
) => {
  const { tool } = call;
  const isWhole = nameTool(tool) === tool && tool.length <= MAX_NAME_COLUMNS;

  return [
    ...(isWhole ? [] : [note(tool)]),
    ...(await explainUse($, call, flight)),
  ];
};
