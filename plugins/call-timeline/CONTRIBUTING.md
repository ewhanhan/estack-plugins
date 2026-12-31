# Development

You need Node 22.18 or newer, [pnpm](https://pnpm.io), and the `claude` command.

```bash
pnpm install
pnpm run types
pnpm run verify
```

`pnpm run types` downloads the types of the mod API for your version of Claude Code. Run it again after you update Claude Code.

`pnpm run verify` checks, builds and tests the mod. To run only a part, use `pnpm run check` or `pnpm run test`.

To try your copy, start a session with it. The session loads the mod again each time you run `pnpm run build`:

```bash
claude --plugin-dir plugin
```

Files named `terminal-` draw only in a terminal, those named `app-` only in the apps, and those named `pane-` in both.

| File | What it does |
| --- | --- |
| `src/register.tsx` | Starts the four parts below, with the settings they need |
| `src/recording.ts` | Lists each call, and follows it until it ends |
| `src/follow.ts` | Keeps the pane at the newest call, and moves it to others |
| `src/opening.ts` | Opens the pane by itself or for `/timeline`, and keeps it closed when you close it |
| `src/timeline.tsx` | Draws the pane, and handles what you do in it |
| `src/explain.ts` | Finds what an expanded call shows |
| `src/settings.ts` | Reads what people set in `/config`, and changes it for `/timeline` |
| `src/pane-header.tsx` | Draws the filter and the totals |
| `src/pane-list.tsx` | Draws the calls, and says who made them |
| `src/pane-caller.tsx` | Draws the line with the subagent's task |
| `src/pane-button.tsx` | Expands a call when it is pressed, and names the button of an expanded one |
| `src/pane-facts.ts` | Reads what the line of a call says: the fact, the duration and what went wrong |
| `src/pane-blocks.tsx` | Draws what an expanded call shows |
| `src/pane-keys.ts` | Names the parts of the pane that the focus and the scrolling go to |
| `src/terminal-pane.tsx` | Draws the frame, the header and the list in a terminal, and picks cards or rows |
| `src/terminal-call.tsx` | Draws a call in a terminal: as a card, as a row, and expanded |
| `src/terminal-summary.tsx` | Draws the line that tells what a call is about in a terminal |
| `src/terminal-grid.ts` | Decides which columns fit in a terminal, and how wide they are |
| `src/app-pane.tsx` | Draws the header and the list in the apps |
| `src/app-call.tsx` | Draws a call in the apps: as a card, as a row, and expanded |
| `src/app-summary.tsx` | Draws the lines that tell what a call is about in the apps |
| `src/app-grid.ts` | Decides how each call uses the width of the pane in the apps |
| `src/marks.ts` | Holds the icon and the color of each phase of a call |
| `src/layout.ts` | Names the layouts, and says when cards don't fit |
| `src/tools.ts` | Says for each tool what its calls are about and what they show |
| `src/tool.ts`, `src/blocks.ts` | Hold what those descriptions are made of |
| `src/outcome.ts` | Tells failures, refusals and stopped calls apart |
| `src/calls.ts`, `src/state.ts` | Hold the list, the filters and what is saved |
| `src/batch.ts` | Puts changes to the state together, so that many calls at once don't slow each other down. Change the list with `changeCalls` and `changeFlights` from `src/state.ts`, not with `update` |
| `src/uses.ts` | Finds the input and the result of a call |
| `src/reveal.ts` | Decides where the button of an expanded call goes, and goes there |
| `src/file-url.ts` | Writes the address of a file, for a link |
| `src/original-picture.ts` | Reads a PNG file that Claude got as a JPEG, so that it can be drawn |
| `src/flights.ts` | Keeps what the mod knows of the calls that run, so that it's still there after a changed setting loads the mod again |
| `src/live-output.ts` | Reads what a running command has printed |
| `src/text.ts` | Removes terminal codes from texts, and shortens them |
| `src/timing.ts` | Writes durations, and measures their bars |
| `src/stand-in-pane.ts` | Stands in for Claude Code's pane in the tests of `src/follow.ts` |
| `src/stand-in-state.ts` | Stands in for the module `claude-code` in the unit tests |
| `src/icon.svg` | The plugin's icon, which `plugin/.claude-plugin/icon.png` is drawn from |
| `plugin/` | What people install. The build adds `hooks/register.js` |

## Add a tool

A tool that the mod doesn't know shows its input and its answer. To show more for it:

1. Look up its input and its result in `plugin/.claude-plugin/types/claude-code-tools/index.d.ts`. Claude Code writes that file when you start a session with your copy.
2. Describe it with `defineTool` in `src/tools.ts`, and add it to `TOOLS`. For a path, an address or a search, use `lineSchema`.
3. Add an example to the first test in `src/tools.test.ts`.
4. If it runs commands in a shell, add its name to `SHELLS` in `src/live-output.ts`.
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

## Change the icon

Edit `src/icon.svg`, then draw the PNG from it again, and commit both. This needs [resvg](https://github.com/linebender/resvg), for example from `brew install resvg`:

```bash
pnpm run icon
```

The plugin directory keeps the icon from the first time the plugin is saved or submitted there. A later change doesn't reach the listing.

## Check the scrolling in a session

`claude plugin test` can't see where a mod scrolls. The tests of `src/follow.ts` use a stand-in, `src/stand-in-pane.ts`, which moves the way the pane of Claude Code 2.1.358 does. The tests of `src/reveal.ts` have a stand-in for the conversations. Neither can notice when a new version of Claude Code moves in another way.

After you change `src/follow.ts` or `src/reveal.ts`, or update Claude Code, try these in a session with more calls than fit:

1. Run `/timeline`, and let Claude make another call. The timeline goes along.
2. Scroll up, and let Claude make another call. The timeline stays.
3. Scroll back to the end, and let Claude make another call. The timeline goes along again.
4. Let a subagent work in the background, expand one of its calls, and press **Open subagent**. The subagent's conversation appears, at that call.
5. Expand one of Claude's own calls, and press **Show in conversation**. The main conversation appears, at that call.
6. Wait a minute after the subagent has finished, expand one of its calls, and press **Show where it started**. The main conversation goes to the call that started it.
7. Let a subagent start another one, and wait for that one to finish while the first still works. Expand a call of the second, and press **Show where it started**. The first subagent's conversation appears, and the button is now **Back to Claude**. Press it. The main conversation appears.

## Check the output of running commands

Claude Code has no way for a mod to read the output of a command that still runs. It does write that output to a temporary file, and `src/live-output.ts` reads it there. This isn't documented, so a new version of Claude Code can break it. Then people see the output only when the command finishes.

After you update Claude Code, expand a command while it runs, and see whether its output appears.

## Release a version

1. Raise `version` in `plugin/.claude-plugin/plugin.json`, and commit it. People get an update only when this number changes.
2. Tag the commit with the same number, and push both:

   ```bash
   git tag -m "Release 0.1.0" v0.1.0
   git push origin main v0.1.0
   ```

GitHub Actions then builds the mod, tests it, and puts it on the `release` branch. People install from that branch, because `main` doesn't contain the built file.
