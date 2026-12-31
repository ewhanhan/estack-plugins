import { expect } from "@playwright/test";

/** How often to look whether something has happened in Claude Code, and for how long. */
export const PATIENCE = { intervals: [60], timeout: 10_000 };

/** How long Claude Code may take to start, in milliseconds. */
export const START_TIMEOUT = 15_000;

/** Reads something until it is there, and the same twice in a row. */
export const readWhenStill = async (read: () => Promise<string>) => {
  let last = "";

  await expect
    .poll(
      async () => {
        const before = last;
        last = await read();

        return last !== "" && last === before;
      },
      { ...PATIENCE, message: "it no longer changes" }
    )
    .toBe(true);

  return last;
};
