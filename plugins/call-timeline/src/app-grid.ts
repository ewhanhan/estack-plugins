import type { Call } from "../plugin/types/index.d.ts";
import { measure } from "./calls.ts";
import { findWidest, readDuration, readFact } from "./pane-facts.ts";
import { measureBar } from "./timing.ts";
import { shortenName } from "./tools.ts";

const MIN_ONE_LINE_COLUMNS = 50;
const MIN_LINED_UP_COLUMNS = 80;
const MAX_NAME_SHARE = 1 / 3;

/**
 * Measures what the calls share in a pane of the apps that is `columns` wide. A column
 * is as wide as a zero there, and most letters are narrower, so a text nearly always
 * fits in as many columns as it has characters.
 *
 * In a narrow pane, what a call is about is on a line of its own. In a wider one it is
 * beside the name of the tool, and fills the line. Only the names line up then, so that
 * no call leaves room for what another has. In a wide pane there is room for that, so
 * the bars, facts and durations line up too.
 */
export const measureAppGrid = (
  calls: readonly Call[],
  columns: number,
  now: number
) => {
  const longestMs = findWidest(calls, (call) => measure(call, now));

  const lineUp = (read: (call: Call) => number) =>
    columns < MIN_LINED_UP_COLUMNS ? 0 : findWidest(calls, read);

  return {
    longestMs,
    durationColumns: lineUp((call) => readDuration(call, now).length),
    factColumns: lineUp(({ phase }) => readFact(phase).length),
    hasBars: lineUp((call) => measureBar(measure(call, now), longestMs)) > 0,
    hasSubjectBelow: columns < MIN_ONE_LINE_COLUMNS,
    nameColumns: Math.min(
      Math.floor(columns * MAX_NAME_SHARE),
      findWidest(calls, ({ tool }) => shortenName(tool).length)
    ),
  };
};

export type AppGrid = ReturnType<typeof measureAppGrid>;
