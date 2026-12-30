import { read, update } from "claude-code";
import type { EngineInterface, On, Timer } from "claude-code";

import type { Call } from "../plugin/types/index.d.ts";
import { note, output } from "./blocks.ts";
import { FILTERS, isFilter, stopOrphans } from "./calls.ts";
import { findLayout, LAYOUTS, readLayout, saveLayout } from "./layout.ts";
import { readLiveOutput } from "./live-output.ts";
import { callKey, expandedKey } from "./pane-call.tsx";
import { FramedTimeline, Timeline } from "./pane.tsx";
import type { Flights } from "./recording.ts";
import { calls, filter, isDismissed, openedId } from "./state.ts";
import { findTool } from "./tools.ts";
import { findUse } from "./uses.ts";
import type { RecentUses } from "./uses.ts";

const PANE = "call-timeline";
const CALLS = { key: "calls", plugin: "call-timeline" } as const;

const MOVES_INSTEAD_OF_SCROLLS: ReadonlyMap<string, string> = new Map([
  ["pane:scrollDown", "abovePrompt:next"],
  ["pane:scrollUp", "abovePrompt:previous"],
]);

type Ticker = { timer: Timer | null };

const redrawEachSecond = (
  $: EngineInterface,
  ticker: Ticker,
  flights: Flights
) => {
  ticker.timer ??= $.clock.every(1000, () => {
    if (flights.size === 0) {
      ticker.timer?.cancel();
      ticker.timer = null;
    }

    $.ui.invalidate("ui.render");
  });
};

const hasMoved = async (move: Promise<{ readonly deny?: string }>) => {
  try {
    const { deny } = await move;

    return deny === undefined;
  } catch {
    return false;
  }
};

const followEnd = async ($: EngineInterface) => {
  await hasMoved($.ui.scroll({ in: PANE, to: "end" }));
};

const findNewest = async ($: EngineInterface) => {
  const { test } = FILTERS[await read($, filter)];
  const recorded = await read($, calls);
  const id = recorded.findLast(test)?.id ?? null;

  return { id, isExpanded: id === (await read($, openedId)) };
};

const openPane = async ($: EngineInterface, focus: { focus?: true }) => {
  const opened = await $.ui.open({ id: PANE, title: "Timeline", ...focus });
  await followEnd($);

  return opened;
};

const openUnasked = async ($: EngineInterface) => {
  const panes = await $.ui.panes();
  const isOpen = panes.some(({ id }) => id === PANE);

  if (!isOpen && !(await read($, isDismissed))) {
    await openPane($, {});
  }
};

const explainCall = async (
  $: EngineInterface,
  call: Call,
  flights: Flights,
  recent: RecentUses
) => {
  const use = await findUse($, recent, call);

  if (use === null) {
    return [note("This call is no longer in the conversation.")];
  }

  const blocks = findTool(call.tool).explain(use);
  const shell = flights.get(call.id)?.shell ?? null;

  if (shell === null) {
    return blocks;
  }

  const live = await readLiveOutput($, shell);

  return live === null
    ? [...blocks, note("The output appears when the command finishes.")]
    : [...blocks, ...output(live)];
};

export type TimelineOptions = {
  readonly flights: Flights;
  /** Whether the pane opens by itself, where it fits beside the conversation. */
  readonly opensUnasked: boolean;
  readonly recent: RecentUses;
};

/**
 * Shows the recorded calls in a pane. Closing it keeps it closed until the person
 * runs `/timeline`. It follows the list and not the calls themselves, so it doesn't
 * matter to it how they are recorded.
 *
 * It stays at the newest call until the person expands a call, scrolls away or goes
 * to an older one, and does so again when they are back at the newest. The up and
 * down keys go from call to call, also when there are more than fit, where Claude
 * Code would scroll. Where the pane can't be moved, the rest still works.
 *
 * Claude Code puts the focus on the newest call when the pane opens, after it was
 * scrolled to the end. That stops it from following, so each move of the focus to
 * the newest call makes it follow again.
 *
 * Expanding a call puts the focus on it again. Claude Code keeps the focus at its
 * place in the list, and that changes when an expanded call above it collapses.
 *
 * The apps draw a frame around the pane, and so does the terminal when the pane is
 * above the prompt. Beside the conversation it has none, so there it gets one here.
 *
 * While a call runs, the pane is drawn again each second, for its duration and,
 * when it is expanded, for its output.
 */
