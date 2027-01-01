# Test a mod in a real session

`@estack/mod-testing` starts the Claude Code that you have installed, with your mod in it, and does there what a person does. A stand-in for the API plays Claude, so you need no account. The tools are the real ones. Your own settings and sessions stay as they are.

To see what your mod looks like in a terminal, in the desktop app and in VS Code, [take pictures of it](PICTURES.md).

Use a session for what `claude plugin test` can't show: the prompt box, the screen of a terminal, the messages between an app and Claude Code, what Claude Code stores, what it asks the model, and what it does when the model is slow or fails. Test everything else with `claude plugin test`, which is faster.

## Write the first test

1. Add these to `devDependencies` in the `package.json` of your mod, and run `pnpm install`:

   ```json
   "@estack/mod-testing": "workspace:*",
   "@playwright/test": "catalog:"
   ```

2. Give the tests the TypeScript settings for Node and the types of the mod API, in `test/tsconfig.json`. Without the settings, `pnpm run check` finds type errors in the next file. Without the types, it can't tell you when you misspell the name of an app:

   ```json
   {
     "extends": "../../../tooling/tsconfig/node.json",
     "include": ["**/*.ts", "../plugin/.claude-plugin/types"],
     "exclude": ["out"]
   }
   ```

3. Describe your mod in `test/mod.ts`:

   ```ts
   import path from "node:path";

   import type { Mod } from "@estack/mod-testing";

   export const MOD: Mod = {
     name: "my-mod",
     root: path.join(import.meta.dirname, ".."),
     site: { component: "Pane", id: "my-pane", title: "My pane" },
   };
   ```

   `site` says where your mod draws. For a pane, it has the `id` and the `title` that your mod opens it with. For the place above the prompt box, it's `{ component: "AbovePrompt" }`. The package can't find a mod that draws in another place yet, such as in an answer.

4. Take the settings for Playwright from the package, in `playwright.config.ts`. Also add that file to `include` in the `tsconfig.json` of your mod:

   ```ts
   import { createModConfig } from "@estack/mod-testing";

   import { MOD } from "./test/mod.ts";

   export default createModConfig(MOD);
   ```

5. Write the test in `test/e2e/look.test.ts`. The scenario says what Claude does. Its `answer` gets the whole conversation each time, and returns what Claude says or does next. A call and its result are in there too, but only with their type and the ID of the call. Claude Code adds texts of its own, and in the first turn one of them comes after the prompt. So look for what the person said in all `blocks`, not only in the last one:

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

6. Build your mod, and run the test. It needs no browser:

   ```bash
   pnpm exec vp pack && pnpm exec playwright test --project=sessions
   ```

7. Add the command to `scripts` in the `package.json` of your mod, because `pnpm run verify` doesn't run these tests:

   ```json
   "test:e2e": "vp pack && playwright test --project=sessions"
   ```

## Test it behind an app

`startApp` starts Claude Code as the desktop app or VS Code does. Your mod may look different there, and have other buttons. This test goes into the same file as the first one:

```ts
import { expect } from "@playwright/test";

test("forgets the command when you clear the pane (desktop)", async ({
  startApp,
}) => {
  const app = await startApp({
    app: "desktop",
    columns: 80,
    placement: "dock",
    rows: 40,
  });

  await app.say("Look around.");
  await app.waitFor("ls");
  await app.press("clear");

  await expect.poll(app.read).not.toContain("ls");
});
```

`columns` and `rows` are the room that the app gives to your mod. `placement` says where the app has put your pane, `dock` or `inline`. Leave it out for a mod above the prompt box.

`say` waits until Claude has finished its turn. Your mod can still be at work then, for example because it asks the model. So wait for what it has to show.

`press` takes the `key` that you gave to a `Button` in your mod.

The app itself isn't there, only the Claude Code behind it. So such a test can't show how the app draws your mod, and there are [pictures](PICTURES.md) for that. Nor can it read or click a `Client`, because the app would run that. There's no clipboard, so `$.ui.copy` tells your mod `no-clipboard`.

## Use what a test gets

| Name | What it is |
| --- | --- |
| `terminal` | Claude Code in a terminal without a window. It can `submit` a prompt or a command, or `draft` one without sending it, `press` a key, `click`, `clickText`, `scroll` and `resize`. `read` gives what your mod shows, `readPromptBox` the text in the prompt box, and `readScreen` the whole screen |
| `startApp` | Starts Claude Code as the desktop app or VS Code does. It can `say` a prompt or a command, and `press` a button or `choose` a value by the `key` of the part. `read` gives what your mod shows, `readParts` the parts that it draws, and `fills` what it has put in the prompt box of the app. To look at one part, such as the label of a button, give the parts to `findPart` |
| `session` | The folders of the session in `session.home`, each request that `answer` got in `session.requests`, and what it gave in `session.answers` |
| `scenario`, `window` | What Claude does, and the size of the terminal, which has 160 columns and 44 rows. Choose others with `test.use({ window: { height: 30, width: 90 } })` |

