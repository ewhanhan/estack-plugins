import { createCalls } from "../helpers/session/calls.ts";
import type { Calls } from "../helpers/session/calls.ts";
import { createModTest } from "../helpers/session/mod-test.ts";
import { CALLS } from "../helpers/session/scenario.ts";
import { MOD } from "../mod.ts";
import { createTimeline } from "../pages/terminal.page.ts";
import type { Timeline } from "../pages/terminal.page.ts";

type Fixtures = {
  /** What Claude does in the session of the test. */
  readonly calls: Calls;
  /** The timeline, which is open in the terminal. */
  readonly timeline: Timeline;
};

/** A test with a session of its own, in which Claude makes the calls of `calls.ts`. */
export const test = createModTest({
  mod: MOD,
  scenario: CALLS,
}).extend<Fixtures>({
  calls: async ({ session }, use) => {
    await use(createCalls(session.home.project));
  },
  timeline: async ({ session, terminal }, use) => {
    const timeline = createTimeline(terminal, session);
    await timeline.open();
    await use(timeline);
  },
});
