# Development

First, [set up the repository](../../CONTRIBUTING.md). That page also says how to try your copy, change the icon and release a version.

Run the commands on this page in `plugins/mermaid-card`.

| File | What it does |
| --- | --- |
| `src/register.tsx` | Draws each Mermaid block, and the messages that have one in a list |
| `src/view.ts` | Chooses between a picture, text and the source for all diagrams of a drawing |
| `src/mermaid.ts` | Draws a diagram as text or as an SVG, with Mermaid |
| `src/colors.ts` | Chooses the colors of a diagram as text |
| `src/pictures.ts` | Draws the pictures one after another, and keeps them |
| `src/picture-size.ts` | Decides how large a picture is, and whether it is raw pixels or a PNG |
| `src/rasterize.ts` | Turns an SVG into pixels. Only this file knows resvg |
| `src/png.ts` | Makes a PNG in short pieces |
| `src/font.ts` | Lists the letters that the font has |
| `src/picture-support.ts` | Finds out whether the terminal can show pictures, with a test picture |
| `src/terminal.ts` | Reads the size of a cell, and whether the theme is dark |
| `src/redraws.ts` | Has Claude Code draw a diagram again |
| `src/queue.ts` | Passes work from a drawing on to the session, such as making a picture |
| `src/fences.ts` | Finds the diagrams in lists, and takes a message apart around them |
| `src/cache.ts` | Keeps values up to a total size |
| `src/diagram-card.tsx` | Holds the parts of a card, and how they look |
| `src/copy.ts` | Copies, and keeps which button says "copied" |
| `src/settings.ts` | Reads what people set in `/config` |
| `src/notices/` | Has the licenses of what is in `resvg.wasm`, because its package has none |
| `src/icon.svg` | The plugin's icon, which `plugin/.claude-plugin/icon.png` is drawn from |
| `plugin/test/diagrams.ts` | Has a diagram of each type |
| `plugin/` | What people install. The build adds `hooks/register.js` and `hooks/lib`. For the tests, it adds `test/library.js` and `test/mod-testing.js` |

These files know nothing about Claude Code: `cache.ts`, `fences.ts`, `font.ts`, `mermaid.ts`, `picture-size.ts`, `png.ts` and `queue.ts`. Keep it so, because then they can be tested and changed without it.

## Know the limits

- Claude Code takes files of up to 1 MiB. Mermaid is larger, so [`tooling/library.ts`](../../tooling/library.ts) splits it.
- All mods share one thread. While resvg draws, no other mod can do anything. Code in a mod runs about 30 times slower than in Node, so measure in a real session. A radar chart of one million pixels takes a second there. For this reason, a PNG has at most 1.5 pixels for each one of the terminal, and two million in total.
- resvg 2.6.2 can't draw a picture in strips, with a pause after each. It crashes on some of them, such as those of a Sankey diagram.
- All pictures in one block or message can have 2 MiB together.
- Claude Code can ask for a drawing again before the last one is done. It then cuts off the last one, with all that it has started. So a drawing leaves longer work to `src/queue.ts`. `claude plugin test` never cuts a drawing off, so test this in a real session: change the width of the window while a reply with several diagrams in a list appears.
- For text, Claude Code draws colors in hex, but not names such as `pink`. So `src/colors.ts` turns each color of a diagram into hex.
- Claude Code draws each part around a diagram in a list by itself. It gives letters to a numbered list inside another one, but after a diagram it no longer knows that. There, the items go on with numbers: a, then 2.

## Update a package

- **Mermaid:** in `pnpm-workspace.yaml`, give `mermaid` and `@mermaid-js/core` the same new version. Then run `pnpm install`. Add new types to `plugin/test/diagrams.ts`, and change the number of types in the README.
- **resvg:** `src/notices/resvg-wasm.txt` is for version 2.6.2 alone. For another version, write down its sources and the licenses of what is in it.

Then run `pnpm run verify`, and look at a few diagrams in a real session. The tests don't see whether a diagram looks right.
