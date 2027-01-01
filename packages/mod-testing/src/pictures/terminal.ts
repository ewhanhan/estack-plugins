import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { expect } from "@playwright/test";
import { z } from "zod";

import { createHome } from "../home.ts";
import { findFrameGaps, findPicture } from "../site.ts";
import { readCells, startClaude } from "../terminal.ts";
import { findStage } from "./clients.ts";
import { PIXEL_DENSITY } from "./page.ts";
import { waitForRoom } from "./room.ts";
import type { Show } from "./room.ts";
import { writeTerminalPage } from "./terminal-page.ts";

const STILL = { prefersReducedMotion: true };
const TIMEOUT = 15_000;
const NOTHING = { height: 0, width: 0, x: 0, y: 0 };

const roomSchema = z.object({
  columns: z.number(),
  placement: z.enum(["dock", "inline"]).optional(),
  rows: z.number(),
});

const readRoom = async (folder: string) => {
  const files = await readdir(folder);
  const rooms = files.filter((file) => file.startsWith("room-")).toSorted();
  const newest = path.join(folder, rooms.at(-1) ?? "");

  return roomSchema.parse(JSON.parse(await readFile(newest, "utf-8")));
};

/**
 * Shows what a mod drew as Claude Code does in a terminal. The mod in `stage` shows it there, in
 * place of the one that drew it. Claude Code has the setting for less motion, so that nothing
 * moves in a picture.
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

    await waitForRoom(view, async () => await readRoom(folder));
    await terminal.waitIdle();

    const screen = await readCells(terminal);
    const region = findPicture(screen, site);

    if (region === null) {
      throw new Error(`${name} no longer shows anything in the terminal.`);
    }

    const { height, left, top, width } = region;
    const cells = await terminal.cells(left, top, width, height);
    const page = await browser.newPage({ deviceScaleFactor: PIXEL_DENSITY });
    await page.setContent(writeTerminalPage(cells, mode));
    const drawing = page.locator("main");

    return {
      page,
      clip: (await drawing.boundingBox()) ?? NOTHING,
      problems: findFrameGaps(screen, region).map(
        (line) => `Line ${line} covers the frame on the right`
      ),
      site: drawing,
    };
  } finally {
    await terminal.closeQuiet();
  }
};
