import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";

import { expect, test } from "@playwright/test";

import { PICTURES } from "../helpers/pictures/pictures.ts";

const APPROVED = path.join(import.meta.dirname, "__snapshots__");

test("every approved picture is still drawn", async () => {
  await mkdir(APPROVED, { recursive: true });
  const files = await readdir(APPROVED);
  const drawn = new Set(PICTURES.map(({ file }) => file));

  expect(
    files.filter((file) => file.endsWith(".png") && !drawn.has(file)),
    "Nothing draws these approved pictures any more. If their case or width is gone on purpose, delete them from test/visual/__snapshots__."
  ).toEqual([]);
});
