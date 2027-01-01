# Development

First, [set up the repository](../../CONTRIBUTING.md). That page also says how to try your copy, change the icon and release a version.

Run the commands on this page in `plugins/call-timeline`.

Files named `terminal-` draw only in a terminal, those named `app-` only in the apps, and those named `pane-` in both.

| File | What it does |
| --- | --- |
| `src/register.tsx` | Starts the four parts below, with the settings they need |
| `src/recording.ts` | Lists each call, and follows it until it ends |
| `src/follow.ts` | Keeps the pane at the newest call, and moves it when you choose a filter or expand a call |
| `src/opening.ts` | Opens the pane by itself or for `/timeline`, and keeps it closed when you close it |
| `src/timeline.tsx` | Draws the pane, and handles what you do in it |
| `src/explain.ts` | Finds what an expanded call shows |
| `src/settings.ts` | Reads what people set in `/config`, and changes it for `/timeline` |
| `src/pane-header.tsx` | Draws the filter and the totals |
| `src/pane-list.tsx` | Draws the calls, and says who made them |
| `src/pane-caller.tsx` | Draws the line with the subagent's task |
| `src/pane-button.tsx` | Expands a call when it is pressed, and names the button of an expanded one |
| `src/pane-facts.ts` | Reads what the line of a call says: the fact, the duration and what went wrong. Measures the column of the tool names |
| `src/pane-blocks.tsx` | Draws what an expanded call shows |
| `src/pane-keys.ts` | Names the parts of the pane that the focus and the scrolling go to |
| `src/terminal-pane.tsx` | Draws the frame, the header and the list in a terminal, and picks cards or rows |
| `src/terminal-call.tsx` | Draws a call in a terminal: as a card, as a row, and expanded |
| `src/terminal-summary.tsx` | Draws the line that tells what a call is about in a terminal |
| `src/terminal-grid.ts` | Decides which columns fit in a terminal, and how wide they are |
| `src/terminal-blocks.ts` | Changes what an expanded call shows where a terminal draws it badly: tables that are too wide for the pane |
| `src/app-pane.tsx` | Draws the header and the list in the apps |
| `src/app-call.tsx` | Draws a call in the apps: as a card, as a row, and expanded |
| `src/app-summary.tsx` | Draws the lines that tell what a call is about in the apps |
| `src/app-grid.ts` | Decides how each call uses the width of the pane in the apps |
| `src/app-blocks.ts` | Changes what an expanded call shows where an app draws it badly: line numbers that the desktop app cuts off, and blocks that don't fill the card there |
| `src/marks.ts` | Holds the icon and the color of each phase of a call |
| `src/layout.ts` | Names the layouts, and says when cards don't fit |
| `src/tools.ts` | Says for each tool what its calls are about and what they show |
| `src/shells.ts` | Lists the tools that run a command and answer like Bash |
| `src/tool.ts`, `src/blocks.ts` | Hold what those descriptions are made of |
| `src/outcome.ts` | Tells failures, refusals and stopped calls apart |
| `src/calls.ts`, `src/state.ts` | Hold the list, the filters and what is saved |
| `src/batch.ts` | Puts changes to the state together, so that many calls at once don't slow each other down. Change the list with `changeCalls` and `changeFlights` from `src/state.ts`, not with `update` |
| `src/uses.ts` | Finds the input and the result of a call |
| `src/saved-answer.ts` | Puts back what is missing from a result. Behind an app, Claude Code empties some of the saved ones, and of a large output every result has only the start |
| `src/notebook.ts` | Takes the cells out of the text that Claude gets for a notebook |
| `src/conversation.ts` | Finds the conversation that the button of an expanded call opens, and opens it |
| `src/paths.ts` | Splits a path into its folder and its name, and leaves out the folder of the project, on Windows too |
| `src/file-url.ts` | Writes the address of a file, for a link |
| `src/pictures.ts` | Describes a picture, and reads one that a command printed |
| `src/original-picture.ts` | Reads a PNG file that Claude got as a JPEG, or whose saved result is empty, so that it can be drawn |
| `src/flights.ts` | Keeps what the mod knows of the calls that run, so that it's still there after a changed setting loads the mod again |
| `src/live-output.ts` | Reads what a running command has printed |
| `src/file-end.ts` | Reads the last lines of a file |
| `src/text.ts` | Removes terminal codes from texts, and shortens them |
| `src/timing.ts` | Writes durations |
| `src/stand-in-pane.ts` | Stands in for Claude Code's pane in the tests of `src/follow.ts` |
| `src/stand-in-state.ts` | Stands in for the module `claude-code` in the unit tests |
| `src/icon.svg` | The plugin's icon, which `plugin/.claude-plugin/icon.png` is drawn from |
| `plugin/` | What people install. The build adds `hooks/register.js`. For the tests, it adds `test/mod-testing.js`, which comes from `packages/mod-testing` |
| `plugin/test/cases.ts` | Holds the sessions that the pane is checked and drawn with |
| `plugin/test/views.ts` | Holds the windows that the pane is drawn in |
| `plugin/test/pictures.ts` | Holds the pictures that those sessions read |
| `playwright.config.ts` | Says how the tests in `test/` run |
| `test/visual/` | Draws the pane as each app does, and compares the pictures |
| `test/e2e/` | Lets Claude Code make real calls, and checks what the pane then shows |
| `test/fixtures/` | Starts the session that a test needs, and ends it |
| `test/pages/` | Does what a person does with the timeline, in a terminal and in an app |
| `test/mod.ts` | Says what the drivers of `packages/mod-testing` have to know about the timeline, such as where it is on the screen |
| `test/helpers/` | Holds the calls and the project of the sessions, lets the mod draw its cases, and makes the pictures of the README |

