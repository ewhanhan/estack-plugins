import { VIEWS } from "../../plugin/test/views.ts";
import type { View } from "../../plugin/test/views.ts";
import { callKey, entryKey } from "../../src/pane-keys.ts";
import type { App, AppView, Surface } from "../helpers/session/app.ts";
import { nameCall, NEXT_TURN } from "../helpers/session/calls.ts";
import type { Call } from "../helpers/session/calls.ts";
import type { CallDrawing } from "../helpers/session/drawings.ts";
import { hasDetails, outline, readLine } from "../helpers/session/outline.ts";
import { findPart, listParts } from "../helpers/session/parts.ts";
import { readWhenStill } from "../helpers/session/wait.ts";
import { waitUntil } from "../helpers/wait-until.ts";

const HAS_ENDED = /^[✓✗⊘]/u;
const COLLAPSED = callKey("", false);

type StartApp = (view: AppView, args?: readonly string[]) => Promise<App>;

const isIn =
  (surface: Surface) =>
  (view: View): view is AppView =>
    view.app === surface;

/**
 * Starts an app and opens the timeline in it, in the widest window of
 * `plugin/test/views.ts`, where calls are cut off the least.
 */
export const openTimeline = async (
  startApp: StartApp,
  surface: Surface,
  args?: readonly string[]
) => {
  const views = VIEWS.filter(isIn(surface));
  const view = views.at(-1);

  if (view === undefined) {
    throw new Error(`plugin/test/views.ts has no view of ${surface}.`);
  }

  const app = await startApp(view, args);
  const id = await app.say("/timeline");

  const find = async (key: string) => findPart(await app.read(), key);

  const expand = async (call: Call) => {
    const key = callKey(call.id, false);

    await waitUntil(
      async () => {
        const button = await find(key);

        return HAS_ENDED.test(button?.props.label ?? "");
      },
      `${nameCall(call)} has ended`
    );

    await app.press(key);

    return await readWhenStill(async () => {
      const entry = await find(entryKey(call.id, true));

      return entry === undefined || !hasDetails(entry) ? "" : outline(entry);
    });
  };

  const collapse = async ({ id: callId }: Call) => {
    await app.press(callKey(callId, true));

    await waitUntil(async () => {
      const button = await find(callKey(callId, false));

      return button !== undefined;
    }, `${callId} is collapsed again`);
  };

  const draw = async (call: Call, each: View) =>
    ({
      id: call.id,
      tree: await app.draw(each),
      view: each,
    }) satisfies CallDrawing;

  return {
    id,
    chooseFilter: async (name: string) => {
      await app.choose("filter", name);
    },
    close: app.close,
    countCalls: async () => {
      const pane = await app.read();

      return listParts(pane).filter(({ props }) =>
        (props.key ?? "").startsWith(COLLAPSED)
      ).length;
    },
    drawCall: async (call: Call) => {
      await expand(call);

      const drawings = await Promise.all(
        views.map(async (each) => await draw(call, each))
      );

      await collapse(call);

      return drawings;
    },
    readCall: async (call: Call) => {
      const text = await expand(call);
      await collapse(call);

      return text;
    },
    readLine: async ({ id: callId }: Call) => {
      const button = await find(callKey(callId, false));

      return button === undefined ? "" : readLine(button);
    },
    takeTurn: async () => {
      await app.say(NEXT_TURN);
    },
  };
};
