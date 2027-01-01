import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { expect } from "@playwright/test";
import type { Browser } from "@playwright/test";
import { z } from "zod";

import type { View } from "../drawing.ts";
import { createHome } from "../home.ts";
import { findFrameGaps, findPicture } from "../site.ts";
import type { Region } from "../site.ts";
import { readCells, startClaude } from "../terminal.ts";
import { findStage } from "./clients.ts";
import { checkRoom } from "./room.ts";
import type { Show } from "./room.ts";

const STILL = { prefersReducedMotion: true };
const TIMEOUT = 15_000;

const roomSchema = z.object({
  columns: z.number(),
  placement: z.enum(["dock", "inline"]).optional(),
  rows: z.number(),
});

const showInPage = async (
  browser: Browser,
  screenshot: Buffer,
  { height, left, top, width }: Region,
  { height: rows, width: columns }: View["window"]
) => {
  const page = await browser.newPage();
  await page.setContent(
    `<style>* { margin: 0 }</style><img src="data:image/png;base64,${screenshot.toString("base64")}">`
  );
  const site = page.locator("img");
  const image = await site.boundingBox();

  const cell = {
    height: (image?.height ?? 0) / rows,
    width: (image?.width ?? 0) / columns,
  };

  return {
    page,
    site,
    clip: {
      height: height * cell.height,
      width: width * cell.width,
      x: left * cell.width,
      y: top * cell.height,
    },
  };
};

/**
 * Shows what a mod drew as Claude Code does in a terminal. The mod in `stage` shows it there, in
 * place of the one that drew it. Claude Code has the setting for less motion, so that nothing
 * moves in a picture. Emoji are missing in the picture, though the terminal has them.
 */
export const showInTerminal: Show = async (
  browser,
  { folder, mod, mode, tree, view }
) => {
  const { name, site } = mod;
  const { window } = view;
  await mkdir(folder, { recursive: true });

  await writeFile(
    path.join(folder, "drawing.json"),
    JSON.stringify({ site, tree })
  );

  const terminal = await startClaude({
    args: ["--settings", JSON.stringify(STILL)],
    env: {
      STAGE_FOLDER: folder,
      STAGE_TITLE: site.component === "Pane" ? site.title : "",
    },
    home: await createHome({ folder, mode }),
    plugin: findStage(mod, tree),
    mode,
    window,
  });

  try {
    if (site.component === "Pane") {
      await terminal.submit("/stage");
    }

    await expect
      .poll(async () => findPicture(await readCells(terminal), site), {
        message: `${name} should show something in the terminal`,
        timeout: TIMEOUT,
      })
      .not.toBeNull();

    await terminal.waitIdle();

    checkRoom(
      view,
      roomSchema.parse(
        JSON.parse(await readFile(path.join(folder, "room.json"), "utf-8"))
      )
    );

    const screen = await readCells(terminal);
    const region = findPicture(screen, site);

    if (region === null) {
      throw new Error(`${name} no longer shows anything in the terminal.`);
    }

    const screenshot = path.join(folder, "screen.png");
    await terminal.screenshot(screenshot);

    return {
      ...(await showInPage(
        browser,
        await readFile(screenshot),
        region,
        window
      )),
      problems: findFrameGaps(screen, region).map(
        (line) => `Line ${line} covers the frame on the right`
      ),
    };
  } finally {
    await terminal.closeQuiet();
  }
};
