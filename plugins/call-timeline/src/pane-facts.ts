import type { Call, Phase } from "../plugin/types/index.d.ts";
import { measure } from "./calls.ts";
import { formatDuration } from "./timing.ts";
import { nameTool } from "./tools.ts";

const SHORTEST_SHOWN_MS = 100;
const MAX_NAME_SHARE = 1 / 3;

/** The most columns that the name of a tool gets in the line of a call. */
export const MAX_NAME_COLUMNS = 16;

/** One fact about a call. Empty when there is none. */
export const readFact = (phase: Phase) => {
  if (phase.kind === "running") {
    return "";
  }

  return phase.kind === "waiting" || phase.kind === "denied"
    ? phase.kind
    : phase.note;
};

/** Writes how long a call ran. Empty when that was too short to matter. */
export const readDuration = (call: Call, now: number) => {
  const ms = measure(call, now);

  return ms < SHORTEST_SHOWN_MS ? "" : formatDuration(ms);
};

/** What went wrong with a call. Empty when nothing did, or not yet. */
export const readProblem = (phase: Phase) =>
  "problem" in phase ? phase.problem : "";

/** The most that is read from any of the calls, or 0 when there are none. */
export const findWidest = (
  calls: readonly Call[],
  read: (call: Call) => number
) => Math.max(0, ...calls.map((call) => read(call)));

/**
 * How wide the column with the names of the tools is, in lines that are `columns` wide.
 * One long name can't take the room that the other calls need for what they are about.
 */
export const measureNames = (calls: readonly Call[], columns: number) => {
  const most = Math.min(MAX_NAME_COLUMNS, Math.floor(columns * MAX_NAME_SHARE));

  return Math.min(
    most,
    findWidest(calls, ({ tool }) => nameTool(tool, most).length)
  );
};
