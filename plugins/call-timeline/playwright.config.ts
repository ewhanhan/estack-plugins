import path from "node:path";

import { defineConfig } from "@playwright/test";

import { MOD } from "./test/mod.ts";

const { BASELINE } = process.env;

const PICTURES =
  BASELINE === undefined
    ? "{testDir}/__snapshots__"
    : path.resolve(import.meta.dirname, "test/out/baselines", BASELINE);

const SESSIONS = {
  outputDir: "test/out/e2e/results",
  testDir: "test/e2e",
  timeout: 90_000,
};

export default defineConfig({
  forbidOnly: true,
  fullyParallel: true,
  projects: [
    {
      expect: {
        timeout: 20_000,
        toHaveScreenshot: {
          pathTemplate: `${PICTURES}/{arg}{ext}`,
          scale: "device",
          threshold: 0,
        },
      },
      name: "visual",
      outputDir: "test/out/visual/results",
      testDir: "test/visual",
    },
    { ...SESSIONS, name: "sessions", testIgnore: "pictures.test.ts" },
    { ...SESSIONS, name: "drawings", testMatch: "*.setup.ts" },
    {
      ...SESSIONS,
      dependencies: ["drawings"],
      name: "pictures",
      testMatch: "pictures.test.ts",
    },
  ],
  reporter: [
    ["line"],
    ["html", { open: "never", outputFolder: "test/out/report" }],
    ["../../packages/mod-testing/src/pictures/overview.ts", { mod: MOD }],
  ],
  snapshotPathTemplate: "{testDir}/__snapshots__/{arg}{ext}",
  testMatch: "*.test.ts",
  updateSnapshots: "none",
});
