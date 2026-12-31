import { MOD } from "../../mod.ts";
import { createTimeline } from "../../pages/terminal.page.ts";
import { drive } from "./driver.ts";
import { CALLS } from "./scenario.ts";

await drive({
  createPage: createTimeline,
  mod: MOD,
  scenario: CALLS,
  steps: {
    turn: {
      about:
        "let Claude make the calls of its next turn, and wait until it has",
      run: async (timeline) => {
        await timeline.takeTurn();
      },
    },
  },
});