A test of a file in `src/` is beside that file. `claude plugin test` finds only the tests in `plugin/`, so those of the whole mod are there. The name of a test ends with `.test.ts`, and that of a step that other tests need first with `.setup.ts`. The linter refuses `.spec.ts`, and a folder with the name `tests`.

## Add a tool

A tool that the mod doesn't know shows its input and its answer. To show more for it:

1. Look up its input and its result in `plugin/.claude-plugin/types/claude-code-tools/index.d.ts`. Claude Code writes that file when you start a session with your copy.
2. If it runs a command and answers like Bash, add it to `SHELLS` in `src/shells.ts`. If not, describe it with `defineTool` in `src/tools.ts`, and add it to `TOOLS`. For a path, an address or a search, use `lineSchema`. For a description, use `descriptionSchema`, which refuses a blank one.
3. Add an example to the first test in `src/tools.test.ts`.
4. If it isn't in `SHELLS`, but Claude Code writes its output to a file while it runs, as for Monitor, add it to `hasLiveOutput` in `src/live-output.ts`.
5. Let Claude use it in a session, and expand the call. No check notices a field with a wrong name. The call then looks like one of a tool that the mod doesn't know.

## Add a setting

1. Add it under `userConfig` in `plugin/.claude-plugin/plugin.json`, with a default.
2. Add it to `settingsSchema` in `src/settings.ts`, with the same name and the same choices. If they differ, the mod doesn't load. `src/settings.test.ts` checks that for every setting.
3. In `src/register.tsx`, pass it to the part that needs it.
4. Describe it in `README.md`, where the other settings are.

## Add a layout

