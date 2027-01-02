# estack plugins

Mods for [Claude Code](https://code.claude.com/docs/en/overview). You can install each one alone. For my skills, see [estack](https://github.com/ewhanhan/estack).

| Mod | What it does |
| --- | --- |
| [What's next](plugins/whats-next) | Suggests what to ask next, as buttons above the prompt box |
| [Code card](plugins/code-card) | Puts a copy button on each code block, and on each command in it |
| [Call timeline](plugins/call-timeline) | Lists Claude's tool calls beside your conversation, while they happen |
| [Mermaid card](plugins/mermaid-card) | Draws the Mermaid blocks in Claude's replies as diagrams |

## Install

You need Claude Code 2.1.358 or newer. Run the command of the mod that you want, then start a new session:

```bash
claude plugin install whats-next --marketplace ewhanhan/estack-plugins
claude plugin install code-card --marketplace ewhanhan/estack-plugins
claude plugin install call-timeline --marketplace ewhanhan/estack-plugins
claude plugin install mermaid-card --marketplace ewhanhan/estack-plugins
```

The page of each mod says how to use it, and what it does with your data.

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE). The built files of a mod contain other packages, and the `LICENSE` in its folder has their licenses or says where they are. Claude is made by Anthropic, which did not make or endorse these mods.
