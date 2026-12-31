import type { Call, Phase } from "../plugin/types/index.d.ts";
import { measure } from "./calls.ts";
import { formatDuration } from "./timing.ts";

const SHORTEST_SHOWN_MS = 100;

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
