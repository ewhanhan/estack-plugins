# Call timeline

A mod for [Claude Code](https://code.claude.com/docs/en/overview) that lists every tool call beside your conversation, while it happens.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ewhanhan/claude-call-timeline/main/.github/images/timeline-dark.png">
  <img alt="A conversation on the left, and the timeline on the right. In the timeline, each call is a card. The card of a failed npm test has a red edge and names the failing test, an edit is expanded and shows the change as a colored diff, and the card of a running npm test has an orange edge." src="https://raw.githubusercontent.com/ewhanhan/claude-call-timeline/main/.github/images/timeline-light.png">
</picture>

Each call is a card: the tool, what it was about, one fact and how long it ran. Finished calls are gray. The others have a colored edge, so they stand out:

| Mark | The call                                         |
| ---- | ------------------------------------------------ |
| ⠋    | Is running                                       |
| ?    | Waits for your permission                        |
| ✓    | Is done                                          |
| ✗    | Failed. The line under it says why               |
| ⊘    | Was refused, by you, a rule, a hook or auto mode |
| ■    | Was stopped before it finished                   |

A call of two seconds or more has a bar, which compares it with the longest one. The time doesn't include the wait for your permission. `↳` marks a call of a subagent.

## See what a call did

Click a call to expand it, and click its first line to collapse it. What you see depends on the tool:

- **Edit and Write**: the change, as a colored diff.
- **Read**: the file in color, with its line numbers. A PNG picture is drawn in kitty, Ghostty and iTerm2. Other terminals that draw pictures the way kitty does may need `CLAUDE_CODE_FORCE_TERMINAL_IMAGES=1`. Of any other picture, you see the name and the size.
- **Bash**: the command and its output. While the command runs, you see [what it has printed so far](#output-of-a-running-command).
- **Agent, web tools and MCP tools**: what Claude asked for, and the answer.

Long texts are cut to 250 lines. **Show in conversation** takes you to the call in the conversation.

## Choose cards or rows

A card takes three lines and a row takes one. To see more calls at once, choose rows:

| Command | What it does |
| --- | --- |
| `/timeline rows` | Shows each call as a row. An expanded call is still a card |
| `/timeline cards` | Shows each call as a card again |

Your choice stays for later sessions. Other sessions that are open follow it too.

## In a small terminal

The timeline adapts to the room it has:

- **Narrow**: it leaves out the bar first, then the fact, then the time, so that you can still read the file name or the command. Expand a call to see its whole path.
- **Low**: it shows rows where fewer than two cards fit, even if you chose cards.
- **Less than 110 columns, or not in full screen**: Claude Code puts it above the prompt box, in a frame of its own.

## Open and close it

The timeline opens by itself at Claude's first tool call, if Claude Code uses the [full screen](https://code.claude.com/docs/en/fullscreen) and the terminal is at least 144 columns wide. When you close it, it stays closed.

To open it yourself, run `/timeline`. This also works while Claude is busy, in smaller terminals and in the apps.

After `/timeline`, the keyboard is in the timeline:

| Key            | What it does                                  |
| -------------- | --------------------------------------------- |
| Up, Down       | Go to another call, or to the filter          |
| Enter          | Expand or collapse the call, or pick a filter |
| Esc            | Go back to the prompt box                     |
| Ctrl+X, then X | Close the timeline                            |

The filter at the top shows all calls, only the running ones, or only the failed ones.

The timeline stays at the newest call, until you go to an older one or expand one. Go back to the end, and it follows again.

## Install

You need Claude Code 2.1.358 or newer.

1. Run this command in a terminal:

   ```bash
   claude plugin install call-timeline --marketplace ewhanhan/claude-call-timeline
   ```

2. Start a new session.

To get a newer version, run this command, then start a new session:

```bash
claude plugin update call-timeline@ewhanhan-call-timeline
```

To remove the mod:

```bash
claude plugin uninstall call-timeline@ewhanhan-call-timeline
```

To open the timeline only with `/timeline`, run `/config` and turn off **Open by itself**.

## What it costs

The mod only watches. It asks no model for anything, so it uses no tokens, and it doesn't change what a tool gets or what Claude gets back.

Claude Code treats some calls differently when a mod watches them. A web fetch or a web search can't move to the background, and the conversation doesn't show the live output of tools that another mod provides.

The list is saved in the conversation's file on your computer, so it is there when you resume. It has the names, file paths, commands and error lines of the newest 200 calls. The mod sends nothing anywhere.

## What it can't show

- Calls from before you installed the mod.
- The details of an older call after Claude Code has [compacted](https://code.claude.com/docs/en/how-claude-code-works#when-context-fills-up) the conversation. The call itself stays in the list.

### Output of a running command

Claude Code has no way for a mod to read the output of a command that still runs. It does write that output to a temporary file, and the timeline reads it there. This isn't documented, so a new version of Claude Code can break it. Then, and when several commands run at once, you see the output when the command finishes.

## Development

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

The tests can't press arrow keys or see what is scrolled into view. After you change `src/timeline.tsx`, try those in a session.

| File | What it does |
| --- | --- |
| `src/register.tsx` | Reads the setting, and starts the two halves below |
| `src/recording.ts` | Lists each call, and follows it until it ends |
| `src/timeline.tsx` | Opens the pane, and handles its keys and clicks |
| `src/pane.tsx` | Draws the frame, the header and the list |
| `src/pane-header.tsx` | Draws the filter and the totals |
| `src/pane-call.tsx` | Draws a call: as a card, as a row, and expanded |
| `src/pane-blocks.tsx` | Draws what an expanded call shows |
| `src/grid.ts` | Decides which columns fit, and how wide they are |
| `src/marks.ts` | Holds the icon and the color of each phase of a call |
| `src/layout.ts` | Names the layouts, keeps the one you chose, and says when cards don't fit |
| `src/tools.ts` | Says for each tool what its calls are about and what they show |
| `src/tool.ts`, `src/blocks.ts` | Hold what those descriptions are made of |
| `src/outcome.ts` | Tells failures, refusals and stopped calls apart |
| `src/calls.ts`, `src/state.ts` | Hold the list, the filters and what is saved |
| `src/uses.ts` | Finds the input and the result of a call |
| `src/live-output.ts` | Reads what a running command has printed |
| `plugin/` | What people install. The build adds `hooks/register.js` |

To show more for a tool, add it to `TOOLS` in `src/tools.ts`. A tool that isn't there shows its input and its answer.

To add a layout, add its name to `LAYOUTS` in `src/layout.ts`, and the component that draws a call in it to `COLLAPSED_CALLS` in `src/pane.tsx`.

### Release a version

1. Raise `version` in `plugin/.claude-plugin/plugin.json`, and commit it. People get an update only when this number changes.
2. Tag the commit with the same number, and push both:

   ```bash
   git tag -m "Release 0.1.0" v0.1.0
   git push origin main v0.1.0
   ```

GitHub Actions then builds the mod, tests it, and puts it on the `release` branch. People install from that branch, because `main` doesn't contain the built file.

## License

MIT. See [LICENSE](LICENSE). The idea comes from [tool-timeline](https://github.com/KROU4/claude-code-mod-showroom/tree/main/mods/tool-timeline) by KROU4. Claude is made by Anthropic, which did not make or endorse this mod.
