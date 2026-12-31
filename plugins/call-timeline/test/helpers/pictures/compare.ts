import { readFile } from "node:fs/promises";

import { expect } from "@playwright/test";
import type { TestInfo } from "@playwright/test";

import type { Drawn } from "../apps/room.ts";

const TYPE = { contentType: "image/png" };

/** The name by which a test gives its picture to the overview. */
export const PICTURE = "picture";

/** What a test says when only Playwright takes a picture for the same as the approved one. */
export const NEARLY_THE_SAME =
  "The picture is nearly the same as the approved one, but not quite. To approve it, use `-u all`. With `-u` alone, the approved one stays as it is.";

/**
 * Takes a picture, and compares it with the approved one. Playwright waits until the page
 * looks like that, but it lets pixels pass that could be the smooth edge of a letter. So a
 * "-" that became a "–" can pass. That's why the pictures also have to be the same file.
 *
 * Playwright takes no picture when none is approved yet, so the one for the overview is
 * always taken here.
 */
export const comparePicture = async (
  { clip, page }: Pick<Drawn, "clip" | "page">,
  file: string,
  info: TestInfo
) => {
  const area = { clip, fullPage: true };

  await expect.soft(page).toHaveScreenshot(file, area);

  const body = await page.screenshot({ ...area, animations: "disabled" });
  await info.attach(PICTURE, { ...TYPE, body });

  if (info.errors.length > 0) {
    return;
  }

  const approved = info.snapshotPath(file, { kind: "screenshot" });
  const before = await readFile(approved);

  if (!body.equals(before)) {
    const name = file.replace(/\.png$/u, "");
    await info.attach(`${name}-expected.png`, { ...TYPE, body: before });
    await info.attach(`${name}-actual.png`, { ...TYPE, body });
  }

  expect.soft(body.equals(before), NEARLY_THE_SAME).toBe(true);
};
