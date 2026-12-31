# Test a mod in a real session

`@estack/mod-testing` starts the Claude Code that you have installed, with your mod in it, and does there what a person does. A stand-in for the API plays Claude, so you need no account. The tools are the real ones. Your own settings and sessions stay as they are.

Use it for what `claude plugin test` can't show: the prompt box, the screen of a terminal, the messages between an app and Claude Code, and what Claude Code stores. Test everything else with `claude plugin test`, which is faster.

## Write the first test

1. Add these to `devDependencies` in the `package.json` of your mod, and run `pnpm install`:

   ```json
   "@estack/mod-testing": "workspace:*",
   "@playwright/test": "catalog:"
   ```

2. Say in `playwright.config.ts` where the tests are, and where their results go:

   ```ts
   import { defineConfig } from "@playwright/test";

   export default defineConfig({
     fullyParallel: true,
     outputDir: "test/out/results",
     reporter: [
       ["list"],
       ["html", { open: "never", outputFolder: "test/out/report" }],
     ],
     testDir: "test/e2e",
   });
   ```

3. Give the tests the TypeScript settings for Node, in `test/tsconfig.json`. Without them, `pnpm run check` finds type errors in the next file. Also add `playwright.config.ts` to `include` in the `tsconfig.json` of your mod:

   ```json
   {
     "extends": "../../../tooling/tsconfig/node.json",
     "include": ["**/*.ts"],
     "exclude": ["out"]
   }
   ```

4. Describe your mod in `test/mod.ts`. `findInTerminal` gets the screen, row by row and cell by cell, and returns the part that your mod has drawn. This one finds a pane by the frame that Claude Code draws around it:

   ```ts
   import path from "node:path";

   import type { Mod } from "@estack/mod-testing";

   export const MOD: Mod = {
     name: "my-mod",
     findInTerminal: (screen) => {
       const top = screen.findIndex((row) => row.includes("╭"));
       const edge = screen[top] ?? [];
       const left = edge.indexOf("╭");
       const bottom = screen.findLastIndex((row) => row[left] === "╰");

       return top === -1
         ? null
         : {
             left,
             top,
             height: bottom - top + 1,
             width: edge.lastIndexOf("╮") - left + 1,
           };
     },
     root: path.join(import.meta.dirname, ".."),
     site: { component: "Pane", id: "my-pane", title: "My pane" },
   };
   ```

5. Write the test in `test/e2e/look.test.ts`. The scenario says what Claude does. Its `answer` gets the whole conversation each time, and returns what Claude says or does next. A call and its result are in there too, but only with their type and the ID of the call:

   ```ts
   import { createModTest } from "@estack/mod-testing";
   import type { Scenario } from "@estack/mod-testing";

   import { MOD } from "../mod.ts";

   const LOOK: Scenario = {
     allowedTools: ["Bash"],
     answer: ({ blocks }) =>
       blocks.some(({ type }) => type === "tool_result")
         ? { words: "There is one file." }
         : {
             calls: [{ id: "toolu_1", input: { command: "ls" }, tool: "Bash" }],
           },
     files: { "notes.txt": "Buy milk." },
   };

   const test = createModTest({ mod: MOD, scenario: LOOK });

   test("shows the command that Claude runs", async ({ terminal }) => {
     await terminal.submit("Look around.");
     await terminal.waitFor("ls");
   });
   ```

6. Build your mod, and run the test:

   ```bash
   pnpm exec vp pack && pnpm exec playwright test
   ```

## Use what a test gets

| Name | What it is |
| --- | --- |
| `terminal` | Claude Code in a terminal without a window. It can `submit` a prompt or a command, `press` a key, `click`, `clickText`, `scroll` and `resize`. `read` gives the lines that your mod shows, and `readScreen` the whole screen |
| `startApp` | Starts Claude Code as the desktop app or VS Code does. It gives you the parts that your mod draws there, and can `say` something, and `press` or `choose` a part |
| `session` | The folders of the session in `session.home`, and all that Claude has answered so far in `session.answers` |
| `scenario`, `window` | What Claude does, and the size of the terminal. Choose others with `test.use({ window: { height: 30, width: 90 } })` |

A scenario can also connect servers, set variables, and put a stand-in in the place of a program that mustn't really run, such as `gh`. [`src/session.ts`](src/session.ts) describes how. The types in [`src/index.ts`](src/index.ts) describe the rest.

Every test has a session of its own, in a folder of its own, so all of them can run at once.

After each action, wait for what it has to change. Use `terminal.waitFor`, or `expect.poll` of Playwright. `readWhenStill` reads something until it no longer changes. Use it only where you don't know what to wait for.

`submit` presses Enter once the prompt box has the text. While Claude Code starts, it can lose an Enter that comes right behind a prompt. That's why `terminal` has no way to write both at once.

