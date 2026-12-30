# What's next

A mod for [Claude Code](https://code.claude.com/docs/en/overview) that suggests what to ask next.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ewhanhan/claude-whats-next/main/.github/images/suggestions-dark.png">
  <img alt="Claude answers that a dark mode switch isn't finished. Above the prompt box are three cards: Finish dark mode, Add the dark styles, and Remember the choice. Pressing 1 puts the full prompt of the first card in the prompt box." src="https://raw.githubusercontent.com/ewhanhan/claude-whats-next/main/.github/images/suggestions-light.png">
</picture>

When Claude finishes an answer, up to three suggestions appear above the prompt box. Each is a card with an icon, a short name and the full text of the prompt.

Click a name, or press its number while the prompt box is empty. The full prompt goes into the prompt box, where you can change it before you send it.

To make room for Claude's answer, press 4. Only the names and their icons stay, and 4 brings the full text back:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ewhanhan/claude-whats-next/main/.github/images/names-only-dark.png">
  <img alt="The same three suggestions in one line above the prompt box, with only their icons and names." src="https://raw.githubusercontent.com/ewhanhan/claude-whats-next/main/.github/images/names-only-light.png">
</picture>

The mod remembers this choice for later answers and sessions. If a prompt is the same as its name, only the name is shown.

In a narrow or short terminal, the suggestions are in a list, each name with its prompt under it. If the window is too short for all of them, long prompts end in "…". You still get the full prompt when you pick one.

Press 0 to hide the suggestions. They also go away when you send your next prompt.

When you resume a conversation, its suggestions come back, unless you hid them or picked one.

To ask for suggestions yourself, run `/whats-next`. This helps after a `/loop` or another turn that you didn't start, after you interrupt Claude, and after you hide the suggestions. If there are none, `/whats-next` says why.

In the Claude desktop app, the names are the app's own buttons, and an ✕ hides the suggestions. In VS Code, buttons have no number keys, so click them.

## What the icons mean

The icon shows what kind of step a suggestion is:

| Icon | Step | Icon | Step |
| --- | --- | --- | --- |
| ✚ | Write or build something new | ◎ | Explain, show, review or discuss before anything changes |
| ◐ | Change how it looks | ⚖︎ | Weigh options against each other |
| ⛁ | Change a database, a schema or stored data | ≡ | Write a plan, or split the work into steps |
| ⚙︎ | Change settings, tools or dependencies | ⌕ | Find something in the code or on the web |
| ⚒︎ | Repair something that is wrong | ✎ | Write or update documentation |
| ⛨ | Close a security hole, or protect data | ✂︎ | Rename, simplify, move or remove code |
| ↯ | Make it faster or lighter | ↺ | Take back a change |
| ⚗︎ | Write or extend tests | ↑ | Commit, push or open a pull request |
| ▶︎ | Run or check what is there | ⇧ | Release or deploy |
| → | Accept what Claude offered, or pick one of its options | • | Anything else |

The model that writes the suggestions also picks these labels, so one can be off. Claude gets only the prompt, not the icon.

## Install

You need Claude Code 2.1.358 or newer.

1. Run this command in a terminal:

   ```bash
   claude plugin install whats-next --marketplace ewhanhan/claude-whats-next
   ```

2. Start a new session.

To get a newer version, run this command, then start a new session:

```bash
claude plugin update whats-next@ewhanhan-whats-next
```

To remove the mod:

```bash
claude plugin uninstall whats-next@ewhanhan-whats-next
```

## Change how many suggestions you get

Run `/config`, and set **Suggestions** to 1, 2 or 3. The change applies from Claude's next answer.

## What it sends, and what it costs

After each answer, and each time you run `/whats-next`, the mod asks the model that your session uses what you could ask next. It sends the whole conversation again, with its question at the end, through the account that you use for Claude Code. The question and the reply don't become part of your conversation. The suggestions are saved in the conversation's file on your computer, so that they can come back, but Claude isn't sent them.

This counts toward your usage. After an answer, Claude Code has just sent the same conversation, so most of it usually comes from the [prompt cache](https://code.claude.com/docs/en/prompt-caching), at a lower price. If you run `/whats-next` much later, the cache may have expired, and the request costs more. A longer conversation or a larger model also costs more.

The mod asks for nothing when you run `claude -p`, when you interrupt Claude, or when a subagent finishes.

It also asks for nothing after turns that you didn't start, such as a `/loop`, a scheduled task or a message from another agent. It starts again when you send your next prompt. When a background command from your own turn finishes, you still get suggestions.

After an interruption, or a turn that you didn't start, `/whats-next` still asks.

## Claude Code's own suggestion

In a terminal, Claude Code can show one suggestion of its own, as gray text in the prompt box. The mod turns it off, so that you don't pay for two requests that do the same thing. When you remove the mod, it comes back.

## If no suggestions appear

Sometimes there is nothing useful to suggest, and then nothing appears. To ask again and see why there are none, run `/whats-next`. If you never see any after Claude's answers, start Claude Code with `claude --debug-file whats-next.log` and look for "No suggestions" in that file. The rest of the line says why.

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

| File | What it does |
| --- | --- |
| `src/register.tsx` | Decides when to ask for suggestions, show or hide them |
| `src/suggestions.ts` | Holds the request to the model, and reads the reply |
| `src/attendance.ts` | Tells whether someone is there to see suggestions |
| `src/terminal-row.tsx` | Draws them in the terminal |
| `src/app-row.tsx` | Draws them in the desktop app, in VS Code and on phones |
| `src/row-parts.ts` | Holds the icons, the buttons and the card frame that both use |
| `plugin/` | What people install. The build adds `hooks/register.js` |
| `evals/` | Measures how good the suggestions are |

### Check the quality of the suggestions

The tests can't tell whether a suggestion is useful. After you change the instructions in `src/suggestions.ts`, run this command:

```bash
pnpm run eval
```

It plays nine short conversations as real Claude Code sessions and asks for suggestions after each turn. Then two models rate the suggestions without knowing which version made them. This takes about a minute and a half and counts toward your Claude usage.

Each run also plays a control, `evals/control.ts`: a short prompt with none of the rules in `src/suggestions.ts`. Where the control does as well as your version, `now`, the result says nothing about those rules.

To compare your change with the last commit, save the old file and name it:

```bash
git show HEAD:src/suggestions.ts > evals/previous.ts
pnpm run eval --against evals/previous.ts
```

`Offers what they sent next` counts the turns where one of the suggestions asks for the same thing as the person's next message in that conversation. In three conversations, the person first questions Claude's answer, for example with "are you sure?".

Under the tables, one line for each of the other versions says how `now` compares with it. It counts the turns where both models find `now` more useful (`better`), where both find it less useful (`worse`), and where they contradict each other (`split`). All other turns are `even`.

If a session ends before every message has an answer, that conversation is left out for every version. If a request for suggestions or a rating fails, for example because of a rate limit, only that turn is left out. The end of the output lists what was left out and why, and the command fails.

Each run is saved in `evals/results/`, with the prompts, the conversations, the replies and the ratings behind the tables. The last line of the output has the path.

The two models see only the names and the prompts, so the tables say nothing about the icons. To check those, look at the `kind` of each suggestion in that file.

A single run shows only large differences. For smaller ones, add `--runs 3`. To check the setting for one or two suggestions, add `--count 1` or `--count 2`.

### Release a version

1. Raise `version` in `plugin/.claude-plugin/plugin.json`, and commit it. People get an update only when this number changes.
2. Tag the commit with the same number, and push both:

   ```bash
   git tag -m "Release 0.1.0" v0.1.0
   git push origin main v0.1.0
   ```

GitHub Actions then builds the mod, tests it, and puts it on the `release` branch. People install from that branch, because `main` doesn't contain the built file.

## License

MIT. See [LICENSE](LICENSE). Claude is made by Anthropic, which did not make or endorse this mod.