export const showTimeline = (
  on: On,
  { flights, opensUnasked, recent }: TimelineOptions
) => {
  const ticker: Ticker = { timer: null };
  let canDock = false;
  let isAtEnd = true;

  on("session.start", async ($, e, next) => {
    await $.command.register({
      name: "timeline",
      argumentHint: `[${LAYOUTS.join("|")}]`,
      description: "Show the tool calls of this conversation",
      immediate: true,
    });

    return await next(e);
  });

  on("command.run", { command: "timeline" }, async ($, { args }) => {
    const wanted = args.trim();
    const layout = findLayout(wanted);

    if (layout !== null) {
      await saveLayout($, layout);
      $.ui.invalidate("ui.render");
    } else if (wanted !== "") {
      return {
        isTextDisplayOnly: true,
        text: `The timeline has no layout "${wanted}". It has: ${LAYOUTS.join(", ")}.`,
      };
    }

    await update($, isDismissed, () => false);
    const opened = await openPane($, { focus: true });

    return opened.isPlaced
      ? {}
      : {
          isTextDisplayOnly: true,
          text: `The timeline can't be shown: ${opened.reason}`,
        };
  });

  on("state.set", CALLS, async ($, e, next) => {
    const written = await next(e);

    if (flights.size > 0) {
      redrawEachSecond($, ticker, flights);

      if (opensUnasked && canDock) {
        await openUnasked($);
      }
    }

    return written;
  });

  on("ui.close", { id: PANE }, async ($, e, next) => {
    if (e.origin.kind === "person") {
      await update($, isDismissed, () => true);
    }

    return await next(e);
  });

  on("ui.scroll", { requestId: PANE }, async ($, e, next) => {
    const scrolled = await next(e);

    if (e.origin.kind === "person") {
      isAtEnd = e.offset + e.bodyRows >= e.contentRows;

      if (isAtEnd) {
        await followEnd($);
      }
    }

    return scrolled;
  });

  on("ui.focus", { requestId: PANE }, async ($, e, next) => {
    const moved = await next(e);

    if (e.element !== undefined) {
      const { id, isExpanded } = await findNewest($);
      isAtEnd = id !== null && e.element === callKey(id, isExpanded);
      await hasMoved($.ui.scroll({ in: PANE, to: { key: e.element } }));

      if (isAtEnd && !isExpanded) {
        await followEnd($);
      }
    }

    return moved;
  });

  on("ui.key", { component: "Pane", requestId: PANE }, async (_$, e, next) => {
    const action = MOVES_INSTEAD_OF_SCROLLS.get(e.action ?? "");

    return await next(action === undefined ? e : { ...e, action });
  });

  on("ui.render", { component: "AbovePrompt" }, async (_$, e, next) => {
    canDock = e.viewport?.isFullscreen === true;

    return await next(e);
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
            blocks: await explainCall($, opened, flights, recent),
            id: opened.id,
          };

    const { bodyColumns, placement, scroll } = e.props;
    const isFramed = e.surface !== "terminal" || placement === "inline";
    const Content = isFramed ? Timeline : FramedTimeline;

    return (
      <Content
        calls={listed}
        columns={bodyColumns}
        expanded={expanded}
        filter={await read($, filter)}
        layout={await readLayout($)}
        now={await $.clock.now()}
        onFilter={async (value) => {
          if (isFilter(value)) {
            await update($, filter, () => value);
            isAtEnd = true;
            await followEnd($);
          }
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

          const isExpanded = nowOpen === id;

          if (isExpanded) {
            await hasMoved(
              $.ui.scroll({ in: PANE, to: { key: expandedKey(id) } })
            );
          } else if (isAtEnd) {
            await followEnd($);
          }

          await hasMoved(
            $.ui.focus({ key: callKey(id, isExpanded), requestId: PANE })
          );
        }}
        parts={$.ui.resolve(e)}
        rows={scroll.bodyRows}
      />
    );
  });
};
