import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import {
  createModTest,
  createSession,
  openApp,
  openTerminal,
} from "@estack/mod-testing";
import type { Answer, AppView, Scenario } from "@estack/mod-testing";
import { expect } from "@playwright/test";
import type { TestInfo } from "@playwright/test";
import { z } from "zod";

import { MOD } from "../mod.ts";

type Heard = Answer & { readonly heard: readonly string[] };

const propsSchema = z.record(z.string(), z.unknown());

const LISTEN: Scenario<Heard> = {
  answer: ({ blocks }) => ({
    heard: blocks.map(({ text }) => text),
    words: "Finished.",
  }),
};

const FINISH: Scenario = { answer: () => ({ words: "Finished." }) };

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
  env: { CLAUDE_CODE_NO_FLICKER: "0", COLORTERM: "none", TERM: "xterm" },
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

const PRINT = `
  const { CLAUDE_CODE_NO_FLICKER, COLORTERM, TERM } = process.env;

  console.log(CLAUDE_CODE_NO_FLICKER, COLORTERM, TERM, process.argv.slice(2));`;

const FAILED =
  /^(?=.*hook failed: sample)(?=.*the hook)(?=.*the timer)(?=.*the promise)(?=.*the drawing)(?=.*the loading)/su;

const WITH_FAILURES = `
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
  };`;

const WITH_QUESTION = `
  export const register = (on) => {
    on("session.start", async ($, event, next) => {
      await $.ui.ask("How careful?", ["Bold", "Careful"]);

      return await next(event);
    });
  };`;

const WITH_PROPS = `
  export const register = (on) => {
    on("ui.render", { component: "AbovePrompt" }, ($, event) => {
      const { Text } = $.ui.resolve(event);

      return h(Text, {}, JSON.stringify(event.props));
    });
  };`;

const NOT_LOADED = [
  {
    error: "the module",
    files: {
      "hooks/register.js": `
        export const register = () => {};

        throw new Error("the module");`,
    },
    title: "throws",
  },
  { error: "Path not found", files: {}, title: "isn't built" },
];

const DESKTOP: AppView = { app: "desktop", columns: 80, rows: 40 };
const DESKTOP_PANE: AppView = { ...DESKTOP, placement: "dock" };

const createSampleSession = async (
  info: TestInfo,
  code: Readonly<Record<string, string>>,
  scenario: Scenario = FINISH
) => {
  const root = info.outputPath("mod");

  const files = {
    ".claude-plugin/plugin.json": JSON.stringify({
      name: "sample",
      description: "A mod for one test",
      version: "0.0.0",
    }),
    "hooks/hooks.json": JSON.stringify({ modules: ["./register.js"] }),
    ...code,
  };

  await Promise.all(
    Object.entries(files).map(async ([name, content]) => {
      const file = path.join(root, "plugin", name);
      await mkdir(path.dirname(file), { recursive: true });
      await writeFile(file, content);
    })
  );

  return await createSession({
    mod: { root, name: "sample", site: { component: "AbovePrompt" } },
    scenario,
  });
};

const closeOnceOpen = async (
  place: Promise<{ close: () => Promise<void> }>
) => {
  const { close } = await place;
  await close();
};

const test = createModTest({ mod: MOD, scenario: LISTEN });
const testNotes = createModTest({ mod: MOD, scenario: READ_NOTES });

const testHint = createModTest({
  mod: MOD,
  scenario: { ...FINISH, env: { CLAUDE_CODE_ENABLE_PROMPT_SUGGESTION: "1" } },
});

const testProgram = createModTest({ mod: MOD, scenario: RUN_CAL }).extend({
  scenario: async ({ scenario }, use, info) => {
    const cal = info.outputPath("it's cal.ts");
    await writeFile(cal, PRINT);
    await use({ ...scenario, programs: { cal } });
  },
});

const createSampleTest = (code: string) =>
  createModTest({ mod: MOD, scenario: FINISH }).extend({
    session: async ({ scenario }, use, info) => {
      const session = await createSampleSession(
        info,
        { "hooks/register.js": code },
        scenario
      );

      await use(session);
      await session.close(info.outputPath());
    },
  });

const testQuestion = createSampleTest(WITH_QUESTION);

