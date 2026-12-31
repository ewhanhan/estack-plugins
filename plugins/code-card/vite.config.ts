import { defineConfig } from "vite-plus";

import { packMod } from "../../tooling/pack.ts";
import { pluginTasks } from "../../tooling/tasks.ts";

export default defineConfig({
  pack: packMod({ bundle: [/^(?:unbash|zod)/u] }),
  run: { tasks: pluginTasks },
  test: { include: ["src/**/*.test.ts"] },
});
