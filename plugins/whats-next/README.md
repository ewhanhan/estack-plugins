# What's next

A mod for [Claude Code](https://code.claude.com/docs/en/overview) that suggests what to ask next. After each answer, up to three suggestions appear above the prompt box.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ewhanhan/claude-plugins-estack/main/plugins/whats-next/.github/images/suggestions-dark.png">
  <img alt="Claude answers that a dark mode switch isn't finished. Above the prompt box are three cards: Finish dark mode, Add the dark styles, and Remember the choice. Pressing 1 puts the full prompt of the first card in the prompt box." src="https://raw.githubusercontent.com/ewhanhan/claude-plugins-estack/main/plugins/whats-next/.github/images/suggestions-light.png">
</picture>

## Install

You need Claude Code 2.1.358 or newer. Run this command, then start a new session:

```bash
claude plugin install whats-next --marketplace ewhanhan/claude-plugins-estack
```

During the installation, Claude Code warns that a hook may approve or rewrite every tool call. It says so because it can't check the mod's code. The mod has no hooks on tool calls.

To update the mod, run `claude plugin update whats-next@ewhanhan-plugins`. To remove it, run the same command with `uninstall` instead of `update`.

## Use

While the mod waits for suggestions, it shows **Suggesting…** above the prompt box. You can write your next prompt in the meantime.

While the prompt box is empty, press a number:

- **1**, **2**, or **3** puts that suggestion in the prompt box, where you can edit it before you send it.
- **4** shows only the names, or brings the full prompts back.
- **0** hides the suggestions, or stops waiting for them.

You can also click anywhere on a suggestion. In VS Code and on phones, only its name works. In VS Code, clicking is the only way.

To ask for suggestions yourself, run `/whats-next`. If there are none, it says why.

To change these settings, run `/config`:

- **Suggestions** is the most that you get at a time: 1, 2, or 3.
- **Suggest after each answer** is on at first. Turn it off to get suggestions only when you run `/whats-next`.

## Cost and privacy

After each answer, the mod sends your whole conversation to your session's model again, through your Claude Code account. This counts toward your usage. Most of it usually comes from the [prompt cache](https://code.claude.com/docs/en/prompt-caching), at a lower price.

To stop these requests, turn off **Suggest after each answer** in `/config`. Then only `/whats-next` sends the conversation.

The suggestions are saved with the conversation on your computer. Claude isn't sent them.

The mod turns off Claude Code's own suggestion, the gray text in the prompt box, so that you don't pay for both. When **Suggest after each answer** is off, that one can come back. To turn it off too, use **Prompt suggestions** in `/config`.

## If no suggestions appear

That's normal when **Suggest after each answer** is off, when there's nothing useful to suggest, after you interrupt Claude, and after a turn that you didn't start, such as a `/loop`.

If you never see any, start Claude Code with `claude --debug-file whats-next.log` and look for "No suggestions" in that file. The rest of the line says why.

## Contribute

See [CONTRIBUTING.md](https://github.com/ewhanhan/claude-plugins-estack/blob/main/plugins/whats-next/CONTRIBUTING.md).

## License

[MIT](LICENSE). Claude is made by Anthropic, which did not make or endorse this mod.
