import { expect, test } from "@playwright/test";

import type { View } from "../../plugin/test/views.ts";
import { findOutside } from "../helpers/apps/outside.ts";
import { createPage } from "../helpers/apps/page.ts";

const VIEW: View = {
  app: "desktop",
  columns: 20,
  placement: "dock",
  rows: 10,
  window: { height: 200, width: 200 },
};

test("an error in the console of an app makes a picture broken, a warning doesn't", async ({
  browser,
}) => {
  const { errors, page } = await createPage(browser, {
    html: `<script>
      console.warn("Only a warning");
      console.error("Bad prop\\nand where it is");
    </script>`,
    mode: "dark",
    read: async () => await Promise.resolve(null),
    view: VIEW,
  });

  await page.goto("/");
  await page.close();

  expect(errors).toEqual(["The app reported an error: Bad prop"]);
});

test("a word that is cut off makes a picture broken, spaces don't", async ({
  page,
}) => {
  await page.setContent(`
    <div id="pane" style="font: 10px monospace; white-space: pre; width: 200px">
      <div style="overflow: hidden; width: 100px"><span>npm test${" ".repeat(60)}</span></div>
      <div style="overflow: hidden; width: 100px">npm run a-long-script</div>
      <div style="overflow: auto; width: 100px">npm run another-script</div>
    </div>
  `);

  expect(await page.locator("#pane").evaluate(findOutside)).toEqual([
    expect.stringMatching(/^"a-long-script" sticks out by \d+ pixels$/u),
  ]);
});
