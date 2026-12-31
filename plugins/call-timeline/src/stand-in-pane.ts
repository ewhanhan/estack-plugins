import { read, update } from "claude-code";
import type { Args, EngineInterface, On, ResultOf } from "claude-code";

import type { Call, Filter } from "../plugin/types/index.d.ts";
import { openConversation } from "./conversation.ts";
import type { Conversation } from "./conversation.ts";
import { addFlight } from "./flights.ts";
import { chooseFilter, toggleCall } from "./follow.ts";
import type { Place } from "./follow.ts";
import { callKey, CONVERSATION, entryKey, FILTER, PANE } from "./pane-keys.ts";
import {
  calls,
  filter,
  flights,
  isDismissed,
  openedId,
  readCalls,
} from "./state.ts";

const nothing = (value?: never) => ({ value });

const BODY_ROWS = 9;
const AGENTS_ROWS = 3;
const CARD_ROWS = 3;
const EXPANDED_ROWS = 7;
const CONVERSATION_ROWS = 3;

type Raised = "command.run" | "ui.close" | "ui.focus" | "ui.key" | "ui.scroll";

type Finish<E extends Raised> = (e: Args<E>) => Promise<ResultOf[E]>;

type Hook<E extends Raised> = (
  $: EngineInterface,
  e: Args<E>,
  next: Finish<E>
) => Promise<ResultOf[E]>;

type Origin = Args<"ui.scroll">["origin"];

const BY_PERSON: Origin = { kind: "person" };
const BY_MOD: Origin = { kind: "plugin", name: PANE };
const SITE = { component: "Pane", requestId: PANE } as const;
const MOVES = { down: "abovePrompt:next", up: "abovePrompt:previous" } as const;

/**
 * Stands in for Claude Code and its pane, because `claude plugin test` has no way to
 * see where a mod scrolls. The pane shows nine rows, and a call takes three, or seven
 * when it is expanded. Then the last three before its edge are the button that opens
 * another conversation. It moves the way a pane of Claude Code 2.1.358 does:
 *
 * - After the mod scrolls to the end, the pane stays there while the list grows. Any
 *   other move ends that, even when the person scrolls to the end.
 * - `/timeline` puts the focus on the newest call, after the mod scrolled. Without calls
 *   there is nothing to focus.
 * - The filter is above the part that scrolls. So the focus can go there while the pane
 *   stays at the end. But when the mod scrolls to the filter, that ends it, although
 *   nothing moves.
 * - A click leaves the keyboard in the prompt box, and then the mod can't move the focus.
 * - While there is more than fits, the up and down keys scroll, unless the mod says
 *   otherwise.
 * - With a subagent on screen, a list of the agents takes three rows from the pane. The
 *   first row in view stays the same, so what is at the end goes out of view.
 *
 * `readMore` gives the lines out of view, as the pane says it: `↑ 3 more · ↓ 6 more`.
 */
