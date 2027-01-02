import { expect, test } from "claude-code/testing";

import { findProblems } from "./find-problems.ts";
import { SLOW } from "./world.ts";

test(
  "each type in the first quarter is text at once, and then a picture",
  SLOW,
  async ($, on) => {
    expect(await findProblems($, on, 0)).toEqual([]);
  }
);
