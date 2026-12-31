# An expanded call

A press on a call shows what it did, below its line: the diff of an edit, the lines of a file, a command and its output, a picture, or the text of a web page. Only one call is expanded at a time. Long output shows its end, everything else its start, and a line says how much is hidden.

## Sub-features

- `expand-tools`: each kind of tool shows its input and its result in its own way. A tool that the timeline doesn't know shows JSON.
- `expand-described`: a Bash or PowerShell call that Claude described shows the whole description, and below it the command.
- `expand-running`: a running command shows its latest output, once a second.
- `expand-later`: an older call shows the same as a new one, also in a resumed session.
- `expand-pictures`: the desktop app draws PNG files, and so do some terminals. VS Code writes the name.
- `expand-room`: in every width, the text stays inside the box, with some room to the edge.

## How to get to it (user POV)

- Click a call, or press Enter while it has the focus. Do it again to collapse it.
- In the desktop app, code and output have a button that copies them.

## Driving it with pnpm run drive

Preconditions: for the pictures, Chromium, the desktop app and VS Code are installed.

- **Every real call, in every app.** `pnpm run test:e2e --project=sessions -g "shows|a click expands"`. It compares what each call shows with an approved text: right after its turn, later, and in a resumed session.
- **One call, closely.** `pnpm run drive turn "click:seq 1 20000" "see:earlier output"`. Below the command, it says that there was earlier output, and then has the last lines.
- **A running command.** `pnpm run drive "type:Make the next calls." "see:echo early" "click:echo early"`. The picture of step 3 has the turning sign, and below the command already `early`.
- **What looks different.** `pnpm run test:visual -g "a change|a failure|a picture|a web page|a wide table"`. Read the sheets.
- **Room in the box.** `pnpm run test:visual -g "leaves room|fill a card"` measures it in VS Code and in the desktop app. `pnpm run test:e2e -g "has room for"` draws every real call in every width.
- **What Claude Code told the timeline.** `pnpm run drive turn turn type:/calls see:Wrote`. Then read `test/out/drive/last/calls.json`: `hook` is what a new call shows, `conversation` what an older one shows.

## Gotchas

- The newest calls come from the memory of the mod, older ones from the conversation. A mistake in how it reads the conversation shows only in older calls, so take another turn before you look.
- Only in a resumed session does everything come from the conversation. For the terminal, no test does that.
- The desktop app and VS Code get less from Claude Code than a terminal does. When something is missing only there, that's often why.
- `echo later` ran in the background, so "No output" is right for it.
- PowerShell is a stand-in, which knows only `Write-Output '…'`, `1..20`, `Start-Sleep 6`, `exit 3` and `$null`, with `; ` between them. Any other command fails, and says so. What Claude Code makes of its output is real. What PowerShell itself prints isn't.
- While two commands run, neither shows its output before it ends.
- A few things have no real call: the web tools, tables in Markdown, long diffs, and calls that were refused or stopped. The pictures and `pnpm run test` have those.
- Whether a terminal draws a picture, and what a click on the link below it does, only a real terminal shows: kitty, Ghostty or iTerm2.
