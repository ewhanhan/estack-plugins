# Claude plugins

Mods for [Claude Code](https://code.claude.com/docs/en/overview). You can install each one alone.

| Mod | What it does |
| --- | --- |
| [What's next](plugins/whats-next) | Suggests what to ask next, as buttons above the prompt box |
| [Code card](plugins/code-card) | Puts a copy button on each code block, and on each command in it |
| [Call timeline](plugins/call-timeline) | Lists Claude's tool calls beside your conversation, while they happen |

## Install

You need Claude Code 2.1.358 or newer. Run the command of the mod that you want, then start a new session:

```bash
claude plugin install whats-next --marketplace ewhanhan/claude-plugins-estack
claude plugin install code-card --marketplace ewhanhan/claude-plugins-estack
claude plugin install call-timeline --marketplace ewhanhan/claude-plugins-estack
```

The page of each mod says how to use it, what it costs, and what it does with your data.

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE). The built files of a mod contain other packages, and the `LICENSE` in its folder has their licenses. Claude is made by Anthropic, which did not make or endorse these mods.
