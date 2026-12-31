import { expect } from "@playwright/test";

const PATIENCE = { intervals: [60], timeout: 10_000 };

/** Waits until something is true. */
export const waitUntil = async (
  isTrue: () => Promise<boolean>,
  message: string
) => {
  await expect.poll(isTrue, { ...PATIENCE, message }).toBe(true);
};
