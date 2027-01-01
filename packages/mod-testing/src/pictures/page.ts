import path from "node:path";

import { expect } from "@playwright/test";
import type { Browser } from "@playwright/test";

import type { Mode, View } from "../drawing.ts";

/** How many pixels of a picture are as wide as one of a page, as on most Macs. */
export const PIXEL_DENSITY = 2;
const PATIENCE = { intervals: [500], timeout: 20_000 };
const FROM_CHROME = "Unrecognized Content-Security-Policy directive";

const TYPES = new Map([
  [".css", "text/css"],
  [".js", "text/javascript"],
  [".json", "application/json"],
  [".svg", "image/svg+xml"],
  [".ttf", "font/ttf"],
  [".wasm", "application/wasm"],
  [".woff2", "font/woff2"],
]);

type PageOptions = {
  readonly html: string;
  readonly mode: Mode;
  /** Reads a file of the app. Null when the app has none there. */
  readonly read: (file: string) => Promise<Buffer | null>;
  readonly view: View;
};

/**
 * Makes a page for an app, with the files of the one that is installed. It asks for less
 * motion, so that nothing moves in a picture. It collects what goes wrong in the page, because
 * a page goes on after an error. What doesn't count is a rule for the safety of a frame that
 * this Chrome doesn't know yet.
 *
 * An app loads the colors of code only when it draws some, and shows no sign when they are
 * there. So `waitUntilLoaded` waits until it has asked for no file for half a second.
 * `waitForLoadState("networkidle")` can't do that: it is over once the page was quiet for
 * the first time, which can be before the app draws anything.
 */
export const createPage = async (
  browser: Browser,
  { html, mode, read, view }: PageOptions
) => {
  const page = await browser.newPage({
    baseURL: "http://localhost",
    colorScheme: mode,
    deviceScaleFactor: PIXEL_DENSITY,
    reducedMotion: "reduce",
    viewport: view.window,
  });

  const errors: string[] = [];
  let asked = 0;
  let answered = 0;

  page.on("pageerror", ({ message }) => {
    errors.push(`The code of the app failed: ${message}`);
  });

  page.on("console", (message) => {
    const [firstLine = ""] = message.text().split("\n");

    if (message.type() === "error" && !firstLine.startsWith(FROM_CHROME)) {
      errors.push(`The app reported an error: ${firstLine}`);
    }
  });

  await page.route("**/*", async (route) => {
    const { pathname } = new URL(route.request().url());
    asked += 1;

    try {
      const body = pathname === "/" ? html : await read(pathname);

      if (body === null) {
        errors.push(`This version of the app no longer has ${pathname}`);
        // oxlint-disable-next-line landmines/no-test-doubles -- This gives the page the app's own files from the disk. It replaces nothing.
        await route.fulfill({ status: 404 });
      } else {
        const contentType = TYPES.get(path.extname(pathname)) ?? "text/html";
        // oxlint-disable-next-line landmines/no-test-doubles -- This gives the page the app's own files from the disk. It replaces nothing.
        await route.fulfill({ body, contentType });
      }
    } finally {
      answered += 1;
    }
  });

  const waitUntilLoaded = async () => {
    let before = -1;

    await expect
      .poll(
        () => {
          const isQuiet = asked === before && answered === asked;
          before = asked;

          return isQuiet;
        },
        { ...PATIENCE, message: "the app loads no more files" }
      )
      .toBe(true);
  };

  return { errors, page, waitUntilLoaded };
};
