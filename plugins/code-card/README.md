# Code card

A mod for [Claude Code](https://code.claude.com/docs/en/overview) that puts copy buttons on the code blocks in Claude's replies. In a shell block, each command gets its own button.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ewhanhan/estack-plugins/main/plugins/code-card/.github/images/card-dark.png">
  <img alt="Claude answers with three git commands in a card. Each command has a copy button at its right, and one in the top edge copies them all. The pointer is on the button of the second command. After a click, that button is a check mark." src="https://raw.githubusercontent.com/ewhanhan/estack-plugins/main/plugins/code-card/.github/images/card-light.png">
</picture>

## Install

You need Claude Code 2.1.358 or newer. Run this command, then start a new session:

```bash
claude plugin install code-card --marketplace ewhanhan/estack-plugins
```

During the installation, Claude Code warns that a hook may approve or rewrite every tool call. It says so because it can't check the mod's code. The mod has no hooks on tool calls.

To update the mod, run `claude plugin update code-card@estack-plugins`. To remove it, run the same command with `uninstall` instead of `update`.

## Use

Click a **⧉** button. The one at the top of a card copies the whole block, and the one beside a command copies that command. It turns into **✓** when the text is on your clipboard.

To change how the mod works, run `/config`:

- **Copy buttons** turns the mod off and on.
- **Button labels** writes `copy`, `copy all` and `copied` beside the icons.
- **Nerd Font icon** shows two pages instead of **⧉**. Turn it on only if your terminal uses a [Nerd Font](https://www.nerdfonts.com). Without one, you might see an empty box.

You get the code as Claude wrote it, without the frame. A line that wraps on the screen doesn't wrap in what you copy.

The mod works only in the terminal, with [fullscreen rendering](https://code.claude.com/docs/en/fullscreen). To turn that on, run `/tui fullscreen`.

## Privacy

The mod asks no model, uses no network and saves no files. It writes to your clipboard only when you click a button.

## If a block has no button

That's normal for three kinds of blocks:

- Code inside a list or a quote, because Claude Code doesn't offer it to mods.
- Plain text that is too wide for the window. It is often a diagram, which a card would break.
- A block that another mod draws, for example as a diagram. The card would hide that drawing.

To copy one of those, run `/copy`.

A shell block that sets a variable or an option, or defines a function, has one button for the whole block, because its other commands might not work alone. A command after `cd` still has its own button, so check which folder you're in before you run it.

## Contribute

See [CONTRIBUTING.md](https://github.com/ewhanhan/estack-plugins/blob/main/plugins/code-card/CONTRIBUTING.md).

## License

[MIT](LICENSE). Claude is made by Anthropic, which did not make or endorse this mod.
