import { rm } from "node:fs/promises";
import path from "node:path";

import { chromium } from "@playwright/test";
import type { Browser } from "@playwright/test";

import type { Mode } from "../../../plugin/test/views.ts";
import { createHome } from "../apps/home.ts";
import { startClaude } from "../apps/terminal.ts";
import { startApi } from "../session/api.ts";
import { PLUGIN, TEMPORARY } from "../session/session.ts";
import { writePage } from "./page.ts";
import { answerIn, PROMPTS, TOOLS, writeShop } from "./shop.ts";

const PICTURES = path.join(import.meta.dirname, "../../../.github/images");
const WINDOW = { height: 40, width: 160 };
const SHOWN_ROWS = 35;
const TIMEOUT = 15_000;

const draw = async (browser: Browser, mode: Mode) => {
  const folder = path.join(TEMPORARY, "call-timeline-readme", mode);
  await rm(folder, { force: true, recursive: true });
  const api = await startApi(answerIn(path.join(folder, "project")));

  const home = await createHome({
    folder,
    mode,
    allowedTools: TOOLS,
    api: api.url,
  });

  await writeShop(home.project);

  const terminal = await startClaude({
    home,
    mode,
    plugin: PLUGIN,
    window: WINDOW,
  });

  const waitFor = async (text: string) => {
    await terminal.getByText(text).first().wait({ timeout: TIMEOUT });
  };

  const ask = async (prompt: string) => {
    await terminal.write(prompt);
    await terminal.waitIdle();
    await terminal.write("\r");
  };

  try {
    await ask(PROMPTS.plan);
    await waitFor("· done ");
    await ask(PROMPTS.fix);
    await waitFor("✓ Edit");
    await terminal.getByText("✓ Edit").first().click();
    await waitFor("shell command · 3s");

    const cells = await terminal.cells(0, 0, WINDOW.width, SHOWN_ROWS);
    const page = await browser.newPage({ deviceScaleFactor: 2 });
    await page.setContent(writePage({ cells, mode, columns: WINDOW.width }));

    await page.locator("main").screenshot({
      path: path.join(PICTURES, `timeline-${mode}.png`),
    });

    await page.close();
  } finally {
    await terminal.closeQuiet();
    api.close();
    await rm(folder, { force: true, recursive: true });
  }
};

const browser = await chromium.launch();

try {
  await Promise.all([draw(browser, "dark"), draw(browser, "light")]);
} finally {
  await browser.close();
}
