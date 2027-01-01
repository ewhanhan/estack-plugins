import { defineConfig } from "@playwright/test";

export default defineConfig({
  expect: { timeout: 10_000 },
  forbidOnly: true,
  fullyParallel: true,
  outputDir: "test/out/results",
  reporter: [
    ["list"],
    ["html", { open: "never", outputFolder: "test/out/report" }],
  ],
  testDir: "test/e2e",
  testMatch: "*.test.ts",
});
