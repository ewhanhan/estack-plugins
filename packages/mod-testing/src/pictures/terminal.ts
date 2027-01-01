import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import type { Browser } from "@playwright/test";
import { z } from "zod";

import type { View } from "../drawing.ts";
import { createHome } from "../home.ts";
import { startClaude } from "../terminal.ts";
import { checkRoom } from "./room.ts";
import type { Show } from "./room.ts";

const STAGE = path.join(import.meta.dirname, "../../stage");
const TIMEOUT = 15_000;

const roomSchema = z.object({
  columns: z.number(),
  placement: z.enum(["dock", "inline"]),
  rows: z.number(),
});

const findFrame = (screen: string) => {
  const lines = screen.split("\n");
  const top = lines.findIndex((line) => line.includes("╭"));
  const bottom = lines.findLastIndex((line) => line.includes("╯"));
  const left = lines[top]?.indexOf("╭") ?? 0;
  const right = lines[top]?.lastIndexOf("╮") ?? 0;

  return { bottom, left, right, top };
};

type Frame = ReturnType<typeof findFrame>;

const showInPage = async (
  browser: Browser,
  screenshot: Buffer,
  { bottom, left, right, top }: Frame,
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
      height: (bottom - top + 1) * cell.height,
      width: (right - left + 1) * cell.width,
      x: left * cell.width,
      y: top * cell.height,
    },
  };
};

/**
 * Shows a pane as Claude Code does in a terminal. The mod in `stage` opens it there, in
 * place of the one that drew it. Emoji are missing in the picture, though the terminal has
 * them.
 */
export const showInTerminal: Show = async (
  browser,
  { folder, mod: { site }, mode, tree, view }
) => {
  const { window } = view;
  await mkdir(folder, { recursive: true });
  await writeFile(path.join(folder, "drawing.json"), JSON.stringify(tree));

  const terminal = await startClaude({
    env: {
      STAGE_FOLDER: folder,
      STAGE_TITLE: site.component === "Pane" ? site.title : "",
    },
    home: await createHome({ folder, mode }),
    plugin: STAGE,
    mode,
    window,
  });

  try {
    await terminal.submit("/stage");
    await terminal.getByText("All").first().wait({ timeout: TIMEOUT });
    await terminal.waitIdle();

    checkRoom(
      view,
      roomSchema.parse(
        JSON.parse(await readFile(path.join(folder, "room.json"), "utf-8"))
      )
    );

    const frame = findFrame(await terminal.text());

    const edge = await terminal.cells(
      frame.right,
      frame.top + 1,
      1,
      frame.bottom - frame.top - 1
    );

    const screenshot = path.join(folder, "screen.png");
    await terminal.screenshot(screenshot);

    return {
      ...(await showInPage(browser, await readFile(screenshot), frame, window)),
      problems: edge.flatMap(({ char }, index) =>
        char === "│" ? [] : `Line ${index + 1} covers the frame of the pane`
      ),
    };
  } finally {
    await terminal.closeQuiet();
  }
};
