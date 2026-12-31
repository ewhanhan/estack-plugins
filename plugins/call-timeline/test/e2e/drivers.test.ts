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

const PROMPTS = [
  "Look around. ",
  "Look around again.\n",
  "Read this:\n- one\n- two",
  "Open the file cafe\u0301",
  "Translate it to 🇩🇪",
  "Thanks 👍🏽",
  "I like it ❤️",
  "👍",
];

const test = createModTest({ mod: MOD, scenario: LISTEN });

test("a prompt arrives, whatever it ends with", async ({
  session,
  terminal,
}) => {
  // oxlint-disable no-await-in-loop -- A person sends one prompt after the other.
  for (const prompt of PROMPTS) {
    await terminal.submit(prompt);

    await expect
      .poll(() => session.answers.at(-1)?.heard, {
        message: "what Claude has heard",
        timeout: 10_000,
      })
      .toContain(prompt.trimEnd().normalize());
  }
  // oxlint-enable no-await-in-loop
});

test("a screen leaves its text when there can be no picture of it", async ({
  terminal,
}, info) => {
  await terminal.submit("I ❤️ this switch.");
  await terminal.save("heart");

  await expect(
    readFile(info.outputPath("claude-heart.txt"), "utf-8")
  ).resolves.toContain("I ❤️");
});
