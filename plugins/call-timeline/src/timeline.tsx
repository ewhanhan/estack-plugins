import { read, update } from "claude-code";
import type { On } from "claude-code";

import { stopOrphans } from "./calls.ts";
import { explainCall } from "./explain.ts";
import { findFlight } from "./flights.ts";
import { goToEnd, goToToggled, hasMoved } from "./follow.ts";
import type { Place } from "./follow.ts";
import type { Layout } from "./layout.ts";
import { PANE } from "./pane-keys.ts";
import { FramedTimeline, Timeline } from "./pane.tsx";
import { calls, filter, flights, openedId } from "./state.ts";
import type { RecentUses } from "./uses.ts";

export type TimelineOptions = {
  readonly layout: Layout;
  readonly place: Place;
  readonly recent: RecentUses;
};

/**
 * Draws the recorded calls in the pane, and answers what the person does there. It
 * reads the list and not the calls themselves, so it doesn't matter to it how they
 * are recorded.
 *
 * The apps draw a frame around the pane, and so does the terminal when the pane is
 * above the prompt. Beside the conversation it has none, so there it gets one here.
 *
 * While a call runs, each drawing plans the next one a second later, for its duration
 * and, when it is expanded, for its output. So that ends by itself when the pane
 * closes, and goes on when a changed setting loads the mod again.
 */
export const drawTimeline = (
  on: On,
  { layout, place, recent }: TimelineOptions
) => {
  let isRedrawPlanned = false;

  on("ui.render", { component: "Pane", requestId: PANE }, async ($, e) => {
    const running = await read($, flights);
    const recorded = await read($, calls);

    const listed = stopOrphans(
      recorded,
      (id) => findFlight(running, id) !== null
    );

    if (running.length > 0 && !isRedrawPlanned) {
      isRedrawPlanned = true;
      $.clock.after(1000, () => {
        isRedrawPlanned = false;
        $.ui.invalidate("ui.render");
      });
    }

    const wantedId = await read($, openedId);
    const opened = listed.find(({ id }) => id === wantedId);

    const expanded =
      opened === undefined
        ? null
        : {
            blocks: await explainCall($, opened, {
              flight: findFlight(running, opened.id),
              recent,
            }),
            id: opened.id,
          };

    const { bodyColumns, placement, scroll } = e.props;
    const hasFrame = e.surface !== "terminal" || placement === "inline";
    const Content = hasFrame ? Timeline : FramedTimeline;

    return (
      <Content
        calls={listed}
        columns={bodyColumns}
        expanded={expanded}
        filter={await read($, filter)}
        layout={layout}
        now={await $.clock.now()}
        onFilter={async (chosen) => {
          await update($, filter, () => chosen);
          await goToEnd($, place);
        }}
        onReveal={async ({ id }) => {
          const isShown = await hasMoved(
            $.ui.scroll({ block: "center", to: { requestId: id } })
          );

          if (!isShown) {
            $.ui.toast("The conversation no longer shows that call.");
          }
        }}
        onToggle={async ({ id }) => {
          const nowOpen = await update($, openedId, (current) =>
            current === id ? null : id
          );

          await goToToggled($, place, { id, isExpanded: nowOpen === id });
        }}
        parts={$.ui.resolve(e)}
        rows={scroll.bodyRows}
      />
    );
  });
};
