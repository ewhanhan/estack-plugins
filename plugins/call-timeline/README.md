# Call timeline

A mod for [Claude Code](https://code.claude.com/docs/en/overview) that lists Claude's tool calls beside your conversation, while they happen.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ewhanhan/estack-plugins/main/plugins/call-timeline/.github/images/timeline-dark.png">
  <img alt="A conversation on the left, and the timeline on the right. In the timeline, each call is a card. The card of a failed npm test has a red edge and names the failing test, an edit is expanded and shows the change as a colored diff, and the card of a running npm test has an orange edge." src="https://raw.githubusercontent.com/ewhanhan/estack-plugins/main/plugins/call-timeline/.github/images/timeline-light.png">
</picture>

## Install

You need Claude Code 2.1.358 or newer. Run this command, then start a new session:

```bash
claude plugin install call-timeline --marketplace ewhanhan/estack-plugins
```

During the installation, Claude Code may warn that a hook can approve or rewrite every tool call. The mod sees every call, because it lists them. It passes each one on unchanged.

To update the mod, run `claude plugin update call-timeline@estack-plugins`. To remove it, run the same command with `uninstall` instead of `update`.

## Use

The timeline opens at Claude's first tool call, if Claude Code uses the [full screen](https://code.claude.com/docs/en/fullscreen) and the terminal is wide enough. Claude Code decides how wide that is, and asks for less once you have opened the timeline yourself. Anywhere else, run `/timeline` to open it. Once you close it, it stays closed for the rest of the session, or until you run `/timeline` again.

A command is listed by what Claude says it does, such as `Run the tests`. If Claude doesn't say, you see the command itself.

Click a call to see what it did, such as the diff of an edit, or a command and its output. In a terminal, you can also use the keyboard. Run `/timeline`, then press a key:

- **Up** or **Down** goes to another call, or to the filter at the top.
- **Enter** expands the call, or collapses it.
- **Esc** goes back to the prompt box.
- **Ctrl+X**, then **X** closes the timeline.

Below a picture from a file is a link that opens the file, except on Windows. Your terminal decides how to click it. In kitty and WezTerm, hold **Shift**. In Ghostty, hold **Cmd+Shift**, or **Ctrl+Shift** on Linux.

The timeline stays at the newest call. If you scroll up, go to an older call, or expand one, it stays there until you go back to the end.

When subagents work, a line such as `↳ Fix the cart total` says whose calls are below it. At the end of an expanded call of theirs, **Open subagent** shows the subagent's own conversation. Until you go back with **Back to Claude**, what you write in the prompt box goes to that subagent. Claude Code can open a subagent only while it works and, if it works in the background, for about half a minute after. VS Code can't open one from the timeline, so the button isn't there.

To change these settings, run `/config`:

- **Open by itself** is on at first. Turn it off to open the timeline only when you run `/timeline`.
- **Layout** is `cards` at first. With `rows`, only an expanded call has an edge, so you see more calls at once. In VS Code, that's so with `cards` too. You can also run `/timeline rows` or `/timeline cards`.

## Cost and privacy

The mod asks no model for anything, so it uses no tokens.

The newest calls, at most 200, are saved with the conversation on your computer, with their file paths, commands or descriptions of them, and error lines. The mod sends nothing anywhere.

While the mod is on, a web fetch or a web search can't move to the background. The conversation also doesn't show the live output of tools that another mod provides.

## What the timeline can't show

- Calls from before you installed the mod.
- What an older call did, after Claude Code has [compacted](https://code.claude.com/docs/en/how-claude-code-works#when-context-fills-up) the conversation. The call stays in the list.
- What a subagent did, in a session that you forked afterward. Its calls stay in the list.
- The output of a command while several commands run. You see it when the command finishes.
- Pictures, except PNG files in the desktop app, kitty, Ghostty, and iTerm2. iTerm2 draws them only when Claude Code uses the [full screen](https://code.claude.com/docs/en/fullscreen). For another terminal that draws pictures the way kitty does, set `CLAUDE_CODE_FORCE_TERMINAL_IMAGES=1`. Don't set it inside GNU screen, a tmux popup, or a tmux that is older than 3.3 or has `allow-passthrough` off.
- A small picture that a command printed, once about ten more calls have come. In a terminal, only those of subagents are missing. When you resume the session, those of Claude's own calls are there again.
- A large PNG file that Claude Code turned into a JPEG for Claude, when the file is over 2 MB or has changed since.

## Contribute

See [CONTRIBUTING.md](https://github.com/ewhanhan/estack-plugins/blob/main/plugins/call-timeline/CONTRIBUTING.md).

## License

[MIT](LICENSE). The idea comes from [tool-timeline](https://github.com/KROU4/claude-code-mod-showroom/tree/main/mods/tool-timeline) by KROU4. Claude is made by Anthropic, which did not make or endorse this mod.
