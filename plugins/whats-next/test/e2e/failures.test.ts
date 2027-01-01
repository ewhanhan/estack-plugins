import type { Answer } from "@estack/mod-testing";
import { expect } from "@playwright/test";

import { DECIMALS, isForSuggestions, offer, PUSH } from "../claude.ts";
import { test } from "../session.fixture.ts";

const NO_NEW = "No new suggestions: ";

test("/whats-next tells only the person why there are no new suggestions, and the old ones stay", async ({
  claude,
  session,
  terminal,
}) => {
  await terminal.submit("Add a function.");
  await terminal.waitFor(DECIMALS.name);
  claude.suggest({ failure: 529 });
  await terminal.submit("/whats-next");

  await expect
    .poll(terminal.readScreen)
    .toContain(`${NO_NEW}api-error (server_error, status 529)`);
  expect(await terminal.read()).toContain(DECIMALS.name);

  claude.suggest(offer(PUSH));
  await terminal.submit("And now?");
  await terminal.waitFor(PUSH.name);

  const turn = session.requests.findLast(
    (request) => !isForSuggestions(request)
  );

  const told = turn?.blocks.filter(({ text }) => text.includes(NO_NEW));

  expect(told).toStrictEqual([]);
});

test("after a failure, the line goes away, and the next answer brings suggestions again", async ({
  claude,
  terminal,
}) => {
  const { promise, resolve } = Promise.withResolvers<Answer>();
  claude.suggest(promise);
  await terminal.submit("Add a function.");
  await terminal.waitFor("Suggesting…");
  resolve({ failure: 529 });

  await expect.poll(terminal.read).toBe("");

  claude.suggest(offer(PUSH));
  await terminal.submit("And now?");
  await terminal.waitFor(PUSH.name);
});

test("/whats-next in a new conversation says that Claude has to answer a prompt first", async ({
  session,
  terminal,
}) => {
  await terminal.submit("/whats-next");

  await expect
    .poll(terminal.readScreen)
    .toContain(
      `${NO_NEW}in a new, cleared or resumed conversation, Claude has to answer a prompt first`
    );
  expect(session.requests).toStrictEqual([]);
});
