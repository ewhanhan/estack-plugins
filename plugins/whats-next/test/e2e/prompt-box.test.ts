import { expect } from "@playwright/test";

import { COMMIT, DECIMALS, offer } from "../claude.ts";
import { test } from "../session.fixture.ts";

test("1 puts the whole prompt in the box, where the person can go on writing and send it", async ({
  session,
  terminal,
}) => {
  await terminal.submit("Add a function.");
  await terminal.waitFor(DECIMALS.name);
  await terminal.press("1");

  await expect.poll(terminal.readPromptBox).toBe(DECIMALS.prompt);
  await expect.poll(terminal.read).toBe("");

  await terminal.draft(" Then commit.");
  await terminal.press("Enter");

  await expect
    .poll(() => session.requests.at(-1)?.blocks.map(({ text }) => text))
    .toContain(`${DECIMALS.prompt} Then commit.`);
});

test("a click on a card puts its prompt where the cursor is, in the middle of the draft", async ({
  claude,
  terminal,
}) => {
  claude.suggest(offer(COMMIT, DECIMALS));
  await terminal.submit("Add a function.");
  await terminal.waitFor(DECIMALS.name);
  await terminal.draft(" Then commit.");
  await terminal.press("Control+a");
  await terminal.draft("First: ");
  await terminal.clickText("Then show me an example.");

  await expect
    .poll(terminal.readPromptBox)
    .toBe(`First: ${DECIMALS.prompt} Then commit.`);
  await expect.poll(terminal.read).toBe("");
});

test("a click on a name puts the whole prompt in the box once 4 has left only the names", async ({
  terminal,
}) => {
  await terminal.submit("Add a function.");
  await terminal.waitFor(DECIMALS.name);
  await terminal.press("4");

  await expect.poll(terminal.read).not.toContain("Then show me an example.");

  await terminal.clickText(DECIMALS.name);

  await expect.poll(terminal.readPromptBox).toBe(DECIMALS.prompt);
});
