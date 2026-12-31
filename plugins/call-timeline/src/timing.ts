const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const LONGEST_IN_HOURS = 100 * HOUR;

const pad = (amount: number) => String(Math.floor(amount)).padStart(2, "0");

/**
 * Writes a duration, such as `1m 02s`. In the first 100 days, it takes at most seven
 * characters.
 */
export const formatDuration = (ms: number) => {
  if (ms < MINUTE) {
    return `${(Math.floor(ms / 100) / 10).toFixed(1)}s`;
  }

  if (ms < HOUR) {
    return `${Math.floor(ms / MINUTE)}m ${pad((ms % MINUTE) / SECOND)}s`;
  }

  return ms < LONGEST_IN_HOURS
    ? `${Math.floor(ms / HOUR)}h ${pad((ms % HOUR) / MINUTE)}m`
    : `${Math.floor(ms / DAY)}d ${pad((ms % DAY) / HOUR)}h`;
};
