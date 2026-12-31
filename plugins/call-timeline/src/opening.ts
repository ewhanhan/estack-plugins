import { read, update } from "claude-code";
import type { EngineInterface, On } from "claude-code";

import { goToEnd } from "./follow.ts";
import type { Place } from "./follow.ts";
import { findLayout, LAYOUTS } from "./layout.ts";
import { PANE } from "./pane-keys.ts";
import { saveSetting } from "./settings.ts";
import { FLIGHTS, isDismissed } from "./state.ts";

const openPane = async (
  $: EngineInterface,
  place: Place,
  focus: { focus?: true }
) => {
  const opened = await $.ui.open({ id: PANE, title: "Timeline", ...focus });
  await goToEnd($, place);

  return opened;
};

const openUnasked = async ($: EngineInterface, place: Place) => {
  const panes = await $.ui.panes();
  const isOpen = panes.some(({ id }) => id === PANE);

  if (!isOpen && !(await read($, isDismissed))) {
    await openPane($, place, {});
  }
};

export type OpeningOptions = {
  /** Whether the pane opens by itself, where it fits beside the conversation. */
  readonly opensUnasked: boolean;
  readonly place: Place;
};

/**
 * Opens the pane: when the person runs `/timeline`, and by itself when a call starts.
 * Once the person closes it, it stays closed until they run `/timeline`. That holds in
 * the next conversation too, after `/clear` for example, although Claude Code empties the
 * state for it.
 */
export const openTimeline = (
  on: On,
  { opensUnasked, place }: OpeningOptions
) => {
  let canDock = false;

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
      const { deny } = await saveSetting($, "layout", layout);

      if (deny !== undefined) {
        return {
          isTextDisplayOnly: true,
          text: `The layout can't be changed: ${deny}`,
        };
      }
    } else if (wanted !== "") {
      return {
        isTextDisplayOnly: true,
        text: `The timeline has no layout "${wanted}". It has: ${LAYOUTS.join(", ")}.`,
      };
    }

    await update($, isDismissed, () => false);
    const opened = await openPane($, place, { focus: true });

    return opened.isPlaced
      ? {}
      : {
          isTextDisplayOnly: true,
          text: `The timeline can't be shown: ${opened.reason}`,
        };
  });

  on("state.set", FLIGHTS, async ($, e, next) => {
    const written = await next(e);

    if (opensUnasked && canDock && e.value.length > 0) {
      await openUnasked($, place);
    }

    return written;
  });

  on("ui.close", { id: PANE }, async ($, e, next) => {
    if (e.origin.kind === "person") {
      await update($, isDismissed, () => true);
    }

    return await next(e);
  });

  on("session.load", async ($, e, next) => {
    const wasDismissed = await read($, isDismissed);
    const loaded = await next(e);
    await update($, isDismissed, () => wasDismissed);

    return loaded;
  });

  on("ui.render", { component: "AbovePrompt" }, async (_$, e, next) => {
    canDock = e.viewport?.isFullscreen === true;

    return await next(e);
  });
};
