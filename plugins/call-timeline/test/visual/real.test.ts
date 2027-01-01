import path from "node:path";

import { createHome, startClaude } from "@estack/mod-testing";
import { readLines, readTree } from "@estack/mod-testing/pictures";
import { expect } from "@playwright/test";

import type { View } from "../../plugin/test/views.ts";
import { test } from "../fixtures/picture.fixture.ts";

const DESKTOP: View = {
  app: "desktop",
  columns: 53,
  placement: "dock",
  rows: 40,
  window: { height: 800, width: 480 },
};

const SIDEBAR: View = {
  app: "vscode",
  columns: 29,
  placement: "inline",
  rows: 12,
  window: { height: 1600, width: 299 },
};

const REAL = path.join(import.meta.dirname, "real");

test.describe("as in a screenshot of the real app", () => {
  test("the desktop app draws cards of 46 pixels, right below each other", async ({
    showDrawing,
  }) => {
    const tree = await readTree(path.join(REAL, "desktop.json"));
    const { site } = await showDrawing({ tree, view: DESKTOP }, "light");
    const cards = site.getByRole("button");
    const first = await cards.nth(0).boundingBox();
    const second = await cards.nth(1).boundingBox();

    expect(first).toMatchObject({ height: 46 });
    expect(second).toMatchObject({ height: 46, y: (first?.y ?? 0) + 46 });
  });

  test("VS Code breaks a long command at the same words", async ({
    showDrawing,
  }) => {
    const tree = await readTree(path.join(REAL, "vscode.json"));
    const { site } = await showDrawing({ tree, view: SIDEBAR }, "dark");
    const buttons = site.getByRole("button");
    const lines = await readLines(buttons.nth(1));
    const reveal = await buttons.nth(2).boundingBox();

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
