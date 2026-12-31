import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import {
  createModTest,
  createSession,
  openTerminal,
} from "@estack/mod-testing";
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

const RUN_CAL: Scenario = {
  allowedTools: ["Bash"],
  answer: ({ blocks }) =>
    blocks.some(({ type }) => type === "tool_result")
      ? { words: "Finished." }
      : {
          calls: [
            {
              id: "toolu_1",
              input: { command: "cal 'two words' '$HOME' > said.txt" },
              tool: "Bash",
            },
          ],
        },
  env: { GREETING: "Hello" },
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

const BROKEN = [
  {
    errors:
      /^(?=.*the hook)(?=.*the timer)(?=.*the promise)(?=.*the drawing)/su,
    module: `
      const fail = async (part) => {
        throw new Error(part);
      };

      export const register = (on) => {
        on("session.start", async ($) => {
          $.clock.after(1, () => fail("the timer"));
          void fail("the promise");
          await fail("the hook");
        });

        on("ui.render", { component: "AbovePrompt" }, ($, event) => {
          const { Client } = $.ui.resolve(event);

          return h(Client, { key: "part", module: "./part.js" });
        });
      };`,
    title: "parts of the mod fail",
  },
  {
    errors: /the module/u,
    module: `
      export const register = () => {};

      throw new Error("the module");`,
    title: "the mod can't be loaded",
  },
];

const writeMod = async (root: string, module: string) => {
  const files = {
    ".claude-plugin/plugin.json": JSON.stringify({
      name: "broken",
      description: "Fails",
      version: "0.0.0",
    }),
    "hooks/hooks.json": JSON.stringify({ modules: ["./register.js"] }),
    "hooks/part.js": `export const Part = () => {
      throw new Error("the drawing");
    };`,
    "hooks/register.js": module,
  };

  await Promise.all(
    Object.entries(files).map(async ([name, content]) => {
      const file = path.join(root, "plugin", name);
      await mkdir(path.dirname(file), { recursive: true });
      await writeFile(file, content);
    })
  );
};

const test = createModTest({ mod: MOD, scenario: LISTEN });
const testNotes = createModTest({ mod: MOD, scenario: READ_NOTES });

const testProgram = createModTest({ mod: MOD, scenario: RUN_CAL }).extend({
  scenario: async ({ scenario }, use, info) => {
    const cal = info.outputPath("it's cal.ts");
    const code = `console.log(process.env["GREETING"], process.argv.slice(2));`;
    await writeFile(cal, code);
    await use({ ...scenario, programs: { cal } });
  },
});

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

testProgram(
  "a stand-in runs instead of a program of the computer",
  async ({ session, terminal }) => {
    await terminal.submit("Show the calendar.");

    await expect
      .poll(() => session.answers.at(-1), { timeout: 10_000 })
      .toStrictEqual({ words: "Finished." });

    await expect(
      readFile(path.join(session.home.project, "said.txt"), "utf-8")
    ).resolves.toBe("Hello [ 'two words', '$HOME' ]\n");
  }
);

for (const { errors, module, title } of BROKEN) {
  test(`a session fails when ${title}, and says why`, async ({
    window,
  }, info) => {
    const root = info.outputPath("mod");
    const results = info.outputPath("claude");
    await writeMod(root, module);

    const session = await createSession({
      mod: { ...MOD, root, name: "broken" },
      scenario: LISTEN,
    });

    const terminal = await openTerminal({ results, session, window });

    await expect
      .configure({ soft: true })
      .poll(async () => await readFile(`${results}-debug.log`, "utf-8"))
      .toMatch(errors);

    await terminal.close();

    await expect(session.close(info.outputPath())).rejects.toThrow(errors);
  });
}
