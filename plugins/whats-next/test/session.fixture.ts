import { createModTest } from "@estack/mod-testing";

import { createClaude } from "./claude.ts";
import type { Claude } from "./claude.ts";
import { MOD } from "./mod.ts";

type Fixtures = {
  /** Plays Claude in the session of the test. */
  readonly claude: Claude;
};

/**
 * A test with a session of its own, and with a Claude of its own. A shared one would carry
 * what one test changed into the next.
 */
export const test = createModTest({
  mod: MOD,
  scenario: createClaude().scenario,
}).extend<Fixtures>({
  // oxlint-disable-next-line no-empty-pattern -- Playwright asks for the braces, also when a fixture needs no other one.
  claude: async ({}, use) => {
    await use(createClaude());
  },
  scenario: async ({ claude }, use) => {
    await use(claude.scenario);
  },
});
