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

const READ_NOTES: Scenario = {
  answer: ({ blocks }) =>
    blocks.some(({ type }) => type === "tool_result")
      ? { words: "Finished." }
      : { calls: [{ id: "toolu_1", input: {}, tool: "mcp__my_notes__read" }] },
  servers: {
    "my notes": { read: { content: [{ text: "Buy milk.", type: "text" }] } },
  },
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
const testNotes = createModTest({ mod: MOD, scenario: READ_NOTES });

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

testNotes(
  "Claude may use a server that has a space in its name",
  async ({ session, terminal }) => {
    await terminal.submit("Read my notes.");

    await expect
      .poll(() => session.answers.at(-1), { timeout: 10_000 })
      .toStrictEqual({ words: "Finished." });
  }
);
