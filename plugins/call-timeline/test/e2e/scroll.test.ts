import { expect } from "@playwright/test";

import { test } from "../fixtures/session.fixture.ts";
import { SUBAGENT_PROMPT } from "../helpers/session/calls.ts";
import { waitUntil } from "../helpers/session/session.ts";

test("the timeline goes along with new calls, unless the person scrolled up", async ({
  terminal,
}) => {
  const readLast = async () => {
    const cards = await terminal.readCards();

    return cards.at(-1);
  };

  const waitForLast = async (words: string) => {
    await waitUntil(async () => {
      const last = await readLast();

      return last?.title.includes(words) === true;
    }, `the last call in sight has "${words}"`);
  };

  await test.step("goes along", async () => {
    await terminal.takeTurn();
    await waitForLast("Print the chart");
    await terminal.takeTurn();
    await waitForLast("sum-cart.ts");
  });

  await test.step("stays when the person has scrolled up", async () => {
    await terminal.scroll("up");
    await waitForLast("long.ts");
    await terminal.takeTurn();
    await waitForLast("long.ts");
  });

  await test.step("goes along again from the end", async () => {
    await terminal.scroll("down");
    await waitForLast("legal].pdf");
    await terminal.takeTurn();
    await waitForLast("Count the discounts");
  });

  await test.step("goes along after the person only looked at the filter", async () => {
    await terminal.clickText("All ▾");
    await terminal.waitFor("Running");
    await terminal.press("Escape");
    await terminal.waitFor("All ▾");
    await terminal.press("Escape");
    await terminal.takeTurn();
    await waitForLast("Do nothing in Po");
  });

  await test.step("opens the subagent, and keeps the way back in sight", async () => {
    const last = await readLast();
    await terminal.click(last?.row ?? 0);
    await terminal.waitFor("Open subagent");

    expect(await terminal.readAll()).not.toContain(SUBAGENT_PROMPT);

    await terminal.clickText("Open subagent");
    await terminal.waitFor("Back to Claude");

    expect(await terminal.readAll()).toContain(SUBAGENT_PROMPT);

    await terminal.clickText("Back to Claude");
    await terminal.waitFor("Open subagent");

    expect(await terminal.readAll()).not.toContain(SUBAGENT_PROMPT);
  });
});
