import type { RenderElement } from "claude-code";
import { describe, expect, test } from "claude-code/testing";

import { CASES, LAYOUTS } from "./cases.ts";
import { findTooWide } from "./fit.ts";
import { createWorld, finishCalls, mountPane } from "./world.ts";

const PLACES = [
  { placement: "dock", surface: "terminal" },
  { placement: "inline", surface: "terminal" },
  { placement: "dock", surface: "desktop" },
  { placement: "inline", surface: "vscode" },
] as const;

const NARROWEST = { desktop: 20, terminal: 16, vscode: 20 };
const AROUND_CHANGES = [49, 50, 79, 80];
const LARGE_SCREEN = 200;

const TIMEOUT_MS = 20_000;

const CALL = /"key":"(?:call|expanded)-(?!entry-)/gu;

const countCalls = (drawing: RenderElement) =>
  JSON.stringify(drawing).match(CALL)?.length ?? 0;

/* oxlint-disable no-await-in-loop -- The pane is open once, and has one width at a time. */
for (const layout of LAYOUTS) {
  describe(`the pane with ${layout} fits and lists every call`, () => {
    for (const { calls, expandedId, name, play } of CASES) {
      const options = { options: { layout }, timeoutMs: TIMEOUT_MS };

      test(name, options, async ($, on) => {
        const world = createWorld(on);
        await play($, world);

        for (const [index, place] of PLACES.entries()) {
          const pane = await mountPane($, place);

          if (index === 0 && expandedId !== undefined) {
            await pane.pressCall(expandedId);
          }

          for (const columns of [
            NARROWEST[place.surface],
            ...AROUND_CHANGES,
            LARGE_SCREEN,
          ]) {
            await pane.resize({ columns, placement: place.placement });
            const drawing = await pane.drawn();

            expect({
              ...place,
              columns,
              calls: countCalls(drawing),
              tooWide: findTooWide(drawing, {
                columns,
                surface: place.surface,
              }),
            }).toEqual({ ...place, calls, columns, tooWide: [] });
          }

          await pane.unmount();
        }

        await finishCalls(world);
      });
    }
  });
}
