---
name: verify
description: Checks how the timeline pane looks in the terminal, the Claude desktop app and VS Code, in several widths and with edge cases, and what it shows and does in a real session, which an agent can drive by itself. Use before and after a change to any file in `src/` that decides what the pane shows or does, such as its layout, its texts, its scrolling or what it reads from a call, after an update of Claude Code, and when somebody asks how the pane looks in an app.
---

# Verify the timeline

[features/README.md](features/README.md) lists what people do with the timeline, with one file for each part of it: how to get there, which commands try it, what you then have to see, and what misleads. Read the file of what you change. `CONTRIBUTING.md` explains how the tests work.

## What it needs

| Program | What for | If it's missing |
| --- | --- | --- |
| `claude`, Node, pnpm | Everything | `CONTRIBUTING.md` in the root of the repository, under "Development" |
| Chromium of Playwright | The pictures: `test:visual`, and `test:e2e` without `--project=sessions` | `pnpm exec playwright install chromium`. It's a download, so ask first |
| Claude desktop app, VS Code with the Claude Code extension | The same pictures | Ask the user. The rest works without them |
| `resvg` | Only `pnpm exec vp run icon` | `CONTRIBUTING.md` in the root of the repository, under "Change an icon" |

An account isn't needed. Nothing in the repository uses `jq` or `rg`, but they help with [large files](#where-to-look-afterward). `jq` comes with macOS.

## What to run

First see whether all is well: `pnpm run drive turn "click:sleep 0.2" "see:No output"` takes a few seconds, and uses the build, Claude Code and the mod. If it fails, repair that first.

