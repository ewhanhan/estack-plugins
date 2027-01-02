# Mermaid card

A mod for [Claude Code](https://code.claude.com/docs/en/overview) that draws the [Mermaid](https://mermaid.js.org) blocks in Claude's replies as diagrams, in your terminal. Without it, you see only their source.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ewhanhan/estack-plugins/main/plugins/mermaid-card/.github/images/diagram-dark.png">
  <img alt="Claude answers with a flowchart in a card. It leads from Cart to the question In stock? From there, yes leads to Charge card and Orders, and no leads to Tell customer. A copy button is at the top right of the card. Below it, a command is in a card of its own." src="https://raw.githubusercontent.com/ewhanhan/estack-plugins/main/plugins/mermaid-card/.github/images/diagram-light.png">
</picture>

## Install

You need Claude Code 2.1.358 or newer. Run this command, then start a new session:

```bash
claude plugin install mermaid-card --marketplace ewhanhan/estack-plugins
```

During the installation, Claude Code warns that a hook may approve or rewrite every tool call. It says so because it can't check the mod's code. The mod has no hooks on tool calls.

To update the mod, run `claude plugin update mermaid-card@estack-plugins`. To remove it, run the same command with `uninstall` instead of `update`.

## Use

Ask Claude for a diagram. When the block is complete, you see the diagram as text:

```text
┌───────┐      ┌───◇────┐           ╒═══════╕
│ Start ├─────►◇ Ready? ├─── yes ──►│ Store │
└───────┘      └───◇────┘           ╘═══════╛
```

The text has the colors of your theme, and each series in a chart has its own. If Claude sets colors in the diagram, you see those too, except where they would be hard to read.

If your terminal can show pictures, a picture takes its place a moment later. The mod knows all 41 types of diagram in Mermaid 13.

To copy the source, click **⧉** at the top of the card. It turns into **✓** when the text is on your clipboard. The card and its button need [fullscreen rendering](https://code.claude.com/docs/en/fullscreen). To turn that on, run `/tui fullscreen`.

To always see diagrams as text, run `/config` and turn off **Pictures**.

The mod works only in the terminal, and changes nothing in the desktop app or in VS Code. VS Code draws Mermaid blocks by itself.

## Get pictures

Claude Code can show pictures in kitty, Ghostty, and iTerm2 3.5 or newer. iTerm2 needs fullscreen rendering for it. Inside tmux, pictures need the options `allow-passthrough` and `focus-events`.

The colors of a picture follow your theme in Claude Code. With the theme `auto` or one of your own, a mod can't tell whether the background is dark, so the picture is on white. A diagram that sets a theme keeps it.

## If a diagram stays text or source

It stays text in these cases:

- It has letters that the font of the pictures lacks, such as emoji, `✓`, Chinese, Japanese or Korean.
- As a picture, it would be less than half its size to fit your window. Make the window larger to see it.
- It is in a list, with so many other diagrams in the same message that their pictures would be too large for Claude Code.

You see the source in these cases:

- Mermaid finds a mistake in it.
- It has no picture, and its text is too wide for your window.
- It is in a quote.

## Privacy

The mod asks no model, uses no network and saves no files. It draws everything on your computer. It writes to your clipboard only when you click the button.

## Use it with other mods

While the mod draws a picture, other mods have to wait. For most diagrams this takes less than half a second, and for a large chart with colored areas up to a second. It happens once for each picture. If it bothers you, turn off **Pictures**.

[Code card](https://github.com/ewhanhan/estack-plugins/tree/main/plugins/code-card) puts copy buttons on the other code blocks. You can use both. A block that Mermaid card can't draw gets the card of Code card.

## Contribute

See [CONTRIBUTING.md](https://github.com/ewhanhan/estack-plugins/blob/main/plugins/mermaid-card/CONTRIBUTING.md).

## License

[MIT](LICENSE). The mod contains Mermaid, resvg, the font Arimo and other packages. Their licenses are in `hooks/lib/THIRD_PARTY_NOTICES.txt`, which comes with the mod.

The makers of Mermaid did not make or endorse this mod. Neither did Anthropic, which makes Claude.
