import path from "node:path";

import type { View } from "@estack/mod-testing/drawing";
import {
  createPictureTest,
  measureText,
  readLines,
  readTree,
} from "@estack/mod-testing/pictures";
import { expect } from "@playwright/test";

import { MOD } from "../mod.ts";

const SIDEBAR: View = {
  app: "vscode",
  columns: 28,
  rows: 12,
  window: { height: 900, width: 289 },
};

const REAL = path.join(import.meta.dirname, "real");

const test = createPictureTest(MOD);

test.describe("as in a screenshot of the real app", () => {
  test("VS Code puts Dismiss 16 pixels from the right edge of the mod", async ({
    showDrawing,
  }) => {
    const tree = await readTree(path.join(REAL, "vscode.json"));
    const { site } = await showDrawing({ tree, view: SIDEBAR }, "dark");
    const whole = await site.boundingBox();
    const dismiss = await measureText(site.getByText("Dismiss"));
    const right = (whole?.x ?? 0) + (whole?.width ?? 0);

    expect(whole).toMatchObject({ width: 255 });
    expect(right - dismiss.x - dismiss.width).toBeCloseTo(16, 0);
  });

  test("VS Code breaks a long prompt at the same words", async ({
    showDrawing,
  }) => {
    const tree = await readTree(path.join(REAL, "vscode.json"));
    const { site } = await showDrawing({ tree, view: SIDEBAR }, "dark");
    const prompt = site.getByText("Finish the dark mode switch");

    expect(await readLines(prompt)).toEqual([
      "Finish the dark mode switch: add",
      "the missing CSS, save the choice,",
      "and add the test and README",
      "entry. Then run the tests, and tell",
      "me what you couldn't check.",
    ]);
  });
});
