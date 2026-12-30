import type { Flight } from "../plugin/types/index.d.ts";

/** Finds the flight of a call. Null when the mod doesn't wait for that call. */
export const findFlight = (flights: readonly Flight[], id: string) =>
  flights.find((flight) => flight.id === id) ?? null;

/** Adds a call that the mod waits for from now on. */
export const addFlight = (flights: readonly Flight[], id: string) => [
  ...flights,
  { id, earlierFiles: null, isRunningCommand: false, ms: null },
];

/**
 * Starts a command, with the output files that are there already. When commands run at
 * the same time, a new file could be from any of them, so none of them keeps its list.
 */
export const startCommand = (
  flights: readonly Flight[],
  id: string,
  files: readonly string[]
) => {
  const isAlone = !flights.some(({ isRunningCommand }) => isRunningCommand);
  const earlierFiles = isAlone ? files : null;

  return flights.map((flight) =>
    flight.id === id
      ? { ...flight, earlierFiles, isRunningCommand: true }
      : { ...flight, earlierFiles: null }
  );
};

/** Keeps how long a call ran. */
export const endRun = (flights: readonly Flight[], id: string, ms: number) =>
  flights.map((flight) => (flight.id === id ? { ...flight, ms } : flight));
