import { expect } from "@playwright/test";

import { test } from "../fixtures/session.fixture.ts";
import { describeCalls, findSlowCall } from "../helpers/session/calls.ts";
import { DURATION } from "../helpers/session/outline.ts";
import { waitUntil } from "../helpers/session/session.ts";
import { openTimeline } from "../pages/timeline.page.ts";

const SURFACES = ["desktop", "vscode"] as const;

for (const surface of SURFACES) {
  const approved = `${surface}.txt`;

  test.describe(surface, () => {
    test("shows what a call did as soon as its turn is over", async ({
      session,
      startApp,
    }) => {
      const { subagent, turns } = session.calls;
      const timeline = await openTimeline(startApp(surface), surface);
      const texts: string[] = [];

      // oxlint-disable no-await-in-loop -- One turn follows the other.
      for (const turn of turns) {
        await timeline.takeTurn();
        texts.push(...(await describeCalls(turn, timeline.readCall)));
      }
      // oxlint-enable no-await-in-loop

      texts.push(...(await describeCalls(subagent, timeline.readCall)));

      expect.soft(texts.join("\n")).toMatchSnapshot(approved);
      expect(await timeline.readLine(findSlowCall(turns.flat()))).toMatch(
        DURATION
      );
    });

    test("shows the same later, and filters the calls", async ({
      session,
      startApp,
    }) => {
      const { subagent, turns } = session.calls;
      const calls = [...turns.flat(), ...subagent];
      const timeline = await openTimeline(startApp(surface), surface);

      for (const _ of turns) {
        // oxlint-disable-next-line no-await-in-loop -- One turn follows the other.
        await timeline.takeTurn();
      }

      const texts = await describeCalls(calls, timeline.readCall);

      expect.soft(texts.join("\n")).toMatchSnapshot(approved);

      await timeline.chooseFilter("failed");

      await expect.poll(timeline.countCalls).toBe(7);

      await timeline.chooseFilter("active");

      await expect.poll(timeline.countCalls).toBe(0);

      await timeline.chooseFilter("all");

      await expect.poll(timeline.countCalls).toBe(calls.length);
    });

    test("shows the same in a resumed session", async ({
      session,
      startApp,
    }) => {
      const { subagent, turns } = session.calls;
      const calls = [...turns.flat(), ...subagent];
      const app = startApp(surface);
      const timeline = await openTimeline(app, surface);

      for (const _ of turns) {
        // oxlint-disable-next-line no-await-in-loop -- One turn follows the other.
        await timeline.takeTurn();
      }

      await waitUntil(
        async () => await Promise.resolve(session.hasFinished(turns.length)),
        "the subagent is finished"
      );

      await expect.poll(timeline.countCalls).toBe(calls.length);

      await app.close();

      const resumed = await openTimeline(
        startApp(surface, ["--resume", timeline.id]),
        surface
      );

      const texts = await describeCalls(calls, resumed.readCall);

      expect.soft(texts.join("\n")).toMatchSnapshot(approved);
      expect(await resumed.readLine(findSlowCall(calls))).toMatch(DURATION);
    });
  });
}
