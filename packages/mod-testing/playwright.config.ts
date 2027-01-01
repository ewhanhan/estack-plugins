import { defineConfig } from "@playwright/test";

export default defineConfig({
  forbidOnly: true,
  fullyParallel: true,
  outputDir: "out",
  reporter: "line",
  testDir: "src/pictures",
  testMatch: "*.test.ts",
});
