# Subagents

When subagents work, a line such as `↳ Fix the cart total` says whose calls are below it, and `Claude` when Claude goes on. At the end of an expanded call of a subagent, **Open subagent** shows its conversation. **Back to Claude** leads back.

## Sub-features

- `agent-line`: the line with the task, wherever the caller changes.
- `agent-open`: **Open subagent**, in a terminal and in the desktop app, for as long as Claude Code lists the subagent.
- `agent-back`: **Back to Claude**, at every expanded call while the conversation of a subagent is on screen.
- `agent-gone`: about half a minute after a subagent in the background has finished, the button is gone.

## How to get to it (user POV)

- Ask Claude for something that it gives to a subagent.
- Click a call below a line with `↳`, and then the button at its end.

## Driving it with pnpm run drive

Preconditions: take all five turns. The subagent starts in the fifth, and has finished when that step ends.

- **Whose calls they are.** `pnpm run drive turn turn turn turn turn "click:All ▾" click:Failed "see:Failed ▾"`. `↳ Prüfe die Benachrichtigungseinstellungen` is above the failed calls of the subagent.
- **Open it, and go back.** `pnpm run drive turn turn turn turn turn "click:empty.txt" "see:Open subagent" "click:Open subagent" "see:Back to Claude" "click:Back to Claude" "gone:Back to Claude"`. After step 8, the conversation has "Make your own calls." At the end, it's that of Claude again.
- **The button goes away.** `pnpm run drive turn turn turn turn turn "click:empty.txt" "see:Open subagent" wait:40 "click:empty.txt" "click:empty.txt" "gone:Open subagent"`. This takes a minute.
- **The test.** `pnpm run test:e2e --project=sessions -g "goes along"` opens the subagent and goes back, and makes sure that the way back stays in sight.
- **In the desktop app.** Do what `CONTRIBUTING.md` says under "What to try by hand". VS Code never has the button.

## Gotchas

- You have half a minute from the end of the fifth turn. A slow drive, or one with many steps before the click, comes too late.
- The pane is drawn anew only while calls run. So a button can stay after its time, until the call is collapsed and expanded.
- While the conversation of the subagent is on screen, a prompt goes to the subagent. Go back before the next `turn`.
- The approved texts have the button of no call, and `↳` only those of the desktop app. A mistake there doesn't change them.
- The stand-in makes one call after the other. Several subagents at once have only `pnpm run test`.
