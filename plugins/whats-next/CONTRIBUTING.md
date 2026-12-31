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
| `plugin/` | What people install. The build adds `hooks/register.js`, `hooks/click-layer.js` and `hooks/spinner.js` |
| `evals/` | Measures how good the suggestions are |

## Change the icon

Edit `src/icon.svg`, then draw the PNG from it again, and commit both. This needs [resvg](https://github.com/linebender/resvg), for example from `brew install resvg`:

```bash
pnpm run icon
```

The plugin directory keeps the icon from the first time the plugin is saved or submitted there. A later change doesn't reach the listing.

## Check the quality of the suggestions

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

## Release a version

1. Raise `version` in `plugin/.claude-plugin/plugin.json`, and commit it. People get an update only when this number changes.
2. Tag the commit with the same number, and push both:

   ```bash
   git tag -m "Release 0.1.0" v0.1.0
   git push origin main v0.1.0
   ```

GitHub Actions then builds the mod, tests it, and puts it on the `release` branch. People install from that branch, because `main` doesn't contain the built file.