## Add what people do with your mod

Put it into an object, and give it to your tests with `extend`. In the timeline, [`terminal.page.ts`](../../plugins/call-timeline/test/pages/terminal.page.ts) has the object, and [`session.fixture.ts`](../../plugins/call-timeline/test/fixtures/session.fixture.ts) gives it to the tests:

```ts
export const test = createModTest({ mod: MOD, scenario: CALLS }).extend<{
  timeline: Timeline;
}>({
  timeline: async ({ session, terminal }, use) => {
    await use(createTimeline(terminal, session));
  },
});
```

## Try the mod without a test

`drive` does the steps that you name on the command line, one after the other, and leaves what the screen showed after each one. An agent can use it, because it needs no window. All mods have the same steps, such as `type`, `click` and `see`. With `'call:Bash {"command":"ls"}'`, Claude makes a call that isn't in your scenario. The scenario doesn't get to see it. Your mod can add steps, which get the same object as your tests:

```ts
await drive({
  createPage: createTimeline,
  mod: MOD,
  scenario: CALLS,
  steps: {
    turn: {
      about: "let Claude make the calls of its next turn",
      run: async (timeline) => {
        await timeline.takeTurn();
      },
    },
  },
});
```

Run that file with `node`. Without a step, it says which ones there are.

`play` starts the same session in your own terminal, so that you can click through it.

In both, the command `/calls` writes down what a mod gets to know about each call.

## Find out why a test failed

The report shows each action, and which line of the test asked for it:

```bash
pnpm exec playwright show-report test/out/report
```

A test begins when your mod is ready. If Claude Code can't load it, for example because you haven't built it, the test fails at once and says why.

When a part of your mod fails, such as a hook that throws, Claude Code goes on without it, and your test could still pass. The screen shows most of these failures, but not the one of a timer or of a promise that nothing waits for. The log has those too. So a session fails at its end when its log has such a line, and the error lists it. A `Client` is the exception: an app runs it itself, and `startApp` doesn't do that. Test it with `terminal`.

Each test also leaves these files in its folder below `outputDir`:

| File | What it has |
| --- | --- |
| `claude-debug.log`, `claude-1-debug.log` | The log of Claude Code |
| `claude-screen.txt`, `claude-screen.png` | What the terminal showed last. tui-test can't draw every sign, such as "⚗︎". Then there's no picture, and `claude-screen-no-picture.txt` says why |
| `claude-1-messages.log` | What the app and Claude Code said to each other. Long messages are cut off. If Claude Code ended by itself, its last words are here |
| `claude-1-last-drawing.json` | What the mod drew last for the app, in full |
| `api.jsonl` | Each request of Claude Code, in order. `answer` is what it got: the calls that Claude made, or what it said when they were done. `asked` is what was new in the conversation, such as the result of a call. `settings` is the rest, such as the tools. If there was no answer, `mistake` says why. Long texts are cut off |
| `home` | The home folder of the session: its transcript and saved results in `settings/projects`, and the files of the project |

The number counts the apps that the test has started.

## Change the package

| File | What it does |
| --- | --- |
| `src/mod-test.ts` | Gives a test its session, its terminal and its apps, and keeps what they leave |
| `src/session.ts`, `src/home.ts` | Prepare the folders, the settings and the stand-ins of a session |
| `src/api.ts` | Stands in for the API, and logs what Claude Code asks |
| `src/serve.ts`, `src/tool-answer.ts` | Stand in for a connected server |
| `src/terminal.ts`, `src/screen.ts` | Start Claude Code in a terminal, act as the person in front of it, and find a text on its screen |
| `src/app.ts`, `src/parts.ts` | Start Claude Code as an app does, and find the parts of what a mod draws. The messages between the two aren't documented, so an update of Claude Code can change them |
| `src/drive.ts`, `src/play.ts` | Start a session for an agent, and for a person |
| `src/own-calls.ts` | Adds the calls of the step `call` to a scenario |
| `src/run-session.ts`, `recorder/` | Run such a session, and add the command `/calls`, which is a mod too |
| `src/mod-log.ts` | Reads in the log of Claude Code when a mod is ready, and which parts of it failed. An update can change the words there. Then no session starts, or the tests that begin with "a session fails" fail, in `plugins/call-timeline/test/e2e/drivers.test.ts` |
| `src/wait.ts` | Says how often and how long to look for a change |
| `src/mod.ts`, `src/drawing.ts` | Hold the types that describe a mod, and where it's drawn. Tests for `claude plugin test` can import the types of `@estack/mod-testing/drawing`, but no code |

Run `pnpm run types` in the root of the repository once, because `src/app.ts` needs the types of the mod API. After a change, run the session tests of every mod that uses the package.
