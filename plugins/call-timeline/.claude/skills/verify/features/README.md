# What the timeline does, and how to check it

One file for each thing that people do with the timeline. Read this page first, and then the file of what you changed.

## Before you start

- [What the skill needs](../SKILL.md#what-it-needs) is installed.
- The mod is built from the code that you want to check. `pnpm run drive`, `pnpm run test`, `pnpm run test:visual` and `pnpm run test:e2e` build it. `claude plugin test .` alone, in `plugin/`, doesn't, and then it checks the build before.
- One drive passes: `pnpm run drive turn "click:sleep 0.2" "see:No output"`.

## How to drive

- Each drive starts a new session with an empty home folder. Nothing is left from the one before, and the settings and sessions of the user stay as they are.
- Claude is a stand-in that makes the same calls each time. Its tools are the real ones. `turn` makes the calls of the next turn:

  | Turn | Calls | Useful ones |
  | --- | --- | --- |
  | 1 | Bash | `echo early; sleep 4` runs in the background, `echo 'AssertionError…` fails, `seq 1 20000` is long |
  | 2 | Read | pictures, a notebook, `missing.ts` fails |
  | 3 | Write, Edit, NotebookEdit, Read | a diff, a failed edit, a PDF |
  | 4 | A connected server, ToolSearch, Monitor, PowerShell | JSON, a picture, `refuse` fails |
  | 5 | Agent | its subagent makes calls of its own, one of the last reads `empty.txt` |

  `test/helpers/session/calls.ts` has all of them. `call:` makes one that isn't there.

- `click:` finds only what is in sight, and takes the first place from the top. If it doesn't find a text, look at the step before it: names are cut with "…", more in a narrow terminal.
- `see:` and `gone:` look at the whole screen, so also at the conversation beside the pane. Choose a text that only the pane has, such as `All ▾`.
- `┃` is at the left of the call that has the focus.
- In the desktop app and VS Code, nothing can be driven freely. `pnpm run test:e2e --project=sessions` presses calls and filters there, and `pnpm run test:visual` draws them.

## What counts as proof

- The screen after the step, not that the drive ended without an error. Read the text of each step that matters, and look at the picture when it's about looks.
- For a fix, the same drive before and after it. Give each its own `--name`, so that you keep both.
- Say which app and which size you saw it in. The three apps draw the same call in different ways.
- If you couldn't check something, say so, and what it needs. Don't call it checked because something similar works.

## How each file is built

A title and a paragraph about what people see. Then four parts: `Sub-features` with a short ID each, `How to get to it (user POV)`, `Driving it with pnpm run drive`, and `Gotchas`. The files say what people do and see, not how the code does it. When the timeline can do something new, add it here in the same change.

## Features

- [Open and set up](./open-and-set-up.md): `/timeline`, opening by itself, closing, cards and rows.
- [The list of calls](./list-of-calls.md): the line of a call, its signs, the totals, and what goes when it gets narrow.
- [An expanded call](./expanded-call.md): what a call did, for each kind of tool.
- [Move around](./move-around.md): the filter, clicks, keys, scrolling, and staying at the newest call.
- [Subagents](./subagents.md): whose calls they are, and opening the conversation of a subagent.
