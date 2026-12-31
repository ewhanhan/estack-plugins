# The list of calls

Every call is one entry, the oldest first. It has a sign for how it went, the tool, what it was about, and, if there is room, a fact such as `3 lines`, and how long it took. A failed call says why below its line. The header adds up the time, and counts the calls that wait, run, failed or were denied.

## Sub-features

- `list-line`: the sign, the tool, the subject, the fact and the duration of a call.
- `list-described`: the subject of a Bash, Monitor or PowerShell call is Claude's description of it, or the command when there is none.
- `list-signs`: `?` waits for the person, a turning sign runs, `✓` done, `✗` failed, `⊘` denied, `■` stopped.
- `list-totals`: the header counts all calls, whatever the filter shows.
- `list-narrow`: in a terminal, the fact goes first, then the duration, for all calls at once.
- `list-apps`: the desktop app writes the name of a file before its folder. VS Code writes a collapsed call as plain text, without a box.

## How to get to it (user POV)

- Open the timeline, and let Claude work.
- Make the window or the pane narrower or wider.
- Choose cards or rows.

## Driving it with pnpm run drive

Preconditions: for the pictures, Chromium, the desktop app and VS Code are installed.

- **Look at it in every app and width.** `pnpm run test:visual -g "a session"` and `pnpm run test:visual -g "the worst case"`. Then read the sheets in `test/out/visual/sheets`. The worst case has all the signs, a server that ran for days, long names, emoji, and a call without a subject.
- **Real calls.** `pnpm run drive turn turn turn turn "click:All ▾" click:Failed "see:Failed ▾"`. The list has as many calls as the header counts as failed, each with `✗` and a reason.
- **Described or not.** `pnpm run drive turn "see:Do nothing" "click:Do nothing" "see:No output"`. The list has `Do nothing` for the command `true`, and `seq 1 20000` for a command that Claude didn't describe.
- **A narrow and a wide terminal.** `pnpm run drive turn type:/timeline size:120x40 size:110x40 size:240x60`. The columns stay in line, and at 240 columns every fact is there.
- **A call that runs.** `pnpm run drive "type:Make the next calls." "see:echo early" "click:echo early"`. In step 3, the call has a turning sign and a duration that grows.
- **Without a real session.** `pnpm run test` checks every case in every layout, from very narrow to very wide panes: every call is there, and nothing is wider than the pane.

## Gotchas

- `pnpm run test` can't see a color, a fact that is missing, or a name that was cut too early. Only the pictures show those.
- No test decides what is right for the color of a sign or for the total time. A picture changes, and you have to notice it.
- A very short call has no duration.
- The pictures of the terminal start at the oldest call. The real pane stays at the newest.
