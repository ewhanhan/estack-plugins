import { atom, update } from "claude-code";
import type { ConfigValue, EngineInterface } from "claude-code";

import type { Mode } from "./colors.ts";
import type { Size } from "./picture-size.ts";
import { redraw } from "./redraws.ts";

const WAITS = [0, 30, 60, 120, 240, 480];

const USUAL_CELL: Size = { height: 16, width: 8 };

const tests = new Map<string, "failed" | "running">();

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

/** Whether Claude Code has dark or light colors. */
export const colorMode = atom(
  { key: "colorMode", plugin: "mermaid-card" },
  null
);

/** The size of a cell. Not every terminal says it, and then most have this one. */
export const readCell = async ($: EngineInterface) => {
  const { value } = await $.state.get({ key: "cellPixels", plugin: "engine" });

  return value ?? USUAL_CELL;
};

const replaceTestPicture = async ($: EngineInterface, place: string) => {
  const { key, source } = TEST_PICTURE;

  try {
    const { deny } = await $.ui.blit({ key, source, requestId: place });

    return deny === undefined;
  } catch {
    return false;
  }
};

const tryTestPicture = async ($: EngineInterface, place: string) => {
  let isSupported = false;

  for (const wait of WAITS) {
    if (!isSupported) {
      // oxlint-disable-next-line no-await-in-loop -- Each try comes after the last one failed.
      await $.clock.sleep(wait);
      // oxlint-disable-next-line no-await-in-loop -- Each try comes after the last one failed.
      isSupported = await replaceTestPicture($, place);
    }
  }

  if (isSupported) {
    tests.delete(place);
    await update($, pictureSupport, () => true);
  } else {
    tests.set(place, "failed");
    await redraw($, place);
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
export const testPictures = ($: EngineInterface, place: string) => {
  const test = tests.get(place);

  if (test === undefined) {
    tests.set(place, "running");

    $.clock.after(0, () => {
      void tryTestPicture($, place);
    });
  }

  return test !== "failed";
};

/** Keeps whether a theme is dark. The name of `auto` and of a person's own doesn't say it. */
export const setColorMode = async (
  $: EngineInterface,
  theme: ConfigValue | undefined
) => {
  const [name] = String(theme).split("-");
  const mode: Mode = name === "dark" || name === "light" ? name : null;
  await update($, colorMode, () => mode);
};

/** Reads the theme that Claude Code has when it starts. */
export const readColorMode = async ($: EngineInterface) => {
  const rows = await $.config.list();
  await setColorMode($, rows.find(({ key }) => key === "theme")?.value);
};
