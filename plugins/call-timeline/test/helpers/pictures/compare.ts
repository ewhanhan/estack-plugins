import { readFile } from "node:fs/promises";

import { expect } from "@playwright/test";
import type { TestInfo } from "@playwright/test";

import type { Shown } from "../apps/room.ts";
import { measureChange } from "./measure-change.ts";

const TYPE = { contentType: "image/png" };

/**
 * Tells the overview which tests draw a picture, as the type of a note. It's also the name
 * by which such a test gives its picture to the overview.
 */
export const PICTURE = "picture";

/** The kind of note in which a test says how much of its picture has changed, and where. */
export const CHANGE = "change";

/** What a test says when only Playwright takes a picture for the same as the approved one. */
export const NEARLY_THE_SAME =
  "The picture is nearly the same as the approved one, but not quite. To approve it, use `-u all`. With `-u` alone, the approved one stays as it is.";

const readApproved = async (file: string) => {
  try {
    return await readFile(file);
  } catch {
    return null;
  }
};

/**
 * Takes a picture, and compares it with the approved one. Playwright waits until the page
 * looks like that, but it lets pixels pass that could be the smooth edge of a letter. So a
 * "-" that became a "–" can pass. That's why no pixel may differ here.
 *
 * Playwright takes no picture when none is approved yet, so the one for the overview is
 * always taken here.
 */
export const comparePicture = async (
  { clip, page }: Shown,
  file: string,
  info: TestInfo
) => {
  const area = { clip, fullPage: true };

  await expect.soft(page).toHaveScreenshot(file, area);

  const now = await page.screenshot({ ...area, animations: "disabled" });
  await info.attach(PICTURE, { ...TYPE, body: now });

  const before = await readApproved(
    info.snapshotPath(file, { kind: "screenshot" })
  );

  const change =
    before === null || now.equals(before)
      ? null
      : await measureChange(page, before, now);

  if (before === null || change === null) {
    return;
  }

  const { marked, words } = change;
  info.annotations.push({ description: words, type: CHANGE });

  if (info.errors.length > 0 || marked === null) {
    return;
  }

  const name = file.replace(/\.png$/u, "");
  await info.attach(`${name}-expected.png`, { ...TYPE, body: before });
  await info.attach(`${name}-actual.png`, { ...TYPE, body: now });
  await info.attach(`${name}-diff.png`, { ...TYPE, body: marked });

  expect.soft(words, NEARLY_THE_SAME).toBe("");
};
