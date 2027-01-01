# Development

First, [set up the repository](../../CONTRIBUTING.md). That page also says how to try your copy, change the icon and release a version.

Run the commands on this page in `plugins/code-card`.

| File | What it does |
| --- | --- |
| `src/register.tsx` | Draws each block as a card |
| `src/copy.ts` | Copies, and keeps which button says "copied" |
| `src/card-rules.ts` | Decides which blocks get a card |
| `src/languages.ts` | Lists the languages that Claude Code draws in colors |
| `src/split-commands.ts` | Splits a shell block into its commands |
| `src/code-card.tsx` | Holds the parts of a card, and how they look |
| `src/copy-button.tsx` | Holds the copy button, and how it looks |
| `src/settings.ts` | Reads what people set in `/config` |
| `src/icon.svg` | The plugin's icon, which `plugin/.claude-plugin/icon.png` is drawn from |
| `plugin/` | What people install. The build adds `hooks/register.js`. For the tests, it adds `test/mod-testing.js`, which comes from `packages/mod-testing` |

## Add a setting

1. Declare it under `userConfig` in `plugin/.claude-plugin/plugin.json`, with a default. Claude Code then shows it in `/config`.
2. Add it to the schema in `src/settings.ts`, under the same name. A test fails when only one of the two has it.
3. Pass it in `src/register.tsx` to the part that needs it. A setting for the look of the buttons goes to `src/copy-button.tsx`.
