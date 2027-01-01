import { expect } from "@playwright/test";

import { VIEWS } from "../../plugin/test/views.ts";
import { test } from "../fixtures/session.fixture.ts";
import { waitUntil } from "../helpers/wait-until.ts";

const LAST = "✗ Edit";
const FAILED = ["✗ Bash", "✗ Read", LAST];
const FRAME_COLUMNS = { dock: 0, inline: 4 };
const TOP_EDGE = /╭[─✕]+╮$/mu;

test("the filter leaves only failed calls, in a terminal of every size", async ({
  terminal,
  timeline,
}) => {
  await timeline.takeTurn();
  await timeline.takeTurn();
  await timeline.takeTurn();
  await terminal.clickText("All ▾");
  await terminal.waitFor("Running");
  await terminal.clickText("Failed");
  await terminal.waitFor("Failed ▾");

  const cards = await timeline.readCards();

  expect(cards.map(({ title }) => title.slice(0, LAST.length))).toEqual(FAILED);

  // oxlint-disable no-await-in-loop -- A terminal has one size at a time.
  for (const { app, columns, placement, window } of VIEWS) {
    if (app === "terminal") {
      await terminal.resize(window);

      await waitUntil(async () => {
        const [edge] = TOP_EDGE.exec(await terminal.readScreen()) ?? [];
        const pane = await terminal.read();

        return (
          edge?.length === columns + FRAME_COLUMNS[placement] &&
          pane.includes(LAST)
        );
      }, `a terminal of ${window.width} columns has the last one in sight`);
    }
  }
  // oxlint-enable no-await-in-loop
});
