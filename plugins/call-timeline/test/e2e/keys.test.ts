import { expect } from "@playwright/test";

import { test } from "../fixtures/session.fixture.ts";
import { waitUntil } from "../helpers/session/session.ts";

const MORE = /↑ (?<above>\d+) more(?: · ↓ (?<below>\d+) more)?/u;

test("the keys go from call to call, and the timeline stays at an older one", async ({
  terminal,
}) => {
  const readFocused = async () => {
    const cards = await terminal.readCards();

    return cards.find(({ isFocused }) => isFocused);
  };

  const waitForFocus = async (title = "") => {
    await waitUntil(async () => {
      const focused = await readFocused();

      return focused?.title === title;
    }, `the focus is on "${title}"`);
  };

  const readMore = async () => {
    const { above = 0, below = 0 } =
      MORE.exec(await terminal.readText())?.groups ?? {};

    return { above: Number(above), below: Number(below) };
  };

  const isAtNewest = async () => {
    const cards = await terminal.readCards();
    const { below } = await readMore();

    return below === 0 && cards.at(-1)?.isFocused === true;
  };

  const goToPrompt = async () => {
    await terminal.press("Escape");

    await expect.poll(readFocused).toBeUndefined();
  };

  await terminal.takeTurn();
  await terminal.takeTurn();

  const inSight = await terminal.readCards();

  const [newest, second, ...older] = inSight
    .map(({ title }) => title)
    .toReversed();

  await test.step("starts at the newest call", async () => {
    await terminal.goToTimeline();
    await waitForFocus(newest);
  });

  await test.step("goes to the call above, and back", async () => {
    await terminal.press("Up");
    await waitForFocus(second);
    await terminal.press("Down");
    await waitForFocus(newest);
  });

  await test.step("goes past the first call in sight", async () => {
    const { above } = await readMore();

    // oxlint-disable no-await-in-loop -- A person presses one key after the other.
    for (const title of [second, ...older]) {
      await terminal.press("Up");
      await waitForFocus(title);
    }
    // oxlint-enable no-await-in-loop

    await terminal.press("Up");
    await terminal.press("Up");

    await expect
      .poll(async () => {
        const more = await readMore();

        return more.above;
      })
      .toBeLessThan(above);
  });

  await test.step("expands the call, and collapses it", async () => {
    await terminal.press("Enter");

    await expect
      .poll(readFocused)
      .toMatchObject({ details: expect.any(Array) });

    await terminal.press("Enter");

    await expect.poll(readFocused).toMatchObject({ details: null });
  });

  await test.step("stays there when new calls come", async () => {
    await goToPrompt();
    const before = await readMore();
    await terminal.takeTurn();
    const { above, below } = await readMore();

    expect(above).toBe(before.above);
    expect(below).toBeGreaterThan(before.below);
  });

  await test.step("goes along again from the newest", async () => {
    await terminal.goToTimeline();

    await expect.poll(isAtNewest).toBe(true);

    await terminal.press("Up");

    await expect.poll(isAtNewest).toBe(false);

    await terminal.press("Down");

    await expect.poll(isAtNewest).toBe(true);

    await goToPrompt();
    const before = await readMore();
    await terminal.takeTurn();
    const { above, below } = await readMore();

    expect(above).toBeGreaterThan(before.above);
    expect(below).toBe(0);
  });
});
