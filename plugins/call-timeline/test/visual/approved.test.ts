import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";

import { expect, test } from "@playwright/test";

import { PICTURES } from "../helpers/pictures/pictures.ts";

test("every approved picture is still drawn", async () => {
  const folder = path.dirname(
    test.info().snapshotPath("a.png", { kind: "screenshot" })
  );

  await mkdir(folder, { recursive: true });
  const files = await readdir(folder);
  const drawn = new Set(PICTURES.map(({ file }) => file));

  expect(
    files.filter((file) => file.endsWith(".png") && !drawn.has(file)),
    `Nothing draws these approved pictures any more. If their case or width is gone on purpose, delete them from ${path.relative("", folder)}.`
  ).toEqual([]);
});
