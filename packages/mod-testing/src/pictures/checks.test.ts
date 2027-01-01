import { expect, test } from "@playwright/test";

import type { View } from "../drawing.ts";
import { findChanges } from "./changes.ts";
import { measureChange } from "./measure-change.ts";
import { findOutside } from "./outside.ts";
import { createPage } from "./page.ts";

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

test("a word that is cut off makes a picture broken, but not spaces or what is hidden", async ({
  page,
}) => {
  await page.setContent(`
    <div id="pane" style="font: 10px monospace; white-space: pre; width: 200px">
      <div style="overflow: hidden; width: 100px"><span>npm test${" ".repeat(60)}</span></div>
      <div style="overflow: hidden; width: 100px">npm run a-long-script</div>
      <div style="overflow: auto; width: 100px">npm run another-script</div>
      <div style="visibility: hidden; width: 300px">npm run a-hidden-script</div>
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

  await expect(measureChange(page, before, packed)).resolves.toBeNull();

  await expect(measureChange(page, before, lighter)).resolves.toMatchObject({
    words: "6 pixels differ, by at most 1 of 255, between 30,20 and 32,21.",
  });

  await expect(measureChange(page, before, higher)).resolves.toMatchObject({
    words: "It was 200 × 100 pixels, and is 200 × 120 now.",
  });
});

const BEFORE = ["red", "green", "blue", "gray", "white"];

const CHANGES = [
  { name: "nothing", now: BEFORE, parts: [] },
  {
    name: "a line",
    now: ["red", "black", "blue", "gray", "white"],
    parts: [{ bottom: 200, top: 100 }],
  },
  {
    name: "two lines far from each other",
    now: ["black", "green", "blue", "gray", "black"],
    parts: [
      { bottom: 100, top: 0 },
      { bottom: 500, top: 400 },
    ],
  },
  {
    name: "a line that was added",
    now: ["red", "black", "green", "blue", "gray", "white"],
    parts: [{ bottom: 200, top: 100 }],
  },
  {
    name: "a line that was removed",
    now: ["red", "blue", "gray", "white"],
    parts: [{ bottom: 200, top: 100 }],
  },
];

for (const { name, now, parts } of CHANGES) {
  test(`the changes of a picture show ${name}`, async ({ page }) => {
    const draw = async (colors: readonly string[]) => {
      const lines = colors.map(
        (color) => `<div style="background: ${color}; height: 100px"></div>`
      );

      await page.setContent(
        `<main style="width: 50px">${lines.join("")}</main>`
      );
      const picture = await page.locator("main").screenshot({ scale: "css" });

      return `data:image/png;base64,${picture.toString("base64")}`;
    };

    const pair = { before: await draw(BEFORE), now: await draw(now) };

    expect(await findChanges(page, pair)).toEqual(
      parts.map((part) => ({ ...part, left: 0, right: 50 }))
    );
  });
}
