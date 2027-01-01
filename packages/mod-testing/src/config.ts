import path from "node:path";

import { defineConfig } from "@playwright/test";

import type { Mod } from "./mod.ts";

const OVERVIEW = path.join(import.meta.dirname, "pictures/overview.ts");

/**
 * The settings of Playwright for the tests of a mod: its sessions in `test/e2e`, and its
 * pictures in `test/visual`. What they leave is in `test/out`. To add to them, give them to
 * `defineConfig` first, and then yours. A project with the same name adds to the one here.
 *
 * A picture or a text that nobody has approved fails, also when there is none yet. In a
 * picture, no pixel may differ. Set `BASELINE` to compare with other pictures than the
 * approved ones: to the name of a folder in `test/out/baselines`, or to a whole path.
 */
export const createModConfig = (mod: Mod) => {
  const { BASELINE } = process.env;
  const out = path.join(mod.root, "test/out");

  const pictures =
    BASELINE === undefined
      ? "{testDir}/__snapshots__"
      : path.resolve(out, "baselines", BASELINE);

  return defineConfig({
    expect: { timeout: 10_000 },
    forbidOnly: true,
    fullyParallel: true,
    projects: [
      {
        name: "sessions",
        outputDir: path.join(out, "e2e/results"),
        testDir: path.join(mod.root, "test/e2e"),
      },
      {
        expect: {
          timeout: 20_000,
          toHaveScreenshot: {
            pathTemplate: `${pictures}/{arg}{ext}`,
            scale: "device",
            threshold: 0,
          },
        },
        name: "visual",
        outputDir: path.join(out, "visual/results"),
        testDir: path.join(mod.root, "test/visual"),
      },
    ],
    reporter: [
      ["line"],
      ["html", { open: "never", outputFolder: path.join(out, "report") }],
      [OVERVIEW, { mod }],
    ],
    snapshotPathTemplate: "{testDir}/__snapshots__/{arg}{ext}",
    testMatch: "*.test.ts",
    updateSnapshots: "none",
  });
};
