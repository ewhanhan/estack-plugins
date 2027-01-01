import path from "node:path";

import type { Mod } from "@estack/mod-testing";

import { PANE } from "../src/pane-keys.ts";

/** The timeline, as the drivers know it. */
export const MOD: Mod = {
  name: "call-timeline",
  root: path.join(import.meta.dirname, ".."),
  site: { component: "Pane", id: PANE, title: "Timeline" },
};
