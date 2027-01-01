import type { Session } from "@estack/mod-testing";
import { expect } from "@playwright/test";

import {
  COMMIT,
  DECIMALS,
  INSTRUCTIONS,
  isForSuggestions,
  NEVER,
  offer,
  PUSH,
} from "../claude.ts";
import { test } from "../session.fixture.ts";

const HAS_GIVEN_UP = "whether Claude Code has given up the last suggestions";
const WAITING = "Suggesting…";

const OF_THE_MOD = [
  INSTRUCTIONS,
  ...[COMMIT, DECIMALS].flatMap(({ name, prompt }) => [
    name,
    ...prompt.split("\n"),
  ]),
];

const hasGivenUp = ({ requests }: Session) =>
  requests.findLast(isForSuggestions)?.signal.aborted;

const waitUntilAsked = async (session: Session) => {
  await expect.poll(() => hasGivenUp(session), HAS_GIVEN_UP).toBe(false);
};

test("each answer is followed by one request for suggestions", async ({
  claude,
  session,
  terminal,
}) => {
  await terminal.submit("Add a function.");
  await terminal.waitFor(DECIMALS.name);
  claude.suggest(offer(PUSH));
  await terminal.submit("And now?");
  await terminal.waitFor(PUSH.name);

  const asked = session.requests.map((request) =>
    isForSuggestions(request) ? "suggestions" : "turn"
  );

  expect(asked).toStrictEqual(["turn", "suggestions", "turn", "suggestions"]);
});

test("the request for suggestions repeats the conversation, and the next turn has nothing of it", async ({
  claude,
  session,
  terminal,
}) => {
  await terminal.submit("Add a function.");
  await terminal.waitFor(DECIMALS.name);
  claude.suggest(offer(PUSH));
  await terminal.submit("And now?");
  await terminal.waitFor(PUSH.name);

  const [turn, asked, next] = session.requests;

  expect(asked?.settings).toStrictEqual(turn?.settings);
  expect(asked?.blocks.slice(0, turn?.blocks.length)).toStrictEqual(
    turn?.blocks
  );

  const left = next?.blocks.filter(({ text }) =>
    OF_THE_MOD.some((words) => text.includes(words))
  );

  expect(left).toStrictEqual([]);
});

test("the next prompt can be written while the mod waits, and sending it ends the request", async ({
  claude,
  session,
  terminal,
}) => {
  claude.suggest(NEVER);
  await terminal.submit("Add a function.");
  await terminal.waitFor(WAITING);
  await waitUntilAsked(session);
  await terminal.draft("And now?");

  expect(hasGivenUp(session), HAS_GIVEN_UP).toBe(false);

  claude.answer(NEVER);
  await terminal.press("Enter");

  await expect.poll(() => hasGivenUp(session), HAS_GIVEN_UP).toBe(true);
  await expect.poll(terminal.read).toBe("");
});

test("0 ends the request, and the line goes away", async ({
  claude,
  session,
  terminal,
}) => {
  claude.suggest(NEVER);
  await terminal.submit("Add a function.");
  await terminal.waitFor(WAITING);
  await waitUntilAsked(session);
  await terminal.press("0");

  await expect.poll(() => hasGivenUp(session), HAS_GIVEN_UP).toBe(true);
  await expect.poll(terminal.read).toBe("");
});

test("after 20 seconds without an answer, the mod gives up", async ({
  claude,
  session,
  terminal,
}) => {
  // oxlint-disable-next-line landmines/no-flake-masking -- What it waits for takes 20 seconds, and a test usually has 30.
  test.slow();

  claude.suggest(NEVER);
  await terminal.submit("Add a function.");
  await terminal.waitFor(WAITING);
  await waitUntilAsked(session);
  const start = Date.now();

  await expect
    .poll(() => hasGivenUp(session), {
      intervals: [100],
      message: HAS_GIVEN_UP,
      timeout: 22_000,
    })
    .toBe(true);

  expect(
    Date.now() - start,
    "how long the mod waited, in milliseconds"
  ).toBeGreaterThan(19_000);
  await expect.poll(terminal.read).toBe("");
});
