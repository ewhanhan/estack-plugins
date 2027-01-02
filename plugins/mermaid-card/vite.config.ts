import { defineConfig } from "vite-plus";

import { packMod } from "../../tooling/pack.ts";
import { pluginTasks } from "../../tooling/tasks.ts";

const ARIMO = "node_modules/@expo-google-fonts/arimo";

export default defineConfig({
  pack: packMod({
    bundle: [/./u],
    library: {
      files: {
        "arimo-bold.ttf": `${ARIMO}/700Bold/Arimo_700Bold.ttf`,
        "arimo.ttf": `${ARIMO}/400Regular/Arimo_400Regular.ttf`,
        "resvg.wasm": "node_modules/@resvg/resvg-wasm/index_bg.wasm",
      },
      notices: { "@resvg/resvg-wasm": "src/notices/resvg-wasm.txt" },
    },
  }),
  run: { tasks: pluginTasks },
  test: { include: ["{src,test}/**/*.test.ts"] },
});