1. Add its name to `LAYOUTS` in `src/layout.ts`, and to the options of `layout` in `plugin/.claude-plugin/plugin.json`. Describe it there too.
2. For terminals, write the component that draws a call in it in `src/terminal-call.tsx`, and add it to `COLLAPSED_CALLS` in `src/terminal-pane.tsx`.
3. For the apps, add its spacing and its edge to `APP_LAYOUTS` in `src/app-call.tsx`.
4. If a call takes fewer lines in it than in a card, change `fitLayout` in `src/layout.ts`. In a terminal, that shows rows when the pane is too low for two cards.
5. Describe it in `README.md`, where the other layouts are.
6. Add its name to `NAMED` in `plugin/test/cases.ts`. Then `pnpm run test` checks it too.
7. [Look at it in every app](#look-at-the-pane-in-every-app).

## Look at the pane in every app

`pnpm run test` checks every layout with every case in `plugin/test/cases.ts`, in panes of 16 to 200 columns, or of 20 to 200 in the apps. The pane has to list every call, and nothing may be wider than the pane. That works on every computer, but it can't tell whether the pane looks good.

`pnpm run test:visual` draws pictures of the same cases as the terminal, the desktop app and VS Code show them, each in several widths. It needs a Mac with the desktop app, and VS Code with the Claude Code extension. It also needs a browser, which you install once:

```bash
pnpm exec playwright install chromium
```

1. Before you change anything, store how the pane looks now. `before` is a name that you choose:

   ```bash
   BASELINE=before pnpm run test:visual -u all
   ```

2. Make your change, and compare the pane with that:

   ```bash
   BASELINE=before pnpm run test:visual
   ```

3. Open `test/out/visual/overview.html`. Pictures with a pink outline are new, changed or broken. A changed one shows how it was, how it is, and the difference. It also says how many pixels differ, by how much and where, because a few pixels at the edge of a letter are easy to miss. A broken one says why, for example that a text sticks out of its card. To see one case alone, choose it at the bottom of the page.

   When many changed, `test/out/visual/changes.html` helps to find out what your change did. It has only the parts that differ, before and now, and a pink line shows where in them. It leaves out what is around them, so look at the whole pictures before you approve them.

4. If they look as you want, approve them with `pnpm run test:visual -u all`. With `-u` alone, a picture that is nearly the same as before stays unapproved.

To draw only some of them, add a part of their name, for example `pnpm run test:visual -g "a change"`.

To see one changed picture closely, open the report of Playwright, which is about your last run. It has a slider between before and now, and each step of the test:

```bash
pnpm exec playwright show-report test/out/report
```

The approved pictures stay on your computer, in `test/visual/__snapshots__`. They depend on your fonts and on the versions of your apps, so an update of an app can change them too. That's why you compare with a baseline, and not with them. Each baseline has a folder in `test/out/baselines`, and the approved pictures stay as they are. `BASELINE` can also be the whole path of a folder with pictures, for example of another copy of the repository.

To find out whether a picture comes out the same each time, draw it several times:

```bash
pnpm run test:visual -g "a change" --repeat-each=10
```

One that varies is in the overview once for each way in which it came out, with how often. The end of the run lists it under `Not the same each time`.

To check another session, add it to `CASES` in `plugin/test/cases.ts`. Use values that people really have, such as a path of pnpm or a server that has run for days. To draw another width, add a window to `VIEWS` in `plugin/test/views.ts`.

### Where the pictures come from

`packages/mod-testing` of this repository has the code for all of this. `claude plugin test` runs the mod, and `test/helpers/pictures/draw.ts` stores what it draws. The kit runs every test in a folder. That's why `plugin/test/draw.ts` isn't named like a test: `test/helpers/pictures/draw.ts` makes a copy of the plugin without the other tests, and gives it the name of one there. For the terminal, the mod in `packages/mod-testing/stage` shows that in the Claude Code that you have installed, with a home folder of its own. A browser then draws what is in the cells of the terminal. For the desktop app and VS Code, a browser shows it with the code of the app that you have installed. That code is read from the app each time. Don't copy it into this repository.

None of this is documented, so an update can move what these pictures need. The run then stops, and says what is missing and which file looks for it. To find out where that is now, search through the code of the app, which is `desktop`, `vscode` or `terminal`:

```bash
pnpm --filter mod-testing run search desktop "structuredPatch"
```

It shows the first ten places, with 300 characters before and after each. Add a number for more or fewer. In the program for the terminal, it finds only texts, because the code there is compiled.

`test/visual/real.test.ts` compares sizes and line breaks with those in screenshots of the real apps. The drawings in `test/visual/real` are what the mod drew when those were taken, so they can have parts that it no longer draws. If the test fails after an update, open the timeline in the app, and measure the same parts there: how high a card is, how wide a button is, and where a long command breaks. If the app has changed, correct the numbers in the test. If it hasn't, `packages/mod-testing` draws it wrong.

### What the pictures don't show

- What happens when you click or scroll, and what real calls look like. For both, [run whole sessions](#run-whole-sessions).
- The mobile apps.
- Pictures in the terminal. They are missing in these pictures only.
- How your own terminal draws a text. These pictures have the font Menlo, and colors that are easy to read. They don't join Arabic letters, and some terminals do.
- The name of a picture in VS Code, which doesn't draw pictures. Claude Code writes the name there instead.
- What is below the visible part of the pane. In a low terminal, an expanded call can be there.
- Light mode and rows, except for a few cases. To see another case that way, add `alsoIn` to it in `plugin/test/cases.ts`. The lowest terminal always shows rows, because it has no room for cards.
- The exact colors of code in VS Code. The pictures have those for a theme that it doesn't know.
- The exact height of wrapped lines in VS Code. They are 16 pixels apart in the pictures, and 15 in the app.
- How close the calls are to each other in VS Code. VS Code moves them closer together when they don't fit into the pane. In the pictures, the pane is higher than in the app, so another number of lines can decide that.

## Run whole sessions

The tests of `src/` and the pictures use calls that somebody wrote down. The tests of `src/follow.ts` and `src/conversation.ts` also have stand-ins: one for a pane that scrolls the way that of Claude Code 2.1.358 does, and one for the conversations. None of them can notice when a new version of Claude Code stores its calls or scrolls in another way.

`pnpm run test:e2e` can. It starts the Claude Code that you have installed, with the mod in it. A stand-in for the API makes Claude and a subagent use about fifty tools. The tools are the real ones, so their results are too. Only PowerShell is a stand-in, `test/helpers/session/powershell.ts`, so you needn't install it. You need no account, and your own settings and sessions stay as they are.

| Project | What it checks | What it needs |
| --- | --- | --- |
| `sessions` | The line of every call, and what it shows when it's expanded: right after its turn, later, and in a resumed session. Also the filter, and in a terminal the clicks, the keys, the scrolling, and **Open subagent** | `claude` |
| `pictures` | Whether every call has room in each app and width. It leaves a picture of each | The same as `pnpm run test:visual` |
| `drawings` | Nothing. It stores what `pictures` draws, and always runs before it | `claude` |

Run all of it after you update Claude Code, and after you change what the mod reads from a call. That takes about two minutes. For a quicker check, run only the sessions, or only those with a certain name:

```bash
pnpm run test:e2e --project=sessions
```

```bash
pnpm run test:e2e --project=sessions -g scroll
```

### When a session shows something else

`test/e2e/__snapshots__` has what each call has to show, as a text that you can read. It has no durations, because they are other ones each time. If the pane now shows something else, the run says which lines differ. If the new text is right, approve it, and commit the file with your change:

```bash
pnpm run test:e2e --project=sessions -u
```

Then run it again without `-u`. The three tests of an app share a text, and only that shows whether they agree on the new one.

Each test leaves what it did in a folder of its own in `test/out/e2e/results`, also when it passes. The next run removes it. [The page of `packages/mod-testing`](../../packages/mod-testing/README.md#find-out-why-a-test-failed) says what each file has. If a text differs, `desktop-actual.txt` has what the pane showed, and `desktop-expected.txt` what it has to show. When a test fails, [the report](#look-at-the-pane-in-every-app) has all of these files but `home`, below the steps of the test.

A resumed session has files with `claude-2` too. The pictures are in `test/out/e2e/pictures`, and the drawings that they were made from in `test/out/e2e/drawings`. Their names end with the ID of the call, such as `toolu_turn2_4`. The texts, the logs and the transcript have the same ID, so you can search for it everywhere.

### Click through a session yourself

```bash
pnpm run play
```

This starts Claude Code in your terminal, with the calls and the stand-ins of the tests. Claude makes the calls of the first turn by itself. For each of the other four, write `Make the next calls.` Your own settings and sessions stay as they are here too.

`/calls` writes all that a mod gets to know about each call to `test/out/play/calls.json`. `hook` is what the mod got when the call ended. `conversation` is what the conversation has of it now, which can be less. After `/exit`, the log and the home folder of the session are beside that file, until you start the next one.

An agent can't type into your terminal. `pnpm run drive` starts the same session without a window, and does the steps that you name. Without a step, it says which there are:

```bash
pnpm run drive turn "click:sleep 0.2" "see:No output"
```

Each step leaves the screen as a text and as a picture in `test/out/drive/last`.

You can also write down the calls of a session with the real Claude, for example of a tool that the tests don't have:

```bash
CALLS_FILE="$PWD/test/out/calls.json" claude --plugin-dir plugin --plugin-dir ../../packages/mod-testing/recorder
```

### Add a call or an app

To check another call, add it to `test/helpers/session/calls.ts`, and the files it needs to `test/helpers/session/project.ts`. To let a connected server answer something else, change `TOOLS` in `test/helpers/session/scenario.ts`. If it's a command for PowerShell, `test/helpers/session/powershell.ts` has to know it, or the call fails. Then approve the texts. To only try a call, [drive a session](#click-through-a-session-yourself) with `call:`.

The messages between an app and Claude Code aren't documented. If an update changes them, correct `packages/mod-testing/src/app.ts`. It stops with the error that Claude Code answered, and `claude-1-messages.log` has the message before it.

### What to try by hand

After you change `src/follow.ts` or `src/conversation.ts`, or update Claude Code:

1. In the desktop app, let a subagent work in the background. As soon as it has finished, expand its last call, and click **Open subagent**. The subagent's conversation appears.
2. Click **Back to Claude**. The subagent's calls have that button for as long as its conversation is on screen.
3. Wait a minute after the subagent has finished, and expand one of its calls again. It has no button.

## Draw the pictures of the README again

```bash
pnpm run images
```

This plays the session in `test/helpers/readme/shop.ts` twice, and replaces both pictures in `.github/images`. It needs a Mac with `claude`, and the browser of `pnpm run test:visual`. The times and the word beside the spinner are different each time, so commit new pictures only when the pane looks different.

## Check the output of running commands

Claude Code has no way for a mod to read the output of a command that still runs. It does write that output to a temporary file, and `src/live-output.ts` reads it there. This isn't documented, so a new version of Claude Code can break it. Then people see the output only when the command finishes.

After you update Claude Code, expand a command while it runs, and see whether its output appears.
