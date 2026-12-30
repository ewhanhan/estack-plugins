import type { Register } from "claude-code";
import { z } from "zod";

import { recordCalls } from "./recording.ts";
import type { Flights } from "./recording.ts";
import { showTimeline } from "./timeline.tsx";
import type { RecentUses } from "./uses.ts";

const optionsSchema = z.object({ autoOpen: z.boolean() });

export const register: Register = (on, options) => {
  const { autoOpen } = optionsSchema.parse(options);
  const flights: Flights = new Map();
  const recent: RecentUses = new Map();

  recordCalls(on, flights, recent);
  showTimeline(on, { opensUnasked: autoOpen, flights, recent });
};
