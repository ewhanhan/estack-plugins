import type { Mode } from "@estack/mod-testing/drawing";

import type { Suggestion } from "../types/index.d.ts";
import { COMMIT, FINISH, FIX_PATH, HANDLE, RUN, TEST_PATH } from "./world.ts";

/** What there is to see of the mod at one moment. */
export type Case = {
  /** Whether the mod has asked the model for new ones, and waits for them. */
  readonly isOnTheWay?: boolean;
  /** Whether the full prompts show, as they do until the person presses "Less". */
  readonly isExpanded?: boolean;
  readonly modes?: readonly Mode[];
  readonly name: string;
  readonly suggestions: readonly Suggestion[];
};

const SUGGESTIONS = [RUN, HANDLE, COMMIT];

/** What the pictures show. Each is drawn in every window of `VIEWS`. */
export const CASES: readonly Case[] = [
  {
    name: "suggestions",
    modes: ["dark", "light"],
    suggestions: SUGGESTIONS,
  },
  {
    name: "suggestions, new ones on the way",
    isOnTheWay: true,
    suggestions: SUGGESTIONS,
  },
  { name: "names", isExpanded: false, suggestions: SUGGESTIONS },
  {
    name: "names, new ones on the way",
    isOnTheWay: true,
    isExpanded: false,
    suggestions: SUGGESTIONS,
  },
  { name: "the first ones on the way", isOnTheWay: true, suggestions: [] },
  {
    name: "long prompts",
    suggestions: [
      { ...FINISH, kind: "go" },
      { ...FIX_PATH, kind: "fix" },
      { ...TEST_PATH, kind: "test" },
    ],
  },
  {
    name: "long names",
    suggestions: [
      {
        name: "Handle negative numbers, decimals and everything else in add.js",
        prompt: HANDLE.prompt,
        kind: "add",
      },
      {
        name: "Explain what each of the three functions in this file is for",
        prompt: "Explain what each of the three functions in this file is for.",
        kind: "look",
      },
    ],
  },
  { name: "a short reply", suggestions: [COMMIT] },
];
