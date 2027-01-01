# See a mod as each app shows it

A terminal, the desktop app and VS Code each draw a mod in their own way. What fits in one of them can be cut off in another. `pnpm run test:visual` takes a picture of each case of your mod in each of them, in several widths, and compares it with an earlier one.

It needs a Mac with the desktop app, and VS Code with the Claude Code extension. Without them, add `-g terminal` to take only the pictures of the terminal. It also needs a browser, which you install once:

```bash
pnpm exec playwright install chromium
```

Run the commands on this page in the folder of your mod. `pnpm run verify` leaves the pictures out, because they depend on your computer.

## See what a change does

1. Before you change anything, store how your mod looks now. `before` is a name that you choose:

   ```bash
   BASELINE=before pnpm run test:visual -u all
   ```

2. Make your change, and compare your mod with that:

   ```bash
   BASELINE=before pnpm run test:visual
   ```

3. Open `test/out/visual/overview.html`. Pictures with a pink outline are new, changed or broken. A changed one shows how it was, how it is, and the difference. It also says how many pixels differ, by how much and where, because a few pixels at the edge of a letter are easy to miss. A broken one says why, for example that a text sticks out of its card. To see one case alone, choose it at the bottom of the page.

   When many changed, `test/out/visual/changes.html` helps to find out what your change did. It has only the parts that differ, before and now, and a pink line shows where in them. It leaves out what is around them, so look at the whole pictures before you approve them.

4. If they look as you want, approve them with `pnpm run test:visual -u all`. With `-u` alone, a picture that is nearly the same as before stays unapproved.

To draw only some of them, add a part of their name, for example `pnpm run test:visual -g "long names"`.

To see one changed picture closely, open the report of Playwright, which is about your last run. It has a slider between before and now, and each step of the test:

```bash
pnpm exec playwright show-report test/out/report
```

The approved pictures stay on your computer, in `test/visual/__snapshots__`. They depend on your fonts and on the versions of your apps, so an update of an app can change them too. That's why you compare with a baseline, and not with them. Each baseline has a folder in `test/out/baselines`, and the approved pictures stay as they are. `BASELINE` can also be the whole path of a folder with pictures, for example of another copy of the repository.

To find out whether a picture comes out the same each time, draw it several times:

```bash
pnpm run test:visual -g "long names" --repeat-each=10
```

One that varies is in the overview once for each way in which it came out, with how often. The end of the run lists it under `Not the same each time`.

## Check that a change draws the same

When you only clean up code, your mod has to draw the same as before in every case. Compare what it draws, before any app shows it. That's quicker than to compare pictures, and exact:

1. Store what your mod draws now:

   ```bash
   pnpm exec vp pack && node test/draw.ts && cp test/out/visual/drawings.json test/out/before.json
   ```

2. Make your change, and compare. `cmp` says nothing when both are the same:

   ```bash
   pnpm exec vp pack && node test/draw.ts && cmp test/out/before.json test/out/visual/drawings.json
   ```

To see that a case covers your code, break the code on purpose once. Then the files have to differ.

## Give a mod its first pictures

