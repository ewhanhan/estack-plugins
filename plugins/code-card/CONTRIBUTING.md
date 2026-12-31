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
| `src/register.tsx` | Draws each block as a card |
| `src/copy.ts` | Copies, and keeps which button says "copied" |
| `src/card-rules.ts` | Decides which blocks get a card |
| `src/split-commands.ts` | Splits a shell block into its commands |
| `src/code-card.tsx` | Holds the parts of a card, and how they look |
| `src/copy-button.tsx` | Holds the copy button, and how it looks |
| `src/settings.ts` | Reads what people set in `/config` |
| `src/icon.svg` | The plugin's icon, which `plugin/.claude-plugin/icon.png` is drawn from |
| `plugin/` | What people install. The build adds `hooks/register.js` |

## Add a setting

1. Declare it under `userConfig` in `plugin/.claude-plugin/plugin.json`, with a default. Claude Code then shows it in `/config`.
2. Add it to the schema in `src/settings.ts`, under the same name. A test fails when only one of the two has it.
3. Pass it in `src/register.tsx` to the part that needs it. A setting for the look of the buttons goes to `src/copy-button.tsx`.

## Change the icon

Edit `src/icon.svg`, then draw the PNG from it again, and commit both. This needs [resvg](https://github.com/linebender/resvg), for example from `brew install resvg`:

```bash
pnpm run icon
```

The plugin directory keeps the icon from the first time the plugin is saved or submitted there. A later change doesn't reach the listing.

## Release a version

1. Raise `version` in `plugin/.claude-plugin/plugin.json`, and commit it. People get an update only when this number changes.
2. Tag the commit with the same number, and push both:

   ```bash
   git tag -m "Release 0.1.0" v0.1.0
   git push origin main v0.1.0
   ```

GitHub Actions then builds the mod, tests it, and puts it on the `release` branch. People install from that branch, because `main` doesn't contain the built file.
