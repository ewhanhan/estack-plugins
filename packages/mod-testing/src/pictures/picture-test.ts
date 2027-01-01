import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";

import { test as base, expect } from "@playwright/test";

import type { Drawing, Mode } from "../drawing.ts";
import type { Mod } from "../mod.ts";
import { comparePicture, PICTURE } from "./compare.ts";
import { showInDesktop } from "./desktop.ts";
import { readDrawings } from "./drawings.ts";
import type { Shown } from "./room.ts";
import { showInTerminal } from "./terminal.ts";
import { showInVsCode } from "./vscode.ts";

const SHOW = {
  desktop: showInDesktop,
  terminal: showInTerminal,
  vscode: showInVsCode,
};

/** What a test of the pictures gets. */
export type PictureFixtures = {
  /**
   * Shows a drawing in a page, as its app does. The test fails at its end when something in
   * the drawing doesn't have the room that it needs, or when the app reported an error.
   */
  readonly showDrawing: (
    drawing: Pick<Drawing, "tree" | "view">,
    mode: Mode
  ) => Promise<Shown>;
};

/** A test that can show what the mod drew in the apps that are installed. */
export const createPictureTest = (mod: Mod) =>
  base.extend<PictureFixtures>({
    launchOptions: [
      async ({ launchOptions }, use) => {
        await use({
          ...launchOptions,
          ignoreDefaultArgs: ["--hide-scrollbars"],
        });
      },
      { scope: "worker" },
    ],
    showDrawing: async ({ browser }, use, info) => {
      const all: Shown[] = [];

      await use(async ({ tree, view }, mode) => {
        const shown = await SHOW[view.app](browser, {
          folder: info.outputPath("home", String(all.length + 1)),
          mod,
          mode,
          tree,
          view,
        });

        all.push(shown);

        return shown;
      });

      await Promise.all(
        all.map(async ({ page }) => {
          await page.close();
        })
      );

      expect(all.flatMap(({ problems }) => problems)).toEqual([]);
    },
  });

const listPictures = (drawings: readonly Drawing[]) =>
  drawings.flatMap((drawing) => {
    const { modes, name, view } = drawing;

    return modes.map((mode) => {
      const subject = [...name, mode].join(", ");
      const width = String(view.window.width);

      return {
        app: view.app,
        file: `${subject.replaceAll(/[ ,]+/gu, "-")}-${view.app}-${width}.png`,
        drawing,
        mode,
        subject,
        width,
      };
    });
  });

/**
 * Defines a test for each picture of the mod, which compares it with the approved one. One
 * more finds the approved pictures that nothing draws any more.
 */
export const definePictureTests = async (mod: Mod) => {
  const pictures = listPictures(await readDrawings(mod));
  const test = createPictureTest(mod);

  for (const { app, drawing, file, mode, subject, width } of pictures) {
    test.describe(subject, () => {
      test.describe(app, () => {
        test(
          width,
          { annotation: { type: PICTURE } },
          async ({ showDrawing }, info) => {
            await comparePicture(await showDrawing(drawing, mode), file, info);
          }
        );
      });
    });
  }

  test("every approved picture is still drawn", async () => {
    const folder = path.dirname(
      test.info().snapshotPath("a.png", { kind: "screenshot" })
    );

    await mkdir(folder, { recursive: true });
    const files = await readdir(folder);
    const drawn = new Set(pictures.map(({ file }) => file));

    expect(
      files.filter((file) => file.endsWith(".png") && !drawn.has(file)),
      `Nothing draws these approved pictures any more. If their case or width is gone on purpose, delete them from ${path.relative("", folder)}.`
    ).toEqual([]);
  });
};
