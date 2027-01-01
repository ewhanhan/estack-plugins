import { expect } from "@playwright/test";

/** How often to look whether something has happened in Claude Code, and for how long. */
export const PATIENCE = { intervals: [60], timeout: 10_000 };

/**
 * How long a text may take to arrive in the prompt box, in milliseconds, when the row in
 * front of the cursor looks the same before and after. Otherwise, the change of the row
 * tells when it's there.
 */
export const SAME_ROW_TIMEOUT = 1000;

/** How long Claude Code may take to start, in milliseconds. */
export const START_TIMEOUT = 15_000;

/** Reads what a mod shows until a text is in it. */
export const waitForText = async (
  name: string,
  text: string,
  read: () => Promise<string>
) => {
  await expect
    .poll(read, { ...PATIENCE, message: `${name} should show "${text}"` })
    .toContain(text);
};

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
      { ...PATIENCE, message: "the text should be there, and stay the same" }
    )
    .toBe(true);

  return last;
};
