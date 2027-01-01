# Development

First, [set up the repository](../../CONTRIBUTING.md). That page also says how to try your copy, change the icon and release a version.

Run the commands on this page in `plugins/whats-next`.

| File | What it does |
| --- | --- |
| `src/register.tsx` | Decides when to ask for suggestions, show or hide them |
| `src/settings.ts` | Reads what people set in `/config`. A new setting needs an entry under `userConfig` in `plugin/.claude-plugin/plugin.json`, and a line in this file |
| `src/suggestions.ts` | Holds the request to the model, and reads the reply |
| `src/attendance.ts` | Tells whether someone is there to see suggestions |
| `src/terminal-row.tsx` | Draws them in the terminal |
| `src/lines.ts` | Counts the lines that a text takes, tells whether they split a word, and shares out the free ones |
| `src/app-row.tsx` | Draws them in the desktop app, in VS Code and on phones |
| `src/card-click.tsx` | Makes a whole suggestion clickable in the terminal and the desktop app |
| `src/click-layer.tsx` | Notices a click on a suggestion |
| `src/loading.tsx` | Says that suggestions are on their way, in each app |
| `src/spinner.tsx` | Moves that line in the terminal and the desktop app |
| `src/row-parts.ts` | Holds what they are drawn from: the states of the row and the buttons, and for the terminal the icons and the card frame |
| `src/icon.svg` | The plugin's icon, which `plugin/.claude-plugin/icon.png` is drawn from |
| `plugin/` | What people install. The build adds `hooks/register.js`, `hooks/click-layer.js` and `hooks/spinner.js`. For the tests, it adds `test/mod-testing.js`, which comes from `packages/mod-testing` |
| `plugin/test/world.ts` | Stands in for Claude Code, its clock and the model in the tests of `claude plugin test`, and for the pictures |
| `plugin/test/cases.ts` | Holds what the pictures show: each state of the suggestions, and very long ones |
| `plugin/test/views.ts` | Holds the windows that the pictures are taken in |
| `plugin/test/draw.ts` | Draws those cases in those windows |
| `evals/` | Measures how good the suggestions are |
| `playwright.config.ts` | Says how the tests in `test/` run |
| `test/e2e/` | Checks the mod in real sessions |
| `test/visual/` | Checks what the mod looks like, picture by picture, and compares one with the real VS Code |
| `test/draw.ts` | Stores what `plugin/test/draw.ts` draws, before the pictures are taken |
| `test/claude.ts` | Plays Claude in those sessions. A test or the driver can change what it suggests while the session runs |
| `test/session.fixture.ts` | Starts the session that a test needs |
| `test/mod.ts` | Says what `packages/mod-testing` has to know about the mod |
| `test/drive.ts` | The driver. It lets an agent go through a session, step by step |

## Look at the suggestions in every app

A terminal, the desktop app and VS Code each show the suggestions in another way. This command takes a picture of each case in `plugin/test/cases.ts`, in every window in `plugin/test/views.ts`, and compares it with the one that you approved:

```bash
pnpm run test:visual
```

[The page about pictures](../../packages/mod-testing/PICTURES.md) says what that needs, how to see what your change does, what the pictures don't show, and what to do when one is broken.

The same command runs `test/visual/real.test.ts`. It compares a picture with a screenshot of the real VS Code: how wide the suggestions are, where **Dismiss** ends, and where a long prompt breaks. If it fails after an update, [measure the same parts in VS Code](../../packages/mod-testing/PICTURES.md#compare-your-mod-with-the-real-app).

## Run whole sessions

`pnpm run test` puts stand-ins in the place of Claude Code. So it shows what the mod does, but not what Claude Code makes of that: whether a suggestion arrives in the prompt box, whether a request ends when you dismiss it, and what Claude gets to read. An update of Claude Code can change each of these.

`pnpm run test:e2e` shows it. It starts the Claude Code that you have installed, with the mod in it. A stand-in for the API plays Claude, so you need no account and it costs nothing. Your own settings and sessions stay as they are.

```bash
pnpm run test:e2e
```

Run it after you update Claude Code, and after you change when the mod asks for suggestions, what it asks for, or what a key or a click does. It takes about half a minute, because one test waits until the mod gives up after 20 seconds. For a quicker check, add words from the name of a test:

```bash
pnpm run test:e2e -g "a click"
```

Each test leaves what it did in a folder of its own in `test/out/e2e/results`. [The page of `packages/mod-testing`](../../packages/mod-testing/README.md#find-out-why-a-test-failed) says what each file has.

An agent can't type into your terminal. `pnpm run drive` starts the same session without a window, and does the steps that you name. This command lets the API fail, and shows what `/whats-next` says then:

```bash
pnpm run drive "type:Add a function." "see:Handle decimals" suggest:529 "type:/whats-next" "see:No new suggestions"
```

Each step leaves the screen as a text and as a picture in `test/out/drive/last`. Without a step, the command says which there are.

## Check the quality of the suggestions

The tests can't tell whether a suggestion is useful. After you change the instructions in `src/suggestions.ts`, run this command:

```bash
pnpm run eval
```

It plays nine short conversations as real Claude Code sessions and asks for suggestions after each turn. Then two models rate the suggestions without knowing which version made them. This takes about a minute and a half and counts toward your Claude usage.

Each run also plays a control, `evals/control.ts`: a short prompt with none of the rules in `src/suggestions.ts`. Where the control does as well as your version, `now`, the result says nothing about those rules.

To compare your change with the last commit, save the old file and name it:

```bash
git show HEAD:./src/suggestions.ts > evals/previous.ts
pnpm run eval --against evals/previous.ts
```

`Offers what they sent next` counts the turns where one of the suggestions asks for the same thing as the person's next message in that conversation. In three conversations, the person first questions Claude's answer, for example with "are you sure?".

Under the tables, one line for each of the other versions says how `now` compares with it. It counts the turns where both models find `now` more useful (`better`), where both find it less useful (`worse`), and where they contradict each other (`split`). All other turns are `even`.

If a session ends before every message has an answer, that conversation is left out for every version. If a request for suggestions or a rating fails, for example because of a rate limit, only that turn is left out. The end of the output lists what was left out and why, and the command fails.

Each run is saved in `evals/results/`, with the prompts, the conversations, the replies and the ratings behind the tables. The last line of the output has the path.

The two models see only the names and the prompts, so the tables say nothing about the icons. To check those, look at the `kind` of each suggestion in that file.

A single run shows only large differences. For smaller ones, add `--runs 3`. To check the setting for one or two suggestions, add `--count 1` or `--count 2`.
