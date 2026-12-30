const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const SLOW = 2 * SECOND;

/** The width of the longest bar. */
export const BAR_COLUMNS = 6;

const pad = (amount: number) => String(Math.floor(amount)).padStart(2, "0");

/** Writes a duration in at most seven characters, such as `1m 02s`. */
export const formatDuration = (ms: number) => {
  if (ms < MINUTE) {
    return `${(Math.floor(ms / 100) / 10).toFixed(1)}s`;
  }

  return ms < HOUR
    ? `${Math.floor(ms / MINUTE)}m ${pad((ms % MINUTE) / SECOND)}s`
    : `${Math.floor(ms / HOUR)}h ${pad((ms % HOUR) / MINUTE)}m`;
};

/**
 * How wide the bar of a call is, next to that of the longest call. Only a call
 * of two seconds or more has one, so that the slow ones stand out.
 */
export const measureBar = (ms: number, longestMs: number) =>
  ms < SLOW ? 0 : Math.max(1, Math.round((ms / longestMs) * BAR_COLUMNS));
