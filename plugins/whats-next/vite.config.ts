import { defineConfig } from "vite-plus";

import { packMod } from "../../tooling/pack.ts";
import { pluginTasks } from "../../tooling/tasks.ts";

export default defineConfig({
  pack: packMod({
    bundle: [/^wrap-ansi$/u, /^zod/u],
    entry: ["src/register.tsx", "src/click-layer.tsx", "src/spinner.tsx"],
  }),
  run: { tasks: pluginTasks },
  test: { include: ["{evals,src}/**/*.test.ts"] },
});
