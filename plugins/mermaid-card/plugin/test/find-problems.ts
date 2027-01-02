import type { On } from "claude-code";
import type { Engine } from "claude-code/testing";

import { DIAGRAMS } from "./diagrams.ts";
import {
  createWorld,
  drawBlock,
  isBlank,
  listPictures,
  waitForPictures,
} from "./world.ts";

const PARTS = 4;

/**
 * Draws a quarter of the types of diagram, and lists what is wrong with them.
 *
 * Claude Code runs the test files at the same time, so four of them take a quarter of the
 * time.
 */
export const findProblems = async ($: Engine, on: On, part: number) => {
  const { clock } = createWorld(on);
  const problems: string[] = [];

  for (const [index, { source, type, word }] of DIAGRAMS.entries()) {
    if (index % PARTS === part) {
      // oxlint-disable no-await-in-loop -- Drawn one after another, as in a conversation.
      const ui = await drawBlock($, source, { requestId: type });
      const text = await ui.find({ text: word, type: "Text" });
      const early = await listPictures(ui);
      const [picture] = await waitForPictures(clock, ui);
      // oxlint-enable no-await-in-loop

      if (text === undefined) {
        problems.push(`${type} has no "${word}" in its text`);
      }

      if (early.length > 0) {
        problems.push(`${type} has a picture before its text`);
      }

      if (picture === undefined || isBlank(picture)) {
        problems.push(`${type} has no picture, or nothing in it`);
      }
    }
  }

  return problems;
};
