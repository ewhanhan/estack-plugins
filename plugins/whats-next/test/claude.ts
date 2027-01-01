import type { Answer, ModelRequest, Scenario } from "@estack/mod-testing";

import type { Suggestion } from "../plugin/types/index.d.ts";
import { requestSuggestions } from "../src/suggestions.ts";

/** What the mod asks Claude for, with its default settings. */
export const INSTRUCTIONS = requestSuggestions("3").prompt;

/**
 * A suggestion whose prompt says more than its name, on two lines. Like the two below, it
 * has an icon that tui-test can draw. With that of `run`, a session leaves no picture.
 */
export const DECIMALS: Suggestion = {
  kind: "add",
  name: "Handle decimals",
  prompt: "Make it handle decimals too.\nThen show me an example.",
};

/** A suggestion whose prompt is its name. */
export const COMMIT: Suggestion = {
  kind: "commit",
  name: "Commit this",
  prompt: "Commit this",
};

/** A suggestion that isn't one of the first two, so it shows that new ones are there. */
export const PUSH: Suggestion = {
  kind: "deploy",
  name: "Push it",
  prompt: "Push the branch.",
};

/** An answer that never comes. */
export const { promise: NEVER } = Promise.withResolvers<never>();

/** An answer with suggestions, in the form that the mod asks for. */
export const offer = (...suggestions: readonly Suggestion[]) =>
  ({ words: JSON.stringify({ suggestions }) }) satisfies Answer;

/** Whether a request asks for suggestions. The others are turns of the conversation. */
export const isForSuggestions = ({ blocks }: ModelRequest) =>
  blocks.at(-1)?.text.includes(INSTRUCTIONS) === true;

/** Plays Claude in one session. */
export type Claude = {
  /** From now on, a prompt gets this answer. At first, Claude finishes each turn at once. */
  readonly answer: (answer: Answer | Promise<Answer>) => void;
  readonly scenario: Scenario;
  /** From now on, a request for suggestions gets this answer. */
  readonly suggest: (answer: Answer | Promise<Answer>) => void;
};

/**
 * At first, it suggests `DECIMALS` and `COMMIT`. Only the test knows when Claude has to
 * answer something else: `/whats-next` asks with the same conversation as the request before
 * it, and after a failure, Claude Code asks again by itself.
 *
 * Claude Code makes a suggestion of its own after each later answer, and the mod turns that
 * off. In the home folder of a test, there is none unless the variable is set. Without the
 * variable, no test could notice that the mod no longer turns it off.
 */
export const createClaude = () => {
  let answered: Answer | Promise<Answer> = { words: "Finished." };
  let suggested: Answer | Promise<Answer> = offer(DECIMALS, COMMIT);

  const claude: Claude = {
    answer: (answer) => {
      answered = answer;
    },
    scenario: {
      answer: async (request) =>
        await (isForSuggestions(request) ? suggested : answered),
      env: { CLAUDE_CODE_ENABLE_PROMPT_SUGGESTION: "1" },
    },
    suggest: (answer) => {
      suggested = answer;
    },
  };

  return claude;
};
