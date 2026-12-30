import { atom, read, update } from "claude-code";
import type {
  EngineInterface,
  ModelCompleteResult,
  Register,
} from "claude-code";

import type { Row } from "../plugin/types/index.d.ts";
import { drawAppRow } from "./app-row.tsx";
import { isAttendedAfter } from "./attendance.ts";
import type { Actions } from "./row-parts.ts";
import { readSettings } from "./settings.ts";
import { parseSuggestions, requestSuggestions } from "./suggestions.ts";
import type { Count } from "./suggestions.ts";
import { drawTerminalRow } from "./terminal-row.tsx";

const command = "whats-next";
const empty: Row = { isExpanded: true, suggestions: [] };

const shown = atom({ key: "row", plugin: "whats-next" }, empty, {
  // oxlint-disable-next-line anti-slop/no-shape-in-symbol-names -- Claude Code's own name for it.
  shape: "kinds",
});

const clear = async ($: EngineInterface) => {
  await update($, shown, () => empty);
};

const toggle = async ($: EngineInterface) => {
  const { isExpanded } = await update(
    $,
    shown,
    (row) => ({ ...row, isExpanded: !row.isExpanded }),
    { lasts: "transcript" }
  );

  await $.store.set("isExpanded", isExpanded);
};

const logNone = ($: EngineInterface, reason: string) => {
  $.ui.log(`No suggestions: ${reason}`, { to: "debug" });
};

const explainFailure = (
  reply: Extract<ModelCompleteResult, { isAnswered: false }>
) => {
  if (reply.reason === "api-error") {
    return `api-error (${reply.error}, status ${reply.status ?? "unknown"})`;
  }

  return reply.reason === "aborted"
    ? "the request timed out or was stopped"
    : reply.reason;
};

const explainError = (message: string) =>
  message.includes("nothing to read")
    ? "in a new, cleared or resumed conversation, Claude has to answer a prompt first"
    : message.replaceAll(/\s+/gu, " ");

const tryToSuggest = async (
  $: EngineInterface,
  count: Count,
  signal: AbortSignal
) => {
  try {
    const surfaces = await $.session.surfaces();

    if (surfaces.length === 0) {
      return "nothing here can show them";
    }

    const reply = await $.model.complete(requestSuggestions(count), { signal });
    const isExpanded = (await $.store.get("isExpanded")) !== false;

    if (signal.aborted) {
      return "the conversation moved on";
    }

    if (!reply.isAnswered) {
      return explainFailure(reply);
    }

    const suggestions = parseSuggestions(reply.text, count);

    await update(
      $,
      shown,
      (row) => (signal.aborted ? row : { isExpanded, suggestions }),
      { lasts: "transcript" }
    );

    return suggestions.length === 0 ? "the model had none" : null;
  } catch (error) {
    return explainError(String(error));
  }
};

const suggest = async (
  $: EngineInterface,
  count: Count,
  signal: AbortSignal
) => {
  const whyNone = await tryToSuggest($, count, signal);

  if (whyNone !== null) {
    logNone($, whyNone);
  }

  return whyNone;
};

/**
 * Asks for suggestions when Claude finishes an answer to the person, and when
 * they run `/whats-next`. The suggestions stay until the next turn starts, or
 * until the person picks one or dismisses them. A new turn, another
 * conversation and another `/whats-next` each abort the `request` before them,
 * so that a late reply is never shown. Nothing is asked for where nothing can
 * be drawn, as in `claude -p`. Where nobody is there to see it, or when the
 * `automatic` setting is off, only `/whats-next` asks.
 *
 * The row is saved with the conversation, and Claude Code swaps it when the
 * conversation changes: `/clear` starts without one, and a resume or a rewind
 * brings back the one that was there. Only a row whose last write has `lasts`
 * comes back. That is why `clear` has none, and why `session.load` must not
 * clear: it would be the last write to the conversation that is being left.
 *
 * `/whats-next` keeps the old row until the reply comes, because a request that
 * fails has nothing to put in its place.
 *
 * Claude Code's own suggestion is turned down before it is made, because it
 * would cost a second request for the same thing. That event can't start the
 * mod's request instead: it comes only in the terminal, not after the first
 * answer, and also when nobody is there. When `automatic` is off, there is no
 * second request, so that suggestion is left to the person's own setting.
 *
 * The row starts expanded. After that it opens the way the person last left it,
 * in this session or another. That choice is read again for each answer, because
 * `/clear` resets what the session keeps.
 *
 * A picked suggestion is inserted at the cursor, which keeps a draft that the
 * person has started.
 */
export const register: Register = (on, options) => {
  const { automatic: isAutomatic, suggestions: count } = readSettings(options);
  let isAttended = true;
  let request = new AbortController();

  const dropRequest = () => {
    request.abort();
    request = new AbortController();
  };

  on("prompt.submit", async (_$, e, next) => {
    isAttended = isAttendedAfter(e, isAttended);

    return await next(e);
  });

  on("turn.start", async ($, e, next) => {
    if (e.agentId === undefined) {
      dropRequest();
      await clear($);
    }

    return await next(e);
  });

  on("turn.complete", async ($, e, next) => {
    if (e.agentId === undefined) {
      if (!isAutomatic) {
        logNone($, '"Suggest after each answer" is off in /config');
      } else if (e.reason !== "answer") {
        logNone($, `the turn ended early (${e.reason})`);
      } else if (isAttended) {
        void suggest($, count, request.signal);
      } else {
        logNone($, "you didn't start this turn");
      }
    }

    return await next(e);
  });

  on("session.start", async ($, e, next) => {
    await $.command.register({
      name: command,
      description: "Suggest what to ask next",
    });

    return await next(e);
  });

  on("command.run", { command }, async ($, _e, next) => {
    dropRequest();
    const { signal } = request;
    const whyNone = await suggest($, count, signal);

    return whyNone === null || signal.aborted || next.signal.aborted
      ? {}
      : { isTextDisplayOnly: true, text: `No new suggestions: ${whyNone}` };
  });

  if (isAutomatic) {
    on("ui.offer", { kind: "suggestion" }, () => ({ isShown: false }));
  }

  on("session.load", async (_$, e, next) => {
    dropRequest();

    return await next(e);
  });

  on("ui.render", { component: "AbovePrompt" }, async ($, e, next) => {
    const row = await read($, shown);
    const { hasSurvey, view } = e.props;

    if (
      row.suggestions.length === 0 ||
      hasSurvey ||
      view.agentId !== undefined
    ) {
      return await next(e);
    }

    const actions: Actions = {
      dismiss: async () => {
        await clear($);
      },
      pick: async (text) => {
        const { isFilled } = await $.prompt.fill({ mode: "insert", text });

        if (isFilled) {
          await clear($);
        } else {
          $.ui.toast("The prompt box didn't take that suggestion. Try again.");
        }
      },
      toggle: async () => {
        await toggle($);
      },
    };

    const parts = $.ui.resolve(e);

    return e.surface === "terminal"
      ? drawTerminalRow(parts, e.props, row, actions)
      : drawAppRow(parts, row, actions);
  });
};
