import { readFile } from "node:fs/promises";

import { createModTest } from "@estack/mod-testing";
import type { Answer, Scenario } from "@estack/mod-testing";
import { expect } from "@playwright/test";

import { MOD } from "../mod.ts";

type Heard = Answer & { readonly heard: readonly string[] };

const LISTEN: Scenario<Heard> = {
  answer: ({ blocks }) => ({
    heard: blocks.map(({ text }) => text),
    words: "Finished.",
  }),
};

const test = createModTest({ mod: MOD, scenario: LISTEN });

test("a screen leaves its text when there can be no picture of it", async ({
  terminal,
}, info) => {
  await terminal.submit("I ❤️ this switch.");
  await terminal.save("heart");

  await expect(
    readFile(info.outputPath("claude-heart.txt"), "utf-8")
  ).resolves.toContain("I ❤️");
});
