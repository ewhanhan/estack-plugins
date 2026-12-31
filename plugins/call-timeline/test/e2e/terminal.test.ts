import { expect } from "@playwright/test";

import { test } from "../fixtures/session.fixture.ts";
import {
  describeCalls,
  findSlowCall,
  nameCall,
} from "../helpers/session/calls.ts";
import {
  DURATION,
  HAS_ENDED,
  hideChanging,
  shortenLines,
} from "../helpers/session/outline.ts";
import { waitUntil } from "../helpers/wait-until.ts";

const BUTTON = /^\s*[╭│╰]/u;
const BAR_OR_SPACE = /[ ━]{2,}/gu;

const describeHead = (head: readonly string[]) =>
  hideChanging(
    head
      .map((line) =>
        line.replace(DURATION, "").replaceAll(BAR_OR_SPACE, "  ").trimEnd()
      )
      .join("\n")
  );

const describeDetails = (details: readonly string[]) =>
  hideChanging(
    shortenLines(details.filter((line) => !BUTTON.test(line)))
      .join("\n")
      .trimEnd()
  );

test.describe("in a terminal that is high enough for all calls", () => {
  test.use({ window: { height: 190, width: 170 } });

  for (const caller of ["claude", "subagent"] as const) {
    test(`a click expands a call of ${caller}, and another one collapses it`, async ({
      calls: { subagent, turns },
      timeline,
    }) => {
      const calls = [...turns.flat(), ...subagent];

      for (const _ of turns) {
        // oxlint-disable-next-line no-await-in-loop -- One turn follows the other.
        await timeline.takeTurn();
      }

      await expect
        .poll(async () => {
          const shown = await timeline.readCards();
          const running = shown.filter(({ title }) => !HAS_ENDED.test(title));

          return {
            ended: shown.length - running.length,
            running: running.map(({ title }) => title),
          };
        })
        .toEqual({ ended: calls.length, running: [] });

      const cards = await timeline.readCards();
      const collapsed = await timeline.readText();

      expect(cards[calls.indexOf(findSlowCall(calls))]?.title).toMatch(
        DURATION
      );

      const texts = await describeCalls(
        caller === "claude" ? turns.flat() : subagent,
        async (call) => {
          const { head = [], row = 0 } = cards[calls.indexOf(call)] ?? {};
          await timeline.click({ row });

          await waitUntil(
            async () => {
              const text = await timeline.readText();

              return text !== collapsed;
            },
            `${nameCall(call)} is expanded`
          );

          const expanded = await timeline.readCards();
          const card = expanded.find(({ details }) => details !== null);
          await timeline.click(card ?? { row });

          await waitUntil(
            async () => {
              const text = await timeline.readText();

              return text === collapsed;
            },
            `the pane is as it was before ${nameCall(call)} was expanded`
          );

          return [
            describeHead(head),
            describeDetails(card?.details ?? []),
          ].join("\n\n");
        }
      );

      expect(texts.join("\n")).toMatchSnapshot(`terminal-${caller}.txt`);
    });
  }
});
