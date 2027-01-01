import { keepRecord } from "./api.ts";
import type { Answer, Call } from "./api.ts";
import type { Scenario } from "./session.ts";

const OWN = "toolu_own_";

/**
 * Lets Claude make calls that a scenario doesn't have. `add` takes such a call, also while
 * the session runs, and returns the prompt that has Claude make it.
 *
 * The scenario goes on as if there were no such call. It gets to see the prompt, but neither
 * the call nor its result. `requests` has only what it got to see, and `answers` only what
 * it has answered itself.
 *
 * A prompt that waits until a call is over arrives inside a longer text. A mod can quote it
 * in a request of its own, even before Claude gets it, and nothing tells the two apart. So
 * every request that has the prompt gets the call, until the conversation has it too. A mod
 * that asks before that gets an answer without words. When it asks an agent that has tools,
 * that agent makes the call.
 */
export const addOwnCalls = <Reply extends Answer>(
  scenario: Scenario<Reply>
) => {
  const { answer, answers, requests } = keepRecord(scenario.answer);
  const waiting = new Map<string, Call>();
  let count = 0;

  const added: Scenario = {
    ...scenario,
    answer: async (request) => {
      const { blocks } = request;

      for (const [prompt, call] of waiting) {
        if (blocks.some(({ id }) => id === call.id)) {
          waiting.delete(prompt);
        } else if (blocks.some(({ text }) => text.includes(prompt))) {
          return { calls: [call] };
        }
      }

      return await answer({
        ...request,
        blocks: blocks.filter(({ id = "" }) => !id.startsWith(OWN)),
      });
    },
  };

  return {
    answers,
    requests,
    add: (call: Omit<Call, "id">) => {
      count += 1;
      const prompt = `Make my own call ${count}.`;
      waiting.set(prompt, { ...call, id: `${OWN}${count}` });

      return prompt;
    },
    scenario: added,
  };
};
