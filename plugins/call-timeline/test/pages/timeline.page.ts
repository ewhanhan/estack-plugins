import { VIEWS } from "../../plugin/test/views.ts";
import type { View } from "../../plugin/test/views.ts";
import { callKey, entryKey } from "../../src/pane-keys.ts";
import type { App, Surface } from "../helpers/session/app.ts";
import { nameCall, NEXT_TURN } from "../helpers/session/calls.ts";
import type { Call } from "../helpers/session/calls.ts";
import type { CallDrawing } from "../helpers/session/drawings.ts";
import { hasDetails, outline, readLine } from "../helpers/session/outline.ts";
import { findPart, listParts } from "../helpers/session/parts.ts";
import { readWhenStill, waitUntil } from "../helpers/session/session.ts";

const HAS_ENDED = /^[✓✗⊘]/u;
const COLLAPSED = callKey("", false);

/**
 * Opens the timeline in an app, in the widest window of `plugin/test/views.ts`, where
 * calls are cut off the least.
 */
export const openTimeline = async (app: App, surface: Surface) => {
  const views = VIEWS.filter((each) => each.app === surface);
  const view = views.at(-1);

  if (view === undefined) {
    throw new Error(`plugin/test/views.ts has no view of ${surface}.`);
  }

  await app.attach(view);
  const id = await app.say("/timeline");

  const find = async (key: string) => findPart(await app.read(view), key);

  const expand = async (call: Call) => {
    const key = callKey(call.id, false);

    await waitUntil(
      async () => {
        const button = await find(key);

        return HAS_ENDED.test(button?.props.label ?? "");
      },
      `${nameCall(call)} has ended`
    );

    await app.press(view, key);

    return await readWhenStill(async () => {
      const entry = await find(entryKey(call.id, true));

      return entry === undefined || !hasDetails(entry) ? "" : outline(entry);
    });
  };

  const collapse = async ({ id: callId }: Call) => {
    await app.press(view, callKey(callId, true));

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
      await app.choose(view, "filter", name);
    },
    countCalls: async () => {
      const pane = await app.read(view);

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
