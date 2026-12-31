import { defineConfig } from "vite-plus";

import { packMod } from "../../tooling/pack.ts";
import { pluginTasks } from "../../tooling/tasks.ts";

export default defineConfig({
  pack: packMod({ bundle: [/^zod/u] }),
  run: { tasks: pluginTasks },
  test: {
    alias: { "claude-code": `${import.meta.dirname}/src/stand-in-state.ts` },
    include: ["src/**/*.test.ts"],
  },
});