| What you changed | What to run |
| --- | --- |
| Anything in `src/` | `pnpm run test`, and the drives in the file of the feature |
| What the pane looks like, its texts or its widths | [The pictures](#verify-how-the-pane-looks) |
| What the mod reads from a call, a click, the keys or the scrolling | [Whole sessions](#check-what-it-shows-in-a-real-session) |
| The space inside a card, or how wide its parts are | `pnpm run test:visual edge.test width.test real.test`, which measures it |
| Code in `src/` that shouldn't change what the pane shows | `pnpm run test`, and [the drawings](#compare-the-drawings) |
| Only `test/` | `pnpm run check`, and the tests that use it |
| Nothing, but Claude Code or an app was updated | All of it |

The scripts build the mod, and two runs of Playwright delete each other's results. So don't start two scripts at once. It wouldn't be faster either, because Playwright already uses the whole computer. While you work on something, run only a part, with `-g` and a piece of the name.

A run of the pictures ends with an error as long as one waits for approval. So read its last lines: `changed` and `new` are for you to look at, and only `broken` is a mistake by itself.

## Verify how the pane looks

1. **Before you edit**, run `BASELINE=before pnpm run test:visual -u all`. It stores how the pane looks now in `test/out/baselines/before`. The approved pictures stay as they are.
2. Make the change.
3. Run `pnpm run test`, and then `BASELINE=before pnpm run test:visual`. Both build the mod, so don't run them at the same time. What differs comes from your change, and not from an update of an app.
4. **Look at the pictures yourself.** When many changed, or to find out what a change did, begin with `test/out/visual/changes`. It has only the parts that differ, before above now. It doesn't show what is around them, so it doesn't replace the sheets. Then read every sheet that the run lists at its end. Each is a picture in `test/out/visual/sheets` with all the widths of one case in one app. A high one is in several parts, such as `a-long-change-cards-dark-desktop-1-of-3.png`, and you have to read all of them. Look for text that is cut off, parts that overlap, columns that don't line up, and things that are missing. Look at the narrowest width first. Before you call something broken, read "What the pictures don't show" in `CONTRIBUTING.md`.
5. If a picture looks wrong, fix the code, and go back to step 3.
6. Tell the user what changed in each app, and show them the sheets that matter. The end of the run says how much each picture changed, and where.
7. If all of them look as the user wants, run `pnpm run test:visual` without `BASELINE`. It can list more pictures, because an app was updated since they were approved. Look at those too, and tell the user. Then run `pnpm run test:visual -u all`. Never approve a picture that you didn't look at.

If nothing changed though you expected it, the cases don't show your change. Add one to `CASES` in `plugin/test/cases.ts`.

## Compare the drawings

When you only clean up code, the mod has to draw the same as before in every case. That is quicker to find out than with pictures, and exact:

```bash
pnpm exec vp pack && node test/helpers/pictures/draw.ts && cp test/out/visual/drawings.json test/out/before.json
```

Make the change, and do the first two again. Then `cmp test/out/before.json test/out/visual/drawings.json` has to say nothing. To see that a case covers your code, break it on purpose once: then the files have to differ.

## Check what it shows in a real session

`pnpm run test:visual` uses calls that somebody wrote down. `pnpm run test:e2e` starts the installed Claude Code, lets it make real calls, and clicks, presses keys and scrolls. `CONTRIBUTING.md` explains it under "Run whole sessions".

Run it when a change touches what the mod reads from a call, what a click does, or the scrolling, and after an update of Claude Code. `pnpm run test:e2e --project=sessions` leaves out the pictures, and is much faster. Don't run it while something else builds the mod.

When a test fails:

1. Read the message. It names the call by its ID, such as `toolu_turn2_4`, shows which lines of `test/e2e/__snapshots__` differ, or lists the parts of the mod that failed.
2. Open the test's folder in `test/out/e2e/results`. `packages/mod-testing/README.md` of the repository says what each file has. Search for the ID of the call in the messages and in the transcript.
3. Find out whether the mod, Claude Code or the test is wrong, and say which. After an update of Claude Code, it's often the messages between it and an app, in `packages/mod-testing/src/app.ts` of the repository.
4. If you need to know what Claude Code tells a mod about a call, [drive a session](#drive-a-session-yourself) to that call, and end with `type:/calls see:Wrote`. Then read `calls.json`.
5. If only the text is new, and it's right, read all of the difference. Then run `pnpm run test:e2e --project=sessions -u`, and once more without `-u`.
6. If it fails in one run and passes in the next, run it many times: `pnpm run test:e2e --project=sessions --repeat-each=50 -g` and a part of its name. Find out what the test has to wait for. Don't add a retry or a longer wait.

## Before a commit

Run these one after the other, because each builds the mod: `pnpm run verify`, `pnpm run test:e2e --project=sessions`, and `pnpm run test:visual`.

The approved pictures aren't in Git. So a picture that is new or changed doesn't hold up the commit, if you looked at it and it's right. Tell the user how many still wait for approval.

## Drive a session yourself

`pnpm run drive` starts the installed Claude Code in a terminal without a window, with calls that are the same each time, and does the steps that you name. Without a step, it says which there are.

```bash
pnpm run drive --name narrow --size 120x40 turn type:/timeline "see:All ▾" "click:sleep 0.2" "see:No output"
```

- To try a call that the session doesn't make, use `call:` with the tool and its input as JSON. The drive goes on while it runs, so you can look at it before it ends:

  ```bash
  pnpm run drive "call:PowerShell {\"command\":\"Write-Output 'early'; Start-Sleep 6\"}" "see:Write-Output" "click:Write-Output" wait:2
  ```

- It stops at the first step that fails, says why, and ends with an error. A step that worked proves little: read what the screen showed after it.
- Each step leaves `claude-<number>.txt` and `.png` in `test/out/drive/<name>`, and the end of the session leaves the log, the transcript and the files. The next drive with that name removes them.
- To run several at once, build first, and start each with `node test/helpers/session/drive.ts` and a name of its own. Four at once work well.
- The user can do the same by hand with `pnpm run play`. You can't, because that needs a terminal with a person.
- If you try the same thing a second time, write a test for it in `test/e2e`. A test gets `terminal`, which has the steps of every mod, and `timeline`, which has those of this one. Let it fail once before you trust it. `CONTRIBUTING.md` in the root of the repository says how, under "See whether a test catches a bug".

## Where to look afterward

| Run | What it leaves |
| --- | --- |
| `test:visual` | `test/out/visual/sheets`, `test/out/visual/changes`, `test/out/visual/overview.html`, and what the mod drew in `test/out/visual/drawings.json` |
| `test:e2e` | A folder for each test in `test/out/e2e/results`, and `test/out/e2e/pictures` |
| `drive` | `test/out/drive/<name>` |

`packages/mod-testing/README.md` of the repository says what each file of a session has. When a part of the mod fails, the log of Claude Code says so, but the screen doesn't always. `test:e2e`, `drive` and `play` search the log for that, and end with an error that lists it. It names the event or the timer and the error, but no line, so look for those in `src/`. `drawings.json` and the files in `home` are large, so don't read them whole. Look at their shape first, for example with `jq 'keys'`, and then at one entry. In `api.jsonl`, the start of each line has what matters: `cut -c1-600 api.jsonl`.

Copy what you want to keep before the next run removes it. All of `test/out` stays out of Git, and so has to stay everything that has paths of this computer or comes from a session of the user.

## Clean up

Each run ends what it started, and removes its folder in `/private/tmp/call-timeline-session`. If you stopped a run in the middle, look for a `claude` that still runs with such a folder, and end only that one. In the end, `plugin/hooks/register.js` has to be a build of the current code, because the user may have it loaded in their own sessions: run `pnpm run build`.

## When a picture is broken

- **"… sticks out by … pixels"**: a text or a part of the pane is wider than its place, so the person can't read all of it. Fix the code in `src`, not the check.
- **"Failed to take two consecutive stable screenshots"**: something in the page moves all the time, so no picture of it can be compared. Find out what, and whether it moves in the real app too.
- **It fails in one run, and passes in the next**: draw it many times, with `-g` and its name and `--repeat-each=20`. The run then says how often it came out in which way. Find out what differs, and repair that. Don't approve it, and don't add a retry.
- **"The pane was drawn without what … shows when it's expanded"**: in this width, the mod left out the expanded call, or what is below its line. The message names the stored drawing.
- **"covers the frame on the right"**: in the terminal, a text is wider than its place and runs over the frame. Fix the code in `src`.
- **"no longer has …"** or **"no longer shows what a mod draws …"**: an update moved something in the app. Find it in the app's new code, for example with `pnpm --filter mod-testing run search desktop "structuredPatch"`, and correct the file that the message names. Don't copy the app's code into the repository, and don't draw a replacement for it.
- **"The code of the app failed: …"**: the app's own code stopped with an error. Mostly it asks for something that `desktop.ts` or `vscode.ts` in `packages/mod-testing/src/pictures` doesn't give it.
- **"The app reported an error: …"**: the app wrote an error to its console, and went on. Find out what it says before you trust the picture.
- **"gives the mod … But its view says …"**: the app now gives the pane another room. If another message comes before it, repair that first. If not, correct the numbers in `plugin/test/views.ts`.
- **"The test kit couldn't draw every case"**: the mod or a case failed. The error is below the message.
- **"Nothing draws these approved pictures any more"**: a case or a width is gone or has another name. If that is on purpose, tell the user which pictures those are, and delete them from the folder that the message names.
- **`test/visual/real.test.ts` fails**: ask the user for a new screenshot of the real app before you change a number there.

## What this can't tell

Nothing here opens the real windows of the desktop app and VS Code, or the mobile apps. `CONTRIBUTING.md` lists what to try there by hand, under "What to try by hand". Say so when a change touches it.