const testSlow = createSampleTest(WITH_PROPS).extend<{
  readonly answer: PromiseWithResolvers<Answer>;
}>({
  // oxlint-disable-next-line no-empty-pattern -- Playwright asks for the braces, also when a fixture needs no other one.
  answer: async ({}, use) => {
    await use(Promise.withResolvers());
  },
  scenario: async ({ answer }, use) => {
    await use({ answer: async () => await answer.promise });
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

test("a draft is in the prompt box as soon as it's written, and isn't sent", async ({
  session,
  terminal,
}) => {
  const words = ["Look", "ing", " good", "!", "!", "!", "!", "!"];
  let draft = "";

  // oxlint-disable no-await-in-loop -- A person writes one part after the other.
  for (const part of [...words, "\nYes", "\nYes"]) {
    draft += part;
    await terminal.draft(part);

    expect(await terminal.readPromptBox()).toBe(draft);
  }
  // oxlint-enable no-await-in-loop

  expect(session.requests).toEqual([]);
});

test("a draft in parts has each space and line break, and none of them sends it", async ({
  session,
  terminal,
}) => {
  await terminal.draft("One ");
  await terminal.draft("two.\r\nThree.\n");
  await terminal.draft("\n");
  await terminal.draft("  Four.");

  expect(await terminal.readPromptBox()).toBe("One two.\nThree.\n\n  Four.");
  expect(session.requests).toEqual([]);
});

testHint(
  "the gray hint in an empty prompt box isn't a draft",
  async ({ terminal }) => {
    await expect.poll(terminal.readScreen).toContain('Try "');

    expect(await terminal.readPromptBox()).toBe("");
  }
);

test("a text that Claude Code would take for a paste is refused", async ({
  terminal,
}) => {
  const longest = "a".repeat(800);

  await expect(terminal.draft(`${longest}a`)).rejects.toThrow("in parts");

  await terminal.draft(longest);

  const draft = await terminal.readPromptBox();

  expect(draft?.replaceAll("\n", "")).toBe(longest);
});

test("an app shows nothing of a pane until it's open", async ({ startApp }) => {
  const app = await startApp(DESKTOP_PANE);

  expect(await app.read()).toBe("");

  await app.say("/timeline");
  await app.waitFor("No tool calls yet.");
});

testSlow("an app says one thing at a time", async ({ answer, startApp }) => {
  const app = await startApp(DESKTOP);
  const turn = app.say("Look around.");

  await expect(app.say("Look again.")).rejects.toThrow("one at a time");

  answer.resolve({ words: "Finished." });
  await turn;
  await app.say("Look again.");
});

testSlow(
  "an app tells a mod its room, whether Claude works, and all else that a terminal does",
  async ({ answer, startApp, terminal }) => {
    const { columns, rows } = DESKTOP;
    const app = await startApp(DESKTOP);

    const readProps = async () =>
      propsSchema.parse(JSON.parse(await app.read()));

    const idle = { bodyColumns: columns, isWorking: false, maxRows: rows };

    expect(await readProps()).toMatchObject(idle);

    const turn = app.say("Look around.");

    await expect.poll(readProps).toMatchObject({ ...idle, isWorking: true });

    answer.resolve({ words: "Finished." });
    await turn;

    expect(await readProps()).toMatchObject(idle);

    const shown = await terminal.read();

    const inTerminal = propsSchema.parse(
      JSON.parse(shown.replaceAll("\n", ""))
    );

    expect(Object.keys(await readProps())).toEqual(
      expect.arrayContaining(Object.keys(inTerminal))
    );
  }
);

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
  "a stand-in runs instead of a program, with the variables of the scenario",
  async ({ session, terminal }) => {
    await terminal.submit("Show the calendar.");

    await expect
      .poll(() => session.answers.at(-1), { timeout: 10_000 })
      .toStrictEqual({ words: "Finished." });

    await expect(
      readFile(path.join(session.home.project, "said.txt"), "utf-8")
    ).resolves.toBe("0 none xterm [ 'two words', '$HOME' ]\n");
  }
);

testQuestion(
  "a test can answer what a mod asks at its start",
  async ({ terminal }) => {
    await expect.poll(terminal.readScreen).toContain("How careful?");

    await expect
      .poll(async () => {
        await terminal.press("Enter");

        return await terminal.readPromptBox();
      })
      .toBe("");

    await terminal.submit("Look around.");

    await expect.poll(terminal.readScreen).toContain("Finished.");
  }
);

test("a session fails when parts of the mod fail, and says why", async ({
  window,
}, info) => {
  const results = info.outputPath("claude");

  const session = await createSampleSession(info, {
    "hooks/part.js": `export const Part = () => {
      void Promise.reject(new Error("the loading"));
      throw new Error("the drawing");
    };`,
    "hooks/register.js": WITH_FAILURES,
  });

  try {
    const terminal = await openTerminal({ results, session, window });

    await expect
      .configure({ soft: true })
      .poll(async () => await readFile(`${results}-debug.log`, "utf-8"))
      .toMatch(FAILED);

    await terminal.close();
  } finally {
    await expect.soft(session.close(info.outputPath())).rejects.toThrow(FAILED);
  }
});

for (const { error, files, title } of NOT_LOADED) {
  test(`a session fails at its start when the mod ${title}, and says why`, async ({
    window,
  }, info) => {
    const results = info.outputPath("claude");
    const session = await createSampleSession(info, files);

    await expect
      .soft(closeOnceOpen(openTerminal({ results, session, window })))
      .rejects.toThrow(error);

    await expect
      .soft(
        closeOnceOpen(
          openApp({ session, results: `${results}-1`, view: DESKTOP_PANE })
        )
      )
      .rejects.toThrow(error);

    await expect(session.close(info.outputPath())).rejects.toThrow(error);
  });
}
