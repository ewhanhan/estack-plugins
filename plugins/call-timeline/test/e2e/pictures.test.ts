import path from "node:path";

import { expect, test } from "@playwright/test";

import { VIEWS } from "../../plugin/test/views.ts";
import { openInDesktop } from "../helpers/apps/desktop.ts";
import { findOutside } from "../helpers/apps/outside.ts";
import { openInVsCode } from "../helpers/apps/vscode.ts";
import { createCalls, nameCall } from "../helpers/session/calls.ts";
import { readDrawing } from "../helpers/session/drawings.ts";

const OPEN = { desktop: openInDesktop, vscode: openInVsCode };
const FOLDER = path.join(import.meta.dirname, "../out/e2e/pictures");

const { subagent, turns } = createCalls("");
const CALLS = [...turns.flat(), ...subagent];

for (const view of VIEWS) {
  const { app, window } = view;

  if (app !== "terminal") {
    for (const call of CALLS) {
      const { id } = call;

      test(`${app}, ${window.width} pixels wide, has room for ${nameCall(call)}`, async ({
        browser,
      }) => {
        const tree = await readDrawing({ id, view });
        const drawing = { tree, view };

        const { errors, page, pane } = await OPEN[app](
          browser,
          drawing,
          "dark"
        );

        const outside = await pane.evaluate(findOutside);

        await pane.screenshot({
          animations: "disabled",
          path: path.join(FOLDER, `${app}-${window.width}-${id}.png`),
        });

        await page.close();

        expect([...errors, ...outside]).toEqual([]);
      });
    }
  }
}