A scenario can also connect servers, set variables, and put a stand-in in the place of a program that mustn't really run, such as `gh`. [`src/session.ts`](src/session.ts) describes how. The types in [`src/index.ts`](src/index.ts) describe the rest.

Every test has a session of its own, in a folder of its own, so all of them can run at once. Your mod starts with the default of each of its settings.

After each action, wait for what it has to change. `waitFor` of a terminal or an app waits up to 10 seconds until your mod shows a text. For all else, use `expect.poll` of Playwright:

- with `read`, for a text that has to go away. It gives `""` when your mod shows nothing
- with `terminal.readPromptBox`, for the prompt box
- with `terminal.readScreen`, for what is elsewhere, such as the answer of a command. The whole screen also has the prompts that were sent already, and they look the same as one in the prompt box

`readWhenStill` reads something until it no longer changes. Use it only where you don't know what to wait for.

A key can press a button of your mod, answer a question, or go to the prompt box:

- Above the prompt box, a digit presses a button only while the box is empty. Claude Code first waits a moment, because you could be typing a longer number. A second key in that moment sends both to the box. So wait for what the first one changes
- In a pane, a key presses a button only after a click into the pane, and until you press `Escape`
- While Claude Code asks something, such as for permission, the key answers that. In the first moment of a question, Claude Code ignores it. So press it again until the question is gone

`draft` writes at the cursor and waits until the prompt box has the text, and `submit` then presses Enter. While Claude Code starts, it can lose an Enter that comes right behind a prompt. That's why `terminal` has no way to write both at once.

## Let Claude be slow, or fail

`answer` can return a promise. So Claude can take its time, or never answer. With a `failure`, the API fails with that status:

```ts
import { setTimeout as wait } from "node:timers/promises";

const SLOW: Scenario = {
  answer: async ({ signal }) =>
    await wait(3000, { words: "Done." }, { signal }),
};

const SILENT: Scenario = {
  answer: async () => await Promise.withResolvers<never>().promise,
};

const OVERLOADED: Scenario = { answer: () => ({ failure: 529 }) };
```

After some failures, Claude Code tries again by itself. Each try asks `answer` again. `signal` aborts when Claude Code stops waiting, for example because the person pressed Escape. Claude Code then puts the prompt back in the prompt box, and `submit` would write the next one behind it. Empty the box first:

```ts
await terminal.press("Escape");
await expect.poll(terminal.readPromptBox).toBe("Look around.");
await terminal.press("Control+u");
```

## Test what your mod asks the model

When your mod calls `$.model.complete({ from: {}, … })`, the conversation goes along, and the request goes to `answer` too. Tell it from the others by a text of your mod's prompt, which is in the last of the `blocks`:

```ts
const asksForColor = ({ blocks }: ModelRequest) =>
  blocks.at(-1)?.text.includes("Name a color") === true;

const COLORS: Scenario = {
  answer: (request) =>
    asksForColor(request) ? { words: "Blue." } : { words: "Finished." },
};
```

With `session.requests`, a test can check what your mod asks, how often, and whether Claude Code gave up before the answer came. Your mod can show that it asks a moment before the request is there. So wait for the request before you click the button that stops it:

```ts
const hasGivenUp = () =>
  session.requests.findLast(asksForColor)?.signal.aborted;

await expect.poll(hasGivenUp).toBe(false);
await terminal.clickText("Stop");
await expect.poll(hasGivenUp).toBe(true);
```

`$.model.complete` without `from` asks in another form, which the package can't answer yet. Then the session fails, and says so.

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

When a part of your mod fails, such as a hook that throws, Claude Code goes on without it, and your test could still pass. The screen shows most of these failures, but not all, such as the one of a timer or of a promise that nothing waits for. The log has those too. So a session fails at its end when its log has such a line, and the error lists it. A `Client` is the exception: an app runs it itself, and `startApp` doesn't do that. Test it with `terminal`.

Each test also leaves these files in its folder in `test/out/e2e/results`:

