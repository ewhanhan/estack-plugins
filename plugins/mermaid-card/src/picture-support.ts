import { atom, update } from "claude-code";
import type { EngineInterface } from "claude-code";

import { createQueue } from "./queue.ts";
import { redraw } from "./redraws.ts";

const WAITS = [0, 30, 60, 120, 240, 480];

const tests = new Map<string, "failed" | "running">();
const queue = createQueue<string>();

/** One clear pixel, which shows nothing and can still be replaced. */
export const TEST_PICTURE = {
  alt: " ",
  columns: 1,
  key: "test-picture",
  rows: 1,
  source: { height: 1, rgba: "AAAAAA==", width: 1 },
} as const;

/** Whether a test picture was drawn. Each load of the mod finds out for itself. */
export const pictureSupport = atom(
  { key: "pictureSupport", plugin: "mermaid-card" },
  false,
  {
    // oxlint-disable-next-line anti-slop/no-shape-in-symbol-names -- Claude Code's own name for it.
    shape: crypto.randomUUID(),
  }
);

const replaceTestPicture = async ($: EngineInterface, place: string) => {
  const { key, source } = TEST_PICTURE;

  try {
    const { deny } = await $.ui.blit({ key, source, requestId: place });

    return deny === undefined;
  } catch {
    return false;
  }
};

const testPlace = async ($: EngineInterface, place: string) => {
  try {
    for (const wait of WAITS) {
      // oxlint-disable-next-line no-await-in-loop -- Each try comes after the last one failed.
      await $.clock.sleep(wait);

      // oxlint-disable-next-line no-await-in-loop -- Each try comes after the last one failed.
      if (await replaceTestPicture($, place)) {
        tests.delete(place);
        // oxlint-disable-next-line no-await-in-loop -- This is the end of the loop.
        await update($, pictureSupport, () => true);

        return;
      }
    }

    tests.set(place, "failed");
    await redraw($, place);
  } catch (error) {
    $.ui.log(`Couldn't test for pictures: ${String(error)}`, { to: "debug" });
  }
};

/** Does the tests that drawings ask for, as long as the session goes on. */
export const runPictureTests = async ($: EngineInterface) => {
  for await (const place of queue.take()) {
    void testPlace($, place);
  }
};

/**
 * Finds out whether the terminal draws pictures, with the test picture in a drawing. Says
 * whether the drawing has to have it now.
 *
 * Claude Code tells only when a mod replaces a picture that is on the screen. It refuses
 * this in the same way while the drawing isn't there yet, so it takes a few tries. And it
 * does so when the drawing has left the screen, so each one is tested until one passes.
 */
export const testPictures = (place: string) => {
  const test = tests.get(place);

  if (test === undefined) {
    tests.set(place, "running");
    queue.add(place);
  }

  return test !== "failed";
};
