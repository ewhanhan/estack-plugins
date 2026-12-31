import type { Request } from "./api.ts";
import { NEXT_TURN, SUBAGENT_PROMPT } from "./calls.ts";
import type { Calls } from "./calls.ts";

const ASIDE = "aside";
const SUBAGENT = "subagent";
const REPORT = "## Report\n\n**1,284** checked.";

/**
 * Plays Claude for the calls of a session. Whenever the person asks for the next turn, it
 * makes the calls of it, one after the other, and the subagent makes all of its own. It
 * finds the next call by the results that the conversation already has.
 *
 * In between, Claude Code asks for a title of the session. Such a request quotes the
 * person, but has no tools. It belongs to no turn, so its answer doesn't finish one.
 */
export const answerWith =
  (calls: Calls) =>
  ({ messages, tools }: Request) => {
    if (tools.length === 0) {
      return { turn: ASIDE, words: "Finished." };
    }

    const blocks = messages.flatMap(({ content }) => content);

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

    return next.length > 0
      ? { calls: next, turn }
      : { turn, words: isSubagent ? REPORT : "Finished." };
  };

type Given = ReturnType<ReturnType<typeof answerWith>>;

/** Whether all the calls of a turn are made. The last turn ends with the subagent. */
export const hasFinished = (
  answers: readonly Given[],
  { turns }: Calls,
  turn: number
) => {
  const last = turn < turns.length ? turn : SUBAGENT;

  return answers.some(
    (answer) => answer.turn === last && answer.words !== undefined
  );
};
