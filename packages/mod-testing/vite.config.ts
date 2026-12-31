import { defineConfig } from "vite-plus";

import { downloadTypes } from "../../tooling/tasks.ts";

export default defineConfig({
  run: { tasks: { types: downloadTypes("types") } },
  test: { include: ["src/**/*.test.ts"] },
});
