import { atom, read, update } from "claude-code";
import type {
  EngineInterface,
  ModelCompleteResult,
  Register,
  RenderInput,
  RenderSurface,
} from "claude-code";

import type { Row } from "../plugin/types/index.d.ts";
import { drawAppRow } from "./app-row.tsx";
import { isAttendedAfter } from "./attendance.ts";
import { findClicked, isClickLayer } from "./card-click.tsx";
import { drawProgress, drawSpinner, drawStillLine } from "./loading.tsx";
import type { Actions, Content, FilledRow } from "./row-parts.ts";
import { readSettings } from "./settings.ts";
import { parseSuggestions, requestSuggestions } from "./suggestions.ts";
import type { Count } from "./suggestions.ts";
import { drawTerminalRow } from "./terminal-row.tsx";

// oxlint-disable-next-line sonarjs/no-duplicate-string -- Claude Code reads the name in an atom from the source, so it has to be written out there.
const command = "whats-next";
const empty: Row = { isExpanded: true, suggestions: [] };

const shown = atom({ key: "row", plugin: "whats-next" }, empty, {
  // oxlint-disable-next-line anti-slop/no-shape-in-symbol-names -- Claude Code's own name for it.
  shape: "kinds",
});

const suggesting = atom({ key: "isSuggesting", plugin: "whats-next" }, false);

const setSuggesting = async (
  $: EngineInterface,
  isSuggesting: boolean,
  signal?: AbortSignal
) => {
  await update($, suggesting, (current) =>
    signal?.aborted === true ? current : isSuggesting
  );
};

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

const pick = async ($: EngineInterface, text: string) => {
  const { isFilled } = await $.prompt.fill({ mode: "insert", text });

  if (isFilled) {
    await clear($);
  } else {
    $.ui.toast("The prompt box didn't take that suggestion. Try again.");
  }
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

const askModel = async (
  $: EngineInterface,
  count: Count,
  signal: AbortSignal
) => {
  await setSuggesting($, true, signal);

  try {
    const reply = await $.model.complete(requestSuggestions(count), { signal });
    const isExpanded = (await $.store.get("isExpanded")) !== false;

    if (signal.aborted) {
      return String(signal.reason);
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
  } finally {
    await setSuggesting($, false, signal);
  }
};

const tryToSuggest = async (
  $: EngineInterface,
  count: Count,
  signal: AbortSignal
) => {
  try {
    const surfaces = await $.session.surfaces();

    return surfaces.length === 0
      ? "nothing here can show them"
      : await askModel($, count, signal);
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

const drawLoading = async (
  $: EngineInterface,
  e: RenderInput<"AbovePrompt">
) => {
  if (e.surface === "mobile") {
    return drawProgress($.ui.resolve(e));
  }

  if (e.surface === "vscode") {
    return drawStillLine($.ui.resolve(e));
  }

  const { isScreenReader } = await $.session.info();

  return isScreenReader === true
    ? drawStillLine($.ui.resolve(e))
    : drawSpinner($.ui.resolve(e));
};

const hasSuggestions = (row: Row): row is FilledRow =>
  row.suggestions.length > 0;

const readContent = async (
  $: EngineInterface,
  e: RenderInput<"AbovePrompt">
) => {
  const row = await read($, shown);
  const isSuggesting = await read($, suggesting);

  if (!isSuggesting || e.props.isWorking) {
    return hasSuggestions(row)
      ? ({ row, state: "ready" } satisfies Content)
      : null;
  }

  const loading = await drawLoading($, e);

  return hasSuggestions(row)
    ? ({ loading, row, state: "refreshing" } satisfies Content)
    : ({ loading, state: "waiting" } satisfies Content);
};

const resolveParts = (
  $: EngineInterface,
  e: RenderInput<"AbovePrompt">,
  failedLayers: ReadonlySet<RenderSurface>
) =>
  (e.surface === "terminal" || e.surface === "desktop") &&
  !failedLayers.has(e.surface)
    ? $.ui.resolve(e)
    : { ...$.ui.resolve(e), Client: null };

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
 * While the model is asked, a spinner stands where the heading goes, except while
 * Claude Code shows its own, as it does during `/whats-next`. That isn't
 * saved with the row, or a resume could bring back a spinner that never ends. A
 * request turns it off when it is done, but not once it was aborted, so that an
 * old request can't turn off the spinner of the next one. Whoever aborts one
 * without starting another turns it off instead.
 * `session.start` turns it off too, because it also comes after the mod was
 * loaded again, when what the session keeps is still there but the request isn't.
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
 *
 * A click on a card comes as a `ui.message`, which names only the layer that was
 * clicked. So the suggestion is looked up in the row that is there by then. Which
 * apps get such a layer is decided by their name: in VS Code and on phones,
 * Claude Code hands out a `Client` as well, but it draws an empty Box.
 *
 * A layer that failed would still cover the name and take its clicks. All layers
 * run the same file, so an app where one failed gets none at all until the mod is
 * loaded again. Claude Code draws the row again by itself after a `ui.fault`.
 */
export const register: Register = (on, options) => {
  const { automatic: isAutomatic, suggestions: count } = readSettings(options);
  let isAttended = true;
  let request = new AbortController();
  const failedLayers = new Set<RenderSurface>();

  const dropRequest = (why = "the conversation moved on") => {
    request.abort(why);
    request = new AbortController();
  };

  on("prompt.submit", async (_$, e, next) => {
    isAttended = isAttendedAfter(e, isAttended);

    return await next(e);
  });

  on("turn.start", async ($, e, next) => {
    if (e.agentId === undefined) {
      dropRequest();
      await setSuggesting($, false);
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
    await setSuggesting($, false);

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

  on("session.load", async ($, e, next) => {
    dropRequest();
    await setSuggesting($, false);

    return await next(e);
  });

  on("ui.render", { component: "AbovePrompt" }, async ($, e, next) => {
    const { hasSurvey, view } = e.props;
    const content = await readContent($, e);

    if (content === null || hasSurvey || view.agentId !== undefined) {
      return await next(e);
    }

    const actions: Actions = {
      dismiss: async () => {
        dropRequest("you dismissed them");
        await setSuggesting($, false);
        await clear($);
      },
      pick: async (text) => {
        await pick($, text);
      },
      toggle: async () => {
        await toggle($);
      },
    };

    const parts = resolveParts($, e, failedLayers);

    return e.surface === "terminal"
      ? drawTerminalRow(parts, e.props, content, actions)
      : drawAppRow(parts, e.surface, content, actions);
  });

  on("ui.fault", async (_$, e, next) => {
    if (isClickLayer(e.element)) {
      failedLayers.add(e.surface);
    }

    return await next(e);
  });

  on("ui.message", async ($, e, next) => {
    const { suggestions } = await read($, shown);
    const clicked = findClicked(suggestions, e.element);

    if (clicked !== undefined) {
      await pick($, clicked.prompt);
    }

    return await next(e);
  });
};
