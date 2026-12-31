import { expect } from "@playwright/test";

import { VIEWS } from "../../plugin/test/views.ts";
import { test } from "../fixtures/session.fixture.ts";
import { waitUntil } from "../helpers/session/session.ts";

const LAST = "✗ Edit";
const FAILED = ["✗ Bash", "✗ Read", LAST];
const FRAME_COLUMNS = { dock: 0, inline: 4 };

test("the filter leaves only failed calls, in a terminal of every size", async ({
  terminal,
}) => {
  await terminal.takeTurn();
  await terminal.takeTurn();
  await terminal.takeTurn();
  await terminal.clickText("All ▾");
  await terminal.waitFor("Running");
  await terminal.clickText("Failed");
  await terminal.waitFor("Failed ▾");

  const cards = await terminal.readCards();

  expect(cards.map(({ title }) => title.slice(0, LAST.length))).toEqual(FAILED);

  // oxlint-disable no-await-in-loop -- A terminal has one size at a time.
  for (const { app, columns, placement, window } of VIEWS) {
    if (app === "terminal") {
      await terminal.resize(window);

      await waitUntil(async () => {
        const text = await terminal.readText();
        const edge = text.split("\n").find((line) => line.startsWith("╭"));

        return (
          edge?.length === columns + FRAME_COLUMNS[placement] &&
          text.includes(LAST)
        );
      }, `a terminal of ${window.width} columns has the last one in sight`);
    }
  }
  // oxlint-enable no-await-in-loop
});
