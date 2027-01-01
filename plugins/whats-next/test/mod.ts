import path from "node:path";

import type { Mod } from "@estack/mod-testing";

/** What's next, as the drivers know it. */
export const MOD: Mod = {
  name: "whats-next",
  root: path.join(import.meta.dirname, ".."),
  site: { component: "AbovePrompt" },
};
