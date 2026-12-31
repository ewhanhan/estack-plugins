import { mkdir } from "node:fs/promises";
import path from "node:path";

import { chromium } from "@playwright/test";
import type { Browser } from "@playwright/test";

import type { Mode } from "../../../plugin/test/views.ts";
import { MOD } from "../../mod.ts";
import { createSession } from "../session/session.ts";
import { startClaude } from "../session/terminal.ts";
import { writePage } from "./page.ts";
import { PROMPTS, SHOP } from "./shop.ts";

const PICTURES = path.join(import.meta.dirname, "../../../.github/images");
const OUT = path.join(MOD.root, "test/out/images");
const WINDOW = { height: 40, width: 160 };
const SHOWN_ROWS = 35;
const TIMEOUT = 15_000;

const draw = async (browser: Browser, mode: Mode) => {
  const session = await createSession({ mode, mod: MOD, scenario: SHOP });

  const terminal = await startClaude({
    mode,
    args: session.args,
    home: session.home,
    plugin: path.join(MOD.root, "plugin"),
    window: WINDOW,
  });

  const waitFor = async (text: string) => {
    await terminal.getByText(text).first().wait({ timeout: TIMEOUT });
  };

  try {
    await terminal.submit(PROMPTS.plan);
    await waitFor("· done ");
    await terminal.submit(PROMPTS.fix);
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
    const results = path.join(OUT, mode);
    await mkdir(results, { recursive: true });
    await session.close(results);
  }
};

const browser = await chromium.launch();

try {
  await Promise.all([draw(browser, "dark"), draw(browser, "light")]);
} finally {
  await browser.close();
}
