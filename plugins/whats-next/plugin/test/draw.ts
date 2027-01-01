import type { Drawing } from "@estack/mod-testing/drawing";
import { test } from "claude-code/testing";

import { CASES } from "./cases.ts";
import { VIEWS } from "./views.ts";
import {
  answerOnce,
  createWorld,
  mountRow,
  replyWith,
  SECOND,
  startNext,
} from "./world.ts";

declare const console: { readonly log: (line: string) => void };

const DARK = ["dark"] as const;
const MODEL_SECONDS = 5;

/* oxlint-disable no-await-in-loop -- The row is drawn in one app at a time. */
for (const {
  isOnTheWay = false,
  isExpanded = true,
  modes = DARK,
  name,
  suggestions,
} of CASES) {
  test(name, async ($, on) => {
    const { clock, world } = createWorld(on, {
      modelReply: replyWith(...suggestions),
      saved: new Map([["isExpanded", isExpanded]]),
    });

    await answerOnce($);
    await clock.settle();
    world.modelDelaySeconds = MODEL_SECONDS;
    const next = isOnTheWay ? startNext($) : Promise.resolve();
    await clock.settle();

    for (const view of VIEWS) {
      const { app, columns, rows } = view;
      const row = await mountRow($, app, { columns, rows });
      const tree = await row.drawn();
      const drawing: Drawing = { modes, tree, view, name: [name] };

      console.log(`DRAWING ${JSON.stringify(drawing)}`);
      await row.unmount();
    }

    await clock.advance(MODEL_SECONDS * SECOND);
    await next;
  });
}
