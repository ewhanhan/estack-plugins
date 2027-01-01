import type { Answer, ModelRequest } from "@estack/mod-testing";

import { NEXT_TURN, SUBAGENT_PROMPT } from "./calls.ts";
import type { Calls } from "./calls.ts";

const SUBAGENT = "subagent";
const REPORT = "## Report\n\n**1,284** checked.";

/** What Claude says or does next, and the turn that it belongs to. */
export type Planned = Answer & { readonly turn: number | typeof SUBAGENT };

/**
 * Plays Claude for the calls of a session. Whenever the person asks for the next turn, it
 * makes the calls of it, one after the other, and the subagent makes all of its own. It
 * finds the next call by the results that the conversation already has.
 */
export const answerWith = (calls: Calls, blocks: ModelRequest["blocks"]) => {
  const count = (words: string) =>
    blocks.reduce((sum, { text }) => sum + text.split(words).length - 1, 0);

  const made = blocks.filter(({ type }) => type === "tool_result").length;
  const turns = count(NEXT_TURN);
  const isSubagent = turns === 0 && count(SUBAGENT_PROMPT) > 0;

  const planned = isSubagent
    ? calls.subagent
    : calls.turns.slice(0, turns).flat();

  const next = planned.slice(made, made + 1);
  const turn = isSubagent ? SUBAGENT : turns;

  const answer: Planned =
    next.length > 0
      ? { calls: next, turn }
      : { turn, words: isSubagent ? REPORT : "Finished." };

  return answer;
};

/** Whether all the calls of a turn are made. The last turn ends with the subagent. */
export const hasFinished = (
  answers: readonly Planned[],
  { turns }: Pick<Calls, "turns">,
  turn: number
) => {
  const last = turn < turns.length ? turn : SUBAGENT;

  return answers.some(
    (answer) => answer.turn === last && answer.words !== undefined
  );
};
