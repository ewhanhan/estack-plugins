import type { Call } from "../plugin/types/index.d.ts";
import {
  findWidest,
  measureNames,
  readDuration,
  readFact,
} from "./pane-facts.ts";

const MIN_SUBJECT_COLUMNS = 14;

const ICON_COLUMNS = 1;

/** The space before the name of a tool, and before what a call is about. */
export const WORD_GAP = 1;

/** The space before each of the columns at the end of the line. */
export const COLUMN_GAP = 2;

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

type Room = {
  readonly minSubjectColumns: number;
  readonly now: number;
  readonly textColumns: number;
};

const fitColumns = (
  calls: readonly Call[],
  { minSubjectColumns, now, textColumns }: Room
) => {
  const nameColumns = measureNames(calls, textColumns);

  const [durationColumns = 0, factColumns = 0] = keepFitting(
    [
      findWidest(calls, (call) => readDuration(call, now).length),
      findWidest(calls, ({ phase }) => readFact(phase).length),
    ],
    textColumns - ICON_COLUMNS - nameColumns - 2 * WORD_GAP - minSubjectColumns
  );

  return {
    durationColumns,
    factColumns,
    nameColumns,
    textColumns,
  };
};

/** The widths of the columns. */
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
    minSubjectColumns: MIN_SUBJECT_COLUMNS,
  });

/**
 * Measures the columns of a call that is expanded, so it needn't line up with the
 * others in the grid. Its path is shown whole, so the other columns make room for all
 * of it.
 */
export const measureExpanded = (
  call: Call,
  { textColumns }: Grid,
  now: number
) =>
  fitColumns([call], {
    now,
    textColumns,
    minSubjectColumns:
      call.subject.kind === "path"
        ? call.subject.text.length
        : MIN_SUBJECT_COLUMNS,
  });
