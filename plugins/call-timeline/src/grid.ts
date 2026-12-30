import type { Call, Phase } from "../plugin/types/index.d.ts";
import { measure } from "./calls.ts";
import { formatDuration, measureBar } from "./timing.ts";
import { shortenName } from "./tools.ts";

const MAX_NAME_COLUMNS = 16;
const MAX_NAME_SHARE = 1 / 3;
const MIN_SUBJECT_COLUMNS = 14;
const SHORTEST_SHOWN_MS = 100;

const ICON_COLUMNS = 1;

/** The space before the name of a tool, and before what a call is about. */
export const WORD_GAP = 1;

/** The space before each of the columns at the end of the line. */
export const COLUMN_GAP = 2;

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

/**
 * Keeps the columns that fit, and makes the others 0 wide. The most important one
 * comes first: once one doesn't fit, those after it go too.
 */
export const keepFitting = (widths: readonly number[], room: number) => {
  let used = 0;

  return widths.map((width) => {
    used += width === 0 ? 0 : COLUMN_GAP + width;

    return used > room ? 0 : width;
  });
};

/** The most that is read from any of the calls, or 0 when there are none. */
export const findWidest = (
  calls: readonly Call[],
  read: (call: Call) => number
) => Math.max(0, ...calls.map((call) => read(call)));

type Room = {
  readonly longestMs: number;
  readonly minSubjectColumns: number;
  readonly now: number;
  readonly textColumns: number;
};

const fitColumns = (
  calls: readonly Call[],
  { longestMs, minSubjectColumns, now, textColumns }: Room
) => {
  const nameColumns = Math.min(
    MAX_NAME_COLUMNS,
    Math.floor(textColumns * MAX_NAME_SHARE),
    findWidest(calls, ({ tool }) => shortenName(tool).length)
  );

  const [durationColumns = 0, factColumns = 0, barColumns = 0] = keepFitting(
    [
      findWidest(calls, (call) => readDuration(call, now).length),
      findWidest(calls, ({ phase }) => readFact(phase).length),
      findWidest(calls, (call) => measureBar(measure(call, now), longestMs)),
    ],
    textColumns - ICON_COLUMNS - nameColumns - 2 * WORD_GAP - minSubjectColumns
  );

  return {
    barColumns,
    durationColumns,
    factColumns,
    longestMs,
    nameColumns,
    textColumns,
  };
};

/** The widths of the columns, and what the bars in them compare with. */
export type Grid = ReturnType<typeof fitColumns>;

/**
 * Measures the columns that these calls share, in lines that are `textColumns`
 * wide. What a call is about gets the room that the others leave, and the others
 * leave it at least 14 columns, as long as there are that many.
 */
export const measureGrid = (
  calls: readonly Call[],
  textColumns: number,
  now: number
) =>
  fitColumns(calls, {
    now,
    textColumns,
    longestMs: findWidest(calls, (call) => measure(call, now)),
    minSubjectColumns: MIN_SUBJECT_COLUMNS,
  });

/**
 * Measures the columns of a call that is expanded, so it needn't line up with the
 * others in the grid. Its path is shown whole, so the other columns make room for all
 * of it. Its bar still compares with those of the others.
 */
export const measureExpanded = (
  call: Call,
  { longestMs, textColumns }: Grid,
  now: number
) =>
  fitColumns([call], {
    longestMs,
    now,
    textColumns,
    minSubjectColumns:
      call.subject.kind === "path"
        ? call.subject.text.length
        : MIN_SUBJECT_COLUMNS,
  });
