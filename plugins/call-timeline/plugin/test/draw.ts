import { describe, test } from "claude-code/testing";

import { CASES, LAYOUTS } from "./cases.ts";
import { storeDrawing } from "./mod-testing.js";
import { VIEWS } from "./views.ts";
import { createWorld, finishCalls, mountPane } from "./world.ts";

const [MAIN_LAYOUT] = LAYOUTS;
const DARK = ["dark"] as const;
const BOTH = ["dark", "light"] as const;

/* oxlint-disable no-await-in-loop -- The pane is open once at a time. */
for (const layout of LAYOUTS) {
  describe(layout, () => {
    for (const { alsoIn, expandedId, name, play } of CASES) {
      if (layout !== MAIN_LAYOUT && alsoIn !== "other layouts") {
        continue;
      }

      test(name, { options: { layout } }, async ($, on) => {
        const world = createWorld(on);
        await play($, world);

        for (const [index, view] of VIEWS.entries()) {
          const { app: surface, columns, placement, rows } = view;

          const pane = await mountPane($, {
            columns,
            placement,
            rows,
            surface,
          });

          if (index === 0 && expandedId !== undefined) {
            await pane.pressCall(expandedId);
          }

          storeDrawing({
            modes: alsoIn === "light mode" ? BOTH : DARK,
            name: [name, layout],
            tree: await pane.drawn(),
            view,
          });

          await pane.unmount();
        }

        await finishCalls(world);
      });
    }
  });
}