| File | What it has |
| --- | --- |
| `claude-debug.log`, `claude-1-debug.log` | The log of Claude Code. `latest` is a link to the last one |
| `claude-screen.txt`, `claude-screen.png` | What the terminal showed last. tui-test can't draw every sign, such as "⚗︎". Then there's no picture, and `claude-screen-no-picture.txt` says why |
| `claude-1-messages.log` | What the app and Claude Code said to each other. Long messages are cut off. If Claude Code ended by itself, its last words are here |
| `claude-1-last-drawing.json` | What the mod drew last for the app, in full |
| `api.jsonl` | Each request of Claude Code, in order. It also has those that the package answers by itself, such as the one for a title of the session. `answer` is what it got: what Claude said, the calls that it made, or a failure. It's `null` if Claude Code stopped waiting before that. `asked` is what was new in the conversation, such as the result of a call. `settings` is the rest, such as the tools. If your scenario had no answer, `mistake` says why. Long texts are cut off |
| `home` | The home folder of the session: its transcript and saved results in `settings/projects`, and the files of the project |

The number counts the apps that the test has started.

## Share answers between tests of `claude plugin test`

Nothing is behind a mod in `claude plugin test`, so each test has to answer what the mod asks of Claude Code. `mockClaudeCode` has the answers that most mods need, and keeps the commands and the toasts of your mod. Such a test can only import files of its own mod. So the build of each mod writes what this package has for them into `plugin/test/mod-testing.js`.

To use it in a new mod:

1. Add `"@estack/mod-testing": "workspace:*"` to `devDependencies`, and run `pnpm install`.
2. Give the built file its types, in `plugin/test/mod-testing.d.ts`:

   ```ts
   export * from "@estack/mod-testing/kit";
   ```

3. Call it in your test, and answer only what is special about your mod yourself:

   ```ts
   import { expect, test } from "claude-code/testing";

   import { mockClaudeCode } from "./mod-testing.js";

   test("has a command", async ($, on) => {
     const { commands } = mockClaudeCode(on);

     await $.session.start({
       cwd: "/project",
       isInteractive: true,
       surface: "terminal",
     });

     expect(commands).toEqual(["my-mod"]);
   });
   ```

## Change the package

| File | What it does |
| --- | --- |
| `src/config.ts` | Holds the settings of Playwright for every mod |
| `src/mod-test.ts` | Gives a test its session, its terminal and its apps, and keeps what they leave |
| `src/session.ts`, `src/home.ts` | Prepare the folders, the settings and the stand-ins of a session |
| `src/api.ts` | Stands in for the API, and logs what Claude Code asks |
| `src/serve.ts`, `src/tool-answer.ts` | Stand in for a connected server |
| `src/terminal.ts`, `src/screen.ts` | Start Claude Code in a terminal, act as the person in front of it, and find a text on its screen |
| `src/terminal-colors.ts` | Holds the colors of that terminal, also for its pictures |
| `src/site.ts` | Finds your mod on that screen, by the marks that Claude Code draws around it, such as the `✕` of a pane, or the `[-]` above the prompt box. An update can change them |
| `src/app.ts`, `src/parts.ts` | Start Claude Code as an app does, and read what a mod draws there, as a text or part by part. The messages between the two aren't documented, so an update of Claude Code can change them |
| `src/drive.ts`, `src/play.ts` | Start a session for an agent, and for a person |
| `src/own-calls.ts` | Adds the calls of the step `call` to a scenario |
| `src/run-session.ts`, `recorder/` | Run such a session, and add the command `/calls`, which is a mod too |
| `src/mod-log.ts` | Reads in the log of Claude Code when a mod is ready, and which parts of it failed. An update can change the words there. Then no session starts, or the tests that begin with "a session fails" fail, in `plugins/call-timeline/test/e2e/drivers.test.ts` |
| `src/wait.ts` | Says how often and how long to look for a change |
| `src/pictures/` | Shows what a mod drew in the desktop app, in VS Code and in a terminal, and compares it with approved pictures. `desktop.ts` and `vscode.ts` use the code of the installed apps, which isn't documented, so an update can change it. `search.ts` searches through that code. `terminal-page.ts` writes the cells of a terminal as a page, because tui-test can't draw every sign |
| `src/pictures/checks.test.ts`, `src/pictures/terminal-page.test.ts` | Check those tools. They need the browser of Playwright, so run them with `pnpm run test:visual` |
| `stage/` | The mod that shows a stored drawing in a terminal, for its picture |
| `src/kit.ts` | Has the code for tests of `claude plugin test`, which the build of each mod writes into `plugin/test/mod-testing.js` |
| `src/mod.ts`, `src/drawing.ts` | Hold the types that describe a mod, and where it's drawn |

Run `pnpm run types` in the root of the repository once, because `src/app.ts` needs the types of the mod API. After a change, run the session tests of every mod that uses the package. After one of `src/kit.ts`, run `pnpm run test` in the root instead. After one in `src/pictures`, run `pnpm run test:visual` here, and [compare the pictures of every mod with those from before](PICTURES.md#see-what-a-change-does).
