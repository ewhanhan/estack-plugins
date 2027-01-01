import { createModConfig } from "@estack/mod-testing";
import { defineConfig } from "@playwright/test";

import { MOD } from "./test/mod.ts";

const SESSIONS = {
  outputDir: "test/out/e2e/results",
  testDir: "test/e2e",
  timeout: 90_000,
};

export default defineConfig(createModConfig(MOD), {
  projects: [
    { ...SESSIONS, name: "sessions", testIgnore: "pictures.test.ts" },
    { ...SESSIONS, name: "drawings", testMatch: "*.setup.ts" },
    {
      ...SESSIONS,
      dependencies: ["drawings"],
      name: "pictures",
      testMatch: "pictures.test.ts",
    },
  ],
});
