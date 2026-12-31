import { expect, test } from "@playwright/test";

import type { View } from "../../plugin/test/views.ts";
import { findOutside } from "../helpers/apps/outside.ts";
import { createPage } from "../helpers/apps/page.ts";
import { findChange } from "../helpers/pictures/change.ts";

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

test("a change is found and measured, but not another way to pack the same picture", async ({
  page,
}) => {
  const draw = async (color: string, height: number) => {
    await page.setViewportSize({ height, width: 200 });

    await page.setContent(
      `<div style="background: ${color}; height: 2px; left: 30px; position: absolute; top: 20px; width: 3px"></div>`
    );

    return await page.screenshot();
  };

  const before = await draw("rgb(100 100 100)", 100);
  const packed = Buffer.concat([before, Buffer.from("more")]);
  const lighter = await draw("rgb(100 101 100)", 100);
  const higher = await draw("rgb(100 100 100)", 120);

  await expect(findChange(page, before, packed)).resolves.toBeNull();

  await expect(findChange(page, before, lighter)).resolves.toMatchObject({
    words: "6 pixels differ, by at most 1 of 255, between 30,20 and 32,21.",
  });

  await expect(findChange(page, before, higher)).resolves.toMatchObject({
    words: "It was 200 × 100 pixels, and is 200 × 120 now.",
  });
});
