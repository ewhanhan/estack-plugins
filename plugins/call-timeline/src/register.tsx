import type { Register } from "claude-code";

import { followNewest } from "./follow.ts";
import type { Place } from "./follow.ts";
import { openTimeline } from "./opening.ts";
import { recordCalls } from "./recording.ts";
import { readSettings } from "./settings.ts";
import { drawTimeline } from "./timeline.tsx";
import type { RecentUses } from "./uses.ts";

export const register: Register = (on, options) => {
  const { autoOpen, layout } = readSettings(options);
  const recent: RecentUses = new Map();
  const place: Place = { isAtEnd: true };

  recordCalls(on, recent);
  followNewest(on, place);
  openTimeline(on, { opensUnasked: autoOpen, place });
  drawTimeline(on, { layout, place, recent });
};
