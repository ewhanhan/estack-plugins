# Open and set up

The timeline opens beside the conversation when Claude makes its first call, if there is room. Anywhere else, people open it with `/timeline`. Once they close it, it stays closed until they ask for it again. Two settings decide whether it opens by itself, and whether the calls are cards or rows.

## Sub-features

- `open-by-itself`: it opens at the first call, in a terminal that is wide enough. Claude Code decides how wide that is.
- `open-asked`: `/timeline` opens it in every size, and puts the focus on the newest call.
- `open-closed`: once closed, it stays closed, also after `/clear`.
- `open-layout`: `/timeline rows` and `/timeline cards` change the layout, and keep it as the setting.
- `open-setting`: `/config` has both settings. A change takes effect at once, and the calls stay in the list.

## How to get to it (user POV)

- Let Claude make a call, in a wide terminal.
- Run `/timeline`, `/timeline rows` or `/timeline cards`.
- Close it with Ctrl+X and then X, or with the ✕ at its top.
- Run `/config`, or `/config call-timeline.autoOpen=false` and `/config call-timeline.layout=rows`.

## Driving it with pnpm run drive

Preconditions: none. Each drive starts without the settings of an earlier one.

- **It opens only where there is room.** `pnpm run drive --size 143x44 turn "gone:All ▾" size:144x44 "see:All ▾"`. After step 2, there is only the conversation. After step 4, the timeline is beside it.
- **It opens when asked, in a small terminal.** `pnpm run drive --size 100x30 turn type:/timeline "see:All ▾"`. It's above the prompt box, and shows rows.
- **It stays closed.** `pnpm run drive turn "see:All ▾" type:/timeline "press:Control+x x" "gone:All ▾" turn "gone:All ▾" type:/timeline "see:All ▾"`. The second turn doesn't open it, and `/timeline` does.
- **Change the layout.** `pnpm run drive turn "type:/timeline rows" wait:1`. No collapsed call has a box around it, and the conversation says nothing.
- **A name that doesn't exist.** `pnpm run drive turn "type:/timeline Rows" "see:has no layout"`. The conversation names the layouts that there are.
- **Turn off opening by itself.** `pnpm run drive "type:/config call-timeline.autoOpen=false" "see:Set Open by itself to false" turn "gone:All ▾" type:/timeline "see:All ▾"`.
- **Change the layout in the settings.** `pnpm run drive turn "type:/config call-timeline.layout=rows" "see:Set Layout to rows" turn`. The calls of both turns are there, as rows, so the mod found them again after it was loaded anew.
- **Without a real session.** `pnpm run test` checks all of this with a stand-in for Claude Code, and `/clear` and a setting that is locked too.

## Gotchas

- After the person has opened the timeline once, it opens by itself in a narrower terminal too, until they close it. Claude Code remembers that across sessions. A drive starts without that memory. If the first drive fails, look for the new limits in the types of `$.ui.open`.
- After `/clear`, the conversation starts over, and so does the stand-in for Claude. The step `turn` then waits in vain. Use `type:Make the next calls.` and `wait:3`.
- In a low terminal, `/timeline cards` shows rows. That's right: not even two cards would fit.
- The terminals start in the full screen of Claude Code. Without it, the timeline never opens by itself, and only `plugin/test/pane.test.ts` checks that.
- When it doesn't open, `claude-debug.log` says why: search for `waits unplaced`.
