import type { Answer, Call } from "./api.ts";
import type { Scenario } from "./session.ts";

const OWN = "toolu_own_";

/**
 * Lets Claude make calls that a scenario doesn't have. `add` takes such a call, also while
 * the session runs, and returns the prompt that has Claude make it.
 *
 * The scenario goes on as if there were no such call. It gets to see the prompt, but neither
 * the call nor its result. `answers` has only what the scenario itself has answered.
 *
 * A prompt that waits until a call is over arrives inside a longer text. A mod can quote it
 * in a request of its own, even before Claude gets it, and nothing tells the two apart. So
 * every request that has the prompt gets the call, until the conversation has it too. A mod
 * that asks before that gets an answer without words.
 */
export const addOwnCalls = <Reply extends Answer>(
  scenario: Scenario<Reply>
) => {
  const answers: Reply[] = [];
  const waiting = new Map<string, Call>();
  let count = 0;

  const added: Scenario = {
    ...scenario,
    answer: async ({ blocks, project }) => {
      for (const [prompt, call] of waiting) {
        if (blocks.some(({ id }) => id === call.id)) {
          waiting.delete(prompt);
        } else if (blocks.some(({ text }) => text.includes(prompt))) {
          return { calls: [call] };
        }
      }

      const reply = await scenario.answer({
        project,
        blocks: blocks.filter(({ id = "" }) => !id.startsWith(OWN)),
      });

      answers.push(reply);

      return reply;
    },
  };

  return {
    answers,
    add: (call: Omit<Call, "id">) => {
      count += 1;
      const prompt = `Make my own call ${count}.`;
      waiting.set(prompt, { ...call, id: `${OWN}${count}` });

      return prompt;
    },
    scenario: added,
  };
};
