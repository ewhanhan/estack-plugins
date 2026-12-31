import { hasFinished } from "../helpers/session/answers.ts";
import type { Planned } from "../helpers/session/answers.ts";
import { createCalls, NEXT_TURN } from "../helpers/session/calls.ts";
import { findCards } from "../helpers/session/screen.ts";
import type { Card } from "../helpers/session/screen.ts";
import type { Session } from "../helpers/session/session.ts";
import type { Terminal } from "../helpers/session/terminal.ts";
import { readWhenStill } from "../helpers/session/wait.ts";
import { waitUntil } from "../helpers/wait-until.ts";

const CLICK_COLUMN = 8;

/** The timeline in a terminal. */
export type Timeline = {
  /** Clicks the line of a call. */
  readonly click: (card: Pick<Card, "row">) => Promise<void>;
  /** Moves the focus to the timeline. If it's closed, it opens. */
  readonly goTo: () => Promise<void>;
  /** Opens the timeline before Claude has made any calls. */
  readonly open: () => Promise<void>;
  readonly readCards: () => Promise<readonly Card[]>;
  readonly readText: () => Promise<string>;
  /** Lets Claude make the calls of its next turn, and waits until it has. */
  readonly takeTurn: () => Promise<void>;
};

/** Does what a person does with the timeline in a terminal. */
export const createTimeline = (
  terminal: Terminal,
  session: Session<Planned>
) => {
  const calls = createCalls(session.home.project);
  let turns = 0;

  const goTo = async () => {
    await terminal.submit("/timeline");
  };

  const timeline: Timeline = {
    goTo,
    click: async ({ row }) => {
      await terminal.click({ column: CLICK_COLUMN, row });
    },
    open: async () => {
      await goTo();
      await terminal.waitFor("No tool calls yet.");
    },
    readCards: async () => {
      await readWhenStill(terminal.readScreen);

      return findCards(await terminal.read());
    },
    readText: async () => {
      const lines = await terminal.read();

      return lines.join("\n");
    },
    takeTurn: async () => {
      turns += 1;
      const turn = turns;
      await terminal.submit(NEXT_TURN);

      await waitUntil(
        async () =>
          await Promise.resolve(hasFinished(session.answers, calls, turn)),
        `turn ${turn} is finished`
      );

      await readWhenStill(terminal.readScreen);
    },
  };

  return timeline;
};
