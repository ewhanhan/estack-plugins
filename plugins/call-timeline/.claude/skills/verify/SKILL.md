---
name: verify
description: Checks how the timeline pane looks in the terminal, the Claude desktop app and VS Code, in several widths and with edge cases, and what it shows in a real session. Use before and after a change to any file in `src/` that decides what the pane shows or does, such as its layout, its texts, its scrolling or what it reads from a call, after an update of Claude Code, and when somebody asks how the pane looks in an app.
---

# Verify how the pane looks

`CONTRIBUTING.md` explains the parts under "Look at the pane in every app". This is what to do.

1. **Before you edit**, run `pnpm run test:visual`.
   - All the same: go on.
   - `test/visual/__snapshots__` is empty: run `pnpm run test:visual -u all`.
   - Some changed, though the code didn't: an app was updated. Look at them as in step 4, tell the user, and then run `pnpm run test:visual -u all`.
2. Make the change.
3. Run `pnpm run test`, and then `pnpm run test:visual`. Both build the mod, so don't run them at the same time.
4. **Look at the pictures yourself.** Read every sheet that the run lists at its end. Each is a picture in `test/out/visual/sheets` with all the widths of one case in one app. A high one is in several parts, such as `a-long-change-cards-dark-desktop-1-of-3.png`, and you have to read all of them. Look for text that is cut off, parts that overlap, columns that don't line up, and things that are missing. Look at the narrowest width first. Before you call something broken, read "What the pictures don't show" in `CONTRIBUTING.md`.
5. If a picture looks wrong, fix the code, and go back to step 3.
6. If all of them look as the user wants, run `pnpm run test:visual -u all`. Never approve a picture that you didn't look at.
7. Tell the user what changed in each app, and show them the sheets that matter.

If nothing changed though you expected it, the cases don't show your change. Add one to `CASES` in `plugin/test/cases.ts`.

## Check what it shows in a real session

`pnpm run test:visual` uses calls that somebody wrote down. `pnpm run test:e2e` starts the installed Claude Code, lets it make real calls, and clicks, presses keys and scrolls. `CONTRIBUTING.md` explains it under "Run whole sessions".

Run it when a change touches what the mod reads from a call, what a click does, or the scrolling, and after an update of Claude Code. `pnpm run test:e2e --project=sessions` leaves out the pictures, and is much faster. Don't run it while something else builds the mod.

When a test fails:

1. Read the message. It names the call by its ID, such as `toolu_turn2_4`, or shows which lines of `test/e2e/__snapshots__` differ.
2. Open the test's folder in `test/out/e2e/results`. `CONTRIBUTING.md` lists what is in it. Search for the ID of the call in the messages and in the transcript, and for `hook skipped` in the log.
3. Find out whether the mod, Claude Code or the test is wrong, and say which. After an update of Claude Code, it's often the messages between it and an app, in `test/helpers/session/app.ts`.
4. If you need to know what Claude Code tells a mod about a call, let the user run `pnpm run play` and then `/calls`, and read `test/out/play/calls.json`.
5. If only the text is new, and it's right, read all of the difference. Then run `pnpm run test:e2e --project=sessions -u`, and once more without `-u`.

## Before a commit

Run these one after the other, because each builds the mod: `pnpm run verify`, `pnpm run test:e2e --project=sessions`, and `pnpm run test:visual`.

The approved pictures aren't in Git. So a picture that is new or changed doesn't hold up the commit, if you looked at it and it's right. Tell the user how many still wait for approval.

## When a picture is broken

- **"… sticks out by … pixels"**: a text or a part of the pane is wider than its place, so the person can't read all of it. Fix the code in `src`, not the check.
- **"Failed to take two consecutive stable screenshots"**: something in the page moves all the time, so no picture of it can be compared. Find out what, and whether it moves in the real app too.
- **"The pane was drawn without what … shows when it's expanded"**: in this width, the mod left out the expanded call, or what is below its line. The message names the stored drawing.
- **"covers the frame of the pane"**: in the terminal, a text is wider than its place and runs over the frame. Fix the code in `src`.
- **"no longer has …"** or **"no longer opens the pane …"**: an update moved something in the app. Find it in the app's new code with `pnpm run search`, such as `pnpm run search desktop "structuredPatch"`, and correct the file that the message names. Don't copy the app's code into the repository, and don't draw a replacement for it.
- **"The code of the app failed: …"**: the app's own code stopped with an error. Mostly it asks for something that `test/helpers/apps/desktop.ts` or `test/helpers/apps/vscode.ts` doesn't give it.
- **"The app reported an error: …"**: the app wrote an error to its console, and went on. Find out what it says before you trust the picture.
- **"gives the pane … But plugin/test/views.ts says …"**: the app now gives the pane another room. If another message comes before it, repair that first. If not, correct the numbers in `plugin/test/views.ts`.
- **"The test kit couldn't draw every case"**: the mod or a case failed. The error is below the message.
- **"Nothing draws these approved pictures any more"**: a case or a width is gone or has another name. If that is on purpose, tell the user which pictures those are, and delete them from `test/visual/__snapshots__`.
- **`test/visual/real.test.ts` fails**: ask the user for a new screenshot of the real app before you change a number there.

## What this can't tell

Nothing here opens the real windows of the desktop app and VS Code, or the mobile apps. `CONTRIBUTING.md` lists what to try there by hand, under "What to try by hand". Say so when a change touches it.