1. Follow the first four steps of ["Write the first test"](README.md#write-the-first-test), and the first two of ["Share answers between tests"](README.md#share-answers-between-tests-of-claude-plugin-test).
2. List the windows in `plugin/test/views.ts`. Each window of an app needs a width of its own, because the pictures are named by it:

   ```ts
   import type { View } from "@estack/mod-testing/drawing";

   export const VIEWS: readonly View[] = [
     {
       app: "terminal",
       columns: 80,
       rows: 20,
       window: { height: 40, width: 120 },
     },
     {
       app: "desktop",
       columns: 80,
       rows: 20,
       window: { height: 900, width: 800 },
     },
     {
       app: "vscode",
       columns: 80,
       rows: 20,
       window: { height: 900, width: 300 },
     },
   ];
   ```

   `columns` and `rows` are the room that the app gives your mod in that window. Guess them at first, because step 6 tells you the right numbers. A pane also needs its `placement`, `dock` or `inline`.

3. Draw your mod in each of them, in `plugin/test/draw.ts`. That is a test of `claude plugin test` that stores what your mod drew. This one is for a mod above the prompt box:

   ```ts
   import { test } from "claude-code/testing";

   import { mockClaudeCode, storeDrawing } from "./mod-testing.js";
   import { VIEWS } from "./views.ts";

   /* oxlint-disable no-await-in-loop -- The mod is drawn in one app at a time. */
   test("hello", async ($, on) => {
     mockClaudeCode(on);
     await $.session.start({
       cwd: "/project",
       isInteractive: true,
       surface: "terminal",
     });

     for (const view of VIEWS) {
       const { app, columns, rows } = view;

       const mod = await $.ui.mount({
         component: "AbovePrompt",
         plugin: "my-mod",
         props: {
           bodyColumns: columns,
           hasSurvey: false,
           isCollapsed: false,
           isWorking: false,
           maxRows: rows,
           scroll: { bodyRows: rows, offset: 0 },
           view: {},
         },
         surface: app,
       });

       storeDrawing({
         modes: ["dark", "light"],
         name: ["hello"],
         tree: await mod.drawn(),
         view,
       });

       await mod.unmount();
     }
   });
   ```

4. Add the file that stores the drawings, `test/draw.ts`:

   ```ts
   import { drawCases } from "@estack/mod-testing/pictures";

   import { MOD } from "./mod.ts";

   await drawCases(MOD);
   ```

   And the one that takes the pictures, `test/visual/cases.test.ts`:

   ```ts
   import { definePictureTests } from "@estack/mod-testing/pictures";

   import { MOD } from "../mod.ts";

   await definePictureTests(MOD);
   ```

5. Add the command to `scripts` in the `package.json` of your mod:

   ```json
   "test:visual": "vp pack && node test/draw.ts && playwright test --project=visual"
   ```

6. Run `pnpm run test:visual`. Each picture that is `broken` says which room the app gives your mod. Correct the numbers in `plugin/test/views.ts`, and run it again.
7. All pictures are `new` now. Look at each, and then approve them with `pnpm run test:visual -u all`.

Then add cases. Use values that people really have, such as a path of pnpm or a server that has run for days. Add very long texts, and a case without any. In What's next, [`cases.ts`](../../plugins/whats-next/plugin/test/cases.ts) lists them, and [`draw.ts`](../../plugins/whats-next/plugin/test/draw.ts) goes through them.

To measure something in a picture, such as the room inside a card, write a test with `createPictureTest`. Its `showDrawing` shows a drawing as the app does, in a page that your test can look at. [`edge.test.ts`](../../plugins/call-timeline/test/visual/edge.test.ts) of the timeline is an example.

## Compare your mod with the real app

The pictures use the code of the apps, but not the apps themselves. A test in `test/visual/real.test.ts` can check that both look the same. It measures a picture, and compares that with numbers from a screenshot of the real app. What's next has [a short one](../../plugins/whats-next/test/visual/real.test.ts).

The files in `test/visual/real` are what the mod drew when somebody took those screenshots. So they can have parts that the mod no longer draws.

If such a test fails after an update, open the mod in the app, and measure the same parts there. If the app has changed, correct the numbers in the test. If it hasn't, this package draws the mod wrong, and the repair belongs here.

To write one for your mod:

1. Take a screenshot of your mod in the app. On a Retina screen, it has two pixels for each pixel of the app.
2. Find a case that looks the same in `test/out/visual/drawings.json`. Copy its `tree` into a file in `test/visual/real`, and write the texts of your screenshot into it.
3. Show that file with `readTree` and `showDrawing`, in a window as wide as in the screenshot. In VS Code, the page is 1 pixel narrower than the side bar between its borders.
4. Measure how wide your mod is, for example with `boundingBox` of Playwright. `measureText` tells where the text of a button ends, and `readLines` where a long text breaks.

See each check fail once, for example by changing the width of the window.

## What the pictures don't show

- What happens when you click or scroll. For that, [test your mod in a session](README.md).
- The mobile apps.
- What is below the visible part. Above the prompt box, the desktop app shows about 15 lines of a mod and VS Code shows 12. Both then scroll, and VS Code lets the last line fade.
- Pictures in the terminal. They are missing in these pictures only.
- How your own terminal draws a text. These pictures have the font Menlo, and colors that are easy to read. They don't join Arabic letters, and some terminals do.
- The name of a picture in VS Code, which doesn't draw pictures. Claude Code writes the name there instead.
- The exact colors of code in VS Code. The pictures have those for a theme that it doesn't know.
- The exact height of wrapped lines in VS Code. They are 16 pixels apart in the pictures, and 15 in the app.
- How close things are to each other in a pane in VS Code. The app moves them closer together when they don't fit. In the pictures, the pane is higher than in the app, so another number of lines can decide that.
- The room for a scrollbar in VS Code. The app keeps 8 pixels for it beside a pane, and the pictures give them to the pane. So a mod also gets one or two columns more than in the app.

## When a picture is broken

- **"… sticks out by … pixels"**: a text or a part of your mod is wider than its place, so the person can't read all of it. Fix the code in `src`, not the check.
- **"covers the frame on the right"**: in the terminal, a text is wider than its place and runs over the frame. Fix the code in `src`.
- **"Failed to take two consecutive stable screenshots"**: something in the page moves all the time, so no picture of it can be compared. Find out what, and whether it moves in the real app too.
- **It fails in one run, and passes in the next**: draw it many times, with `-g` and its name and `--repeat-each=20`. The run then says how often it came out in which way. Find out what differs, and repair that. Don't approve it, and don't add a retry.
- **"gives the mod … But its view says …"**: the app gives your mod another room than `plugin/test/views.ts` says. If another message comes before it, repair that first. If not, correct the numbers there.
- **"no longer has …"** or **"no longer shows what a mod draws …"**: an update moved something in the app. [Search in the app's new code](#where-the-pictures-come-from), and correct the file that the message names.
- **"The code of the app failed: …"**: the app's own code stopped with an error. Mostly it asks for something that `desktop.ts` or `vscode.ts` in `src/pictures` of this package doesn't give it.
- **"The app reported an error: …"**: the app wrote an error to its console, and went on. Find out what it says before you trust the picture.
- **"The test kit couldn't draw every case"**: your mod or a case failed. The error is below the message.
- **"Nothing draws these approved pictures any more"**: a case or a width is gone or has another name. If that is on purpose, delete them from the folder that the message names.

## Where the pictures come from

`claude plugin test` runs your mod, and `test/draw.ts` stores what it draws. The kit runs every test in a folder. That's why `plugin/test/draw.ts` isn't named like a test: `drawCases` makes a copy of the plugin without the other tests, and gives it the name of one there.

- **In the terminal**, the mod in [`stage`](stage) shows that in the Claude Code that you have installed, with a home folder of its own. A browser then draws what is in the cells of the terminal.
- **In the desktop app and VS Code**, a browser shows it with the code of the app that you have installed. That code is read from the app each time. Don't copy it into this repository, and don't draw a replacement for it.

None of this is documented, so an update can move what the pictures need. The run then stops, and says what is missing and which file looks for it. To find out where that is now, search through the code of the app, which is `desktop`, `vscode` or `terminal`:

```bash
pnpm --filter mod-testing run search desktop "structuredPatch"
```

It shows the first ten places, with 300 characters before and after each. Add a number for more or fewer. In the program for the terminal, it finds only texts, because the code there is compiled.
