import type { Register } from "claude-code";
import { z } from "zod";

import { followNewest } from "./follow.ts";
import type { Place } from "./follow.ts";
import { openTimeline } from "./opening.ts";
import { recordCalls } from "./recording.ts";
import type { Flights } from "./recording.ts";
import { drawTimeline } from "./timeline.tsx";
import type { RecentUses } from "./uses.ts";

const optionsSchema = z.object({ autoOpen: z.boolean() });

export const register: Register = (on, options) => {
  const { autoOpen } = optionsSchema.parse(options);
  const flights: Flights = new Map();
  const recent: RecentUses = new Map();
  const place: Place = { isAtEnd: true };

  recordCalls(on, flights, recent);
  followNewest(on, place);
  openTimeline(on, { opensUnasked: autoOpen, flights, place });
  drawTimeline(on, { flights, place, recent });
};
