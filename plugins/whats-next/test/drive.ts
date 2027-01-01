import { drive } from "@estack/mod-testing";
import type { Answer } from "@estack/mod-testing";

import {
  COMMIT,
  createClaude,
  DECIMALS,
  NEVER,
  offer,
  PUSH,
} from "./claude.ts";
import { MOD } from "./mod.ts";

const ANSWERS = new Map<string, Answer | Promise<Answer>>([
  ["one", offer(COMMIT)],
  ["two", offer(DECIMALS, COMMIT)],
  ["three", offer(DECIMALS, COMMIT, PUSH)],
  ["none", offer()],
  ["never", NEVER],
  ["401", { failure: 401 }],
  ["529", { failure: 529 }],
]);

const CHOICES = [...ANSWERS.keys()].join(", ");

const claude = createClaude();

await drive({
  createPage: () => claude,
  mod: MOD,
  scenario: claude.scenario,
  steps: {
    suggest: {
      about: `choose what Claude suggests from now on: ${CHOICES}`,
      run: ({ suggest }, words) => {
        const answer = ANSWERS.get(words);

        if (answer === undefined) {
          throw new Error(
            `Claude can't suggest "${words}". Choose one of these: ${CHOICES}.`
          );
        }

        suggest(answer);
      },
      words: "<what>",
    },
  },
});
