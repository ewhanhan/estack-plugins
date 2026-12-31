import { readFile } from "node:fs/promises";
import path from "node:path";

import { expect, test } from "@playwright/test";
import type { RenderElement } from "claude-code";

import type { View } from "../../plugin/test/views.ts";
import { openInDesktop } from "../helpers/apps/desktop.ts";
import { createHome } from "../helpers/apps/home.ts";
import { openInVsCode } from "../helpers/apps/vscode.ts";
import { startClaude } from "../helpers/session/terminal.ts";

const DESKTOP: View = {
  app: "desktop",
  columns: 53,
  placement: "dock",
  rows: 40,
  window: { height: 800, width: 480 },
};

const SIDEBAR: View = {
  app: "vscode",
  columns: 20,
  placement: "inline",
  rows: 12,
  window: { height: 1600, width: 292 },
};

const readTree = async (name: string) =>
  // SAFETY: The files in that folder are drawings of the pane.
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- See above.
  JSON.parse(
    await readFile(path.join(import.meta.dirname, "real", name), "utf-8")
  ) as RenderElement;

const readLines = (element: Element) => {
  const lines = new Map<number, string>();
  const range = document.createRange();
  const texts = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);

  while (texts.nextNode() !== null) {
    const { currentNode: node } = texts;

    for (const { 0: word, index } of (node.textContent ?? "").matchAll(
      /\S+\s*/gu
    )) {
      range.setStart(node, index);
      range.setEnd(node, index + 1);
      const { top } = range.getBoundingClientRect();
      lines.set(top, `${lines.get(top) ?? ""}${word}`);
    }
  }

  return [...lines.values()].map((line) => line.trim());
};

test.describe("as in a screenshot of the real app", () => {
  test("the desktop app draws cards of 46 pixels, right below each other", async ({
    browser,
  }) => {
    const tree = await readTree("desktop.json");

    const { page, pane } = await openInDesktop(
      browser,
      { tree, view: DESKTOP },
      "light"
    );

    const cards = pane.getByRole("button");
    const first = await cards.nth(0).boundingBox();
    const second = await cards.nth(1).boundingBox();
    await page.close();

    expect(first).toMatchObject({ height: 46 });
    expect(second).toMatchObject({ height: 46, y: (first?.y ?? 0) + 46 });
  });

  test("VS Code breaks a long command at the same words", async ({
    browser,
  }) => {
    const tree = await readTree("vscode.json");

    const { page, pane } = await openInVsCode(
      browser,
      { tree, view: SIDEBAR },
      "dark"
    );

    const buttons = pane.getByRole("button");
    const lines = await buttons.nth(1).evaluate(readLines);
    const reveal = await buttons.nth(2).boundingBox();
    await page.close();

    expect(lines).toEqual([
      "✓ Bash for t in git node pnpm python3",
      `uv rg gh; do printf '%-8s ' "$t"; if`,
      'command -v "$t" >/dev/null 2>&1;',
      'then "$t" --version 2>&1 | head -n 1;',
      'else echo "not installed"; fi; done',
      "0.2s",
    ]);
    expect(Math.round(reveal?.width ?? 0)).toBe(165);
    expect(reveal).toMatchObject({ height: 22 });
  });
});

test("the mod opens its pane in a real Claude Code", async () => {
  const terminal = await startClaude({
    home: await createHome({
      folder: test.info().outputPath("home"),
      mode: "dark",
    }),
    mode: "dark",
    plugin: path.join(import.meta.dirname, "../../plugin"),
    window: { height: 40, width: 120 },
  });

  try {
    await terminal.submit("/timeline");
    await terminal.getByText("No tool calls yet.").first().wait();
  } finally {
    await terminal.closeQuiet();
  }
});
