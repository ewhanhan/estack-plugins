import { read, update } from "claude-code";
import type { On, Timer } from "claude-code";

import { stopOrphans } from "./calls.ts";
import { explainCall } from "./explain.ts";
import type { Sources } from "./explain.ts";
import { goToEnd, goToToggled, hasMoved } from "./follow.ts";
import type { Place } from "./follow.ts";
import { readLayout } from "./layout.ts";
import { PANE } from "./pane-keys.ts";
import { FramedTimeline, Timeline } from "./pane.tsx";
import { calls, CALLS, filter, openedId } from "./state.ts";

export type TimelineOptions = Sources & { readonly place: Place };

/**
 * Draws the recorded calls in the pane, and answers what the person does there. It
 * reads the list and not the calls themselves, so it doesn't matter to it how they
 * are recorded.
 *
 * The apps draw a frame around the pane, and so does the terminal when the pane is
 * above the prompt. Beside the conversation it has none, so there it gets one here.
 *
 * While a call runs, the pane is drawn again each second, for its duration and,
 * when it is expanded, for its output.
 */
export const drawTimeline = (
  on: On,
  { flights, place, recent }: TimelineOptions
) => {
  let ticker: Timer | null = null;

  on("state.set", CALLS, async ($, e, next) => {
    const written = await next(e);

    if (flights.size > 0) {
      ticker ??= $.clock.every(1000, () => {
        if (flights.size === 0) {
          ticker?.cancel();
          ticker = null;
        }

        $.ui.invalidate("ui.render");
      });
    }

    return written;
  });

  on("ui.render", { component: "Pane", requestId: PANE }, async ($, e) => {
    const recorded = await read($, calls);
    const listed = stopOrphans(recorded, (id) => flights.has(id));
    const wantedId = await read($, openedId);
    const opened = listed.find(({ id }) => id === wantedId);

    const expanded =
      opened === undefined
        ? null
        : {
            blocks: await explainCall($, opened, { flights, recent }),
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
        layout={await readLayout($)}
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