export const createPane = async (register: (on: On, place: Place) => void) => {
  const hooks: { [E in Raised]?: Hook<E> } = {};
  const running = new Set<Raised>();
  const place: Place = { isAtEnd: true };
  let focused: string | null = null;
  let hasKeyboard = false;
  let position: number | "end" = 0;
  let bodyRows = BODY_ROWS;

  const layOut = async () => {
    const expandedId = await read($, openedId);
    const { shown } = await readCalls($);
    let rows = 0;

    const entries = shown.map(({ id }) => {
      const isExpanded = id === expandedId;
      const top = rows;
      rows += isExpanded ? EXPANDED_ROWS : CARD_ROWS;

      return {
        id,
        areas: [
          { key: callKey(id, isExpanded), rows: 1, top: top + 1 },
          { key: entryKey(id, isExpanded), rows: rows - top, top },
          ...(isExpanded
            ? [
                {
                  key: CONVERSATION,
                  rows: CONVERSATION_ROWS,
                  top: rows - 1 - CONVERSATION_ROWS,
                },
              ]
            : []),
        ],
        buttonKey: callKey(id, isExpanded),
      };
    });

    const end = Math.max(0, rows - bodyRows);
    const offset = position === "end" ? end : Math.min(position, end);

    return { end, entries, offset, rows };
  };

  const raise = async <E extends Raised>(
    event: E,
    e: Args<E>,
    finish: Finish<E>
  ) => {
    const hook = hooks[event];

    if (hook === undefined || running.has(event)) {
      return await finish(e);
    }

    running.add(event);
    const result = await hook($, e, finish);
    running.delete(event);

    return result;
  };

  const scroll = async (to: number | "end", origin: Origin) => {
    const { end, offset, rows } = await layOut();
    const wanted = to === "end" ? end : Math.max(0, Math.min(to, end));

    return await raise(
      "ui.scroll",
      {
        ...SITE,
        origin,
        bodyRows,
        by: wanted - offset,
        contentRows: rows,
        offset: wanted,
      },
      async () => {
        position = to === "end" ? to : wanted;

        return await Promise.resolve({});
      }
    );
  };

  const reveal = async (key: string) => {
    const { entries, offset } = await layOut();

    if (key === FILTER) {
      return await scroll(offset, BY_MOD);
    }

    const area = entries
      .flatMap(({ areas }) => areas)
      .find((one) => one.key === key);

    if (area === undefined) {
      return { deny: `Nothing in the pane has the key ${key}.` };
    }

    const lowest = area.top + area.rows - bodyRows;

    return await scroll(Math.min(area.top, Math.max(offset, lowest)), BY_MOD);
  };

  const focus = async (element: string, origin: Origin) =>
    await raise(
      "ui.focus",
      { ...SITE, element, origin, plugin: PANE },
      async () => {
        if (element !== FILTER) {
          const { offset } = await layOut();
          position = offset;
        }

        focused = element;

        return {};
      }
    );

  const ui: Pick<EngineInterface["ui"], "focus" | "open" | "scroll" | "view"> =
    {
      focus: async ({ key }) =>
        hasKeyboard
          ? await focus(key, BY_MOD)
          : { deny: "The prompt box has the keyboard." },
      open: async () => await Promise.resolve({ isPlaced: true }),
      scroll: async ({ to }) => {
        if (to === "end" || to === "start") {
          return await scroll(to === "end" ? to : 0, BY_MOD);
        }

        return "key" in to
          ? await reveal(to.key)
          : { deny: "The stand-in has no conversation." };
      },
      view: async ({ agentId }) => {
        const { offset } = await layOut();
        position = offset;
        bodyRows = agentId === undefined ? BODY_ROWS : BODY_ROWS - AGENTS_ROWS;

        return {};
      },
    };

  // SAFETY: The hooks under test call nothing else. Another call fails the test.
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- See above.
  const $ = { ui } as EngineInterface;

  const on = <E extends Raised>(
    event: E,
    _matcher: Partial<Args<E>>,
    hook: Hook<E>
  ) => {
    Object.assign(hooks, { [event]: hook });
  };

  // SAFETY: The mod names a matcher for each event that the stand-in raises.
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- See above.
  register(on as On, place);
  await update($, calls, () => []);
  await update($, filter, () => "all");
  await update($, flights, () => []);
  await update($, isDismissed, () => false);
  await update($, openedId, () => null);

  const focusCall = async (index: number) => {
    const { entries } = await layOut();
    const key = entries[index]?.buttonKey;

    if (key !== undefined) {
      await focus(key, BY_PERSON);
    }
  };

  const findFocused = async () => {
    const { entries } = await layOut();

    return entries.findIndex(({ buttonKey }) => buttonKey === focused);
  };

  const scrollBy = async (rows: number) => {
    const { offset } = await layOut();
    await scroll(offset + rows, BY_PERSON);
  };

  return {
    scrollBy,
    close: async (origin: Args<"ui.close">["origin"]) => {
      await raise(
        "ui.close",
        { id: PANE, origin },
        async () => await Promise.resolve(nothing())
      );
    },
    staysClosed: async () => await read($, isDismissed),
    addCalls: async (...added: readonly Call[]) => {
      await update($, calls, (listed) => [...listed, ...added]);
    },
    addRunningCall: async (call: Call) => {
      await update($, flights, (all) =>
        addFlight(all, { agentId: null, id: call.id })
      );
      await update($, calls, (listed) => [...listed, call]);
    },
    chooseFilter: async (chosen: Filter) => {
      await chooseFilter($, place, chosen);
    },
    open: async (conversation: Conversation) => {
      await openConversation($, conversation);
    },
    openFilter: async () => {
      await focus(FILTER, BY_PERSON);
    },
    pressEscape: () => {
      hasKeyboard = false;
    },
    pressArrow: async (key: "down" | "up") => {
      const step = key === "down" ? 1 : -1;
      const { end } = await layOut();
      const name = key === "down" ? "Down" : "Up";

      await raise(
        "ui.key",
        {
          ...SITE,
          key,
          action: end === 0 ? MOVES[key] : `pane:scroll${name}`,
        },
        async ({ action }) => {
          await (action === MOVES[key]
            ? focusCall((await findFocused()) + step)
            : scrollBy(step));

          return {};
        }
      );
    },
    readFocusedId: async () => {
      const { entries } = await layOut();

      return entries[await findFocused()]?.id;
    },
    readMore: async () => {
      const { end, offset } = await layOut();

      return { above: offset, below: end - offset };
    },
    runTimeline: async () => {
      await raise(
        "command.run",
        {
          args: "",
          command: "timeline",
          origin: { kind: "composer" },
          presentation: { columns: 160, isFullscreen: true },
        },
        async () => await Promise.resolve({})
      );
      hasKeyboard = true;
      const { entries } = await layOut();
      await focusCall(entries.length - 1);
    },
    toggle: async (id: string) => {
      await toggleCall($, place, id);
    },
  };
};
