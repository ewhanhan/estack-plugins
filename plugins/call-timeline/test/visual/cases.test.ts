import { expect, test } from "@playwright/test";

import { drawInDesktop } from "../helpers/apps/desktop.ts";
import { drawInTerminal } from "../helpers/apps/terminal.ts";
import { drawInVsCode } from "../helpers/apps/vscode.ts";
import { comparePicture } from "../helpers/pictures/compare.ts";
import { PICTURES } from "../helpers/pictures/pictures.ts";

const DRAW = {
  desktop: drawInDesktop,
  terminal: drawInTerminal,
  vscode: drawInVsCode,
};

for (const { drawing, file, mode, subject, width } of PICTURES) {
  const { app } = drawing.view;

  test.describe(subject, () => {
    test.describe(app, () => {
      test(width, async ({ browser }, info) => {
        const drawn = await DRAW[app](browser, drawing, {
          folder: info.outputPath("home"),
          mode,
        });

        await comparePicture(drawn, file, info);
        await drawn.page.close();

        expect(drawn.problems).toEqual([]);
      });
    });
  });
}
