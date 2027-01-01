import { TuiTest } from "@microsoft/tui-test";
import { test as base, expect } from "@playwright/test";
import type { Page } from "@playwright/test";

import type { Mode } from "../drawing.ts";
import { COLORS } from "../terminal-colors.ts";
import { writeTerminalPage } from "./terminal-page.ts";

const CELL = { height: 17, width: 8.5 };
const SCALE = 2;
const WINDOW = { cols: 24, rows: 12 };

const SIGNS = [
  "✓",
  "⚗\uFE0E",
  "⛁",
  "❤\uFE0F",
  "🎁",
  "👩‍💻",
  "割",
  "ｆ",
  "ب",
  "e\u0301",
  "⎿",
];

const style = (code: string, text: string) => `\u001B[${code}m${text}\u001B[0m`;

type Options = {
  readonly firstColumn?: number;
  readonly mode?: Mode;
};

const readCells = async (
  text: string,
  { firstColumn = 0, mode = "dark" }: Options
) => {
  const terminal = TuiTest.ephemeral("page", {
    backend: "ghostty",
    profile: { colors: COLORS[mode] },
  });

  try {
    const print = `process.stdout.write(${JSON.stringify(text)}); setInterval(() => {}, 1000)`;
    await terminal.run(process.execPath, ["-e", print], WINDOW);
    await terminal.waitIdle();

    return await terminal.cells(
      firstColumn,
      0,
      WINDOW.cols - firstColumn,
      WINDOW.rows
    );
  } finally {
    await terminal.closeQuiet();
  }
};

const readColors = async (
  page: Page,
  places: readonly (readonly [x: number, y: number])[]
) => {
  const picture = await page.locator("main").screenshot();

  return await page.evaluate(
    async ({ bytes, wanted }) => {
      const bitmap = await createImageBitmap(new Blob([new Uint8Array(bytes)]));
      const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
      const context = canvas.getContext("2d");
      context?.drawImage(bitmap, 0, 0);

      return wanted.map(([x, y]) => {
        const [red, green, blue] = context?.getImageData(x, y, 1, 1).data ?? [];

        return `#${[red, green, blue].map((part) => part?.toString(16).padStart(2, "0")).join("")}`;
      });
    },
    { bytes: [...picture], wanted: [...places] }
  );
};

const findLetters = async (page: Page) =>
  await page.evaluate(({ height, width }) => {
    const found: { char: string; x: number; y: number }[] = [];

    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT
    );

    while (walker.nextNode() !== null) {
      const { currentNode: node } = walker;

      for (const match of (node.textContent ?? "").matchAll(/[abc]/gu)) {
        const range = document.createRange();
        range.setStart(node, match.index);
        range.setEnd(node, match.index + 1);
        const { left, top } = range.getBoundingClientRect();
        found.push({ char: match[0], x: left / width, y: top / height });
      }
    }

    return found;
  }, CELL);

type Fixtures = {
  readonly show: (
    text: string,
    options?: Options
  ) => Promise<Awaited<ReturnType<typeof readCells>>>;
};

const test = base.extend<Fixtures>({
  show: async ({ page }, use) => {
    await use(async (text, options = {}) => {
      const cells = await readCells(text, options);
      await page.setContent(writeTerminalPage(cells, options.mode ?? "dark"));

      return cells;
    });
  },
});

test.use({ deviceScaleFactor: SCALE });

test("each letter is in its column, whatever font the signs before it have", async ({
  page,
  show,
}) => {
  const cells = await show(
    SIGNS.map((sign) => `a${sign}b${sign}c`).join("\r\n")
  );

  const letters = cells
    .filter(({ char }) => /^[abc]$/u.test(char))
    .map(({ char, x, y }) => ({ char, x, y }));

  expect(letters).toHaveLength(3 * SIGNS.length);
  expect(await findLetters(page)).toEqual(letters);
});

test("the columns stay when the part begins in the middle of a wide letter", async ({
  page,
  show,
}) => {
  await show("割b", { firstColumn: 1 });

  expect(await findLetters(page)).toEqual([{ char: "b", x: 1, y: 0 }]);
});

for (const [code, what] of [
  ["0", "normal"],
  ["1", "bold"],
  ["3", "italic"],
] as const) {
  test(`${what} lines and blocks have no gap`, async ({ page, show }) => {
    const row = style(code, "│█▎");
    await show([row, row, row].join("\r\n"));
    const height = 3 * CELL.height * SCALE;

    const colors = await readColors(
      page,
      Array.from({ length: height }, (_, y) => y).flatMap((y) => [
        [8, y],
        [25, y],
        [35, y],
      ])
    );

    expect([...new Set(colors)]).toEqual([COLORS.dark.foreground]);
  });
}

for (const [code, what, color] of [
  ["31", "a numbered color", COLORS.dark.red],
  ["94", "a bright one", COLORS.dark.brightBlue],
  ["38;5;9", "number 9 of 256", COLORS.dark.brightRed],
  ["38;5;67", "number 67 of 256", "#5f87af"],
  ["38;5;45", "number 45 of 256", "#00d7ff"],
  ["38;5;244", "a gray of the 256", "#808080"],
  ["38;2;200;100;0", "a full color", "#c86400"],
  ["7;31", "inverse text", COLORS.dark.background],
  ["8", "hidden text", COLORS.dark.background],
] as const) {
  test(`${what} is ${color}`, async ({ page, show }) => {
    await show(style(code, "█"));

    expect(await readColors(page, [[8, 17]])).toEqual([color]);
  });
}

for (const [mode, color] of [
  ["dark", "#797979"],
  ["light", "#8f8f8f"],
] as const) {
  test(`dim text is halfway to the paper in ${mode} mode`, async ({
    page,
    show,
  }) => {
    await show(style("2", "█"), { mode });

    expect(await readColors(page, [[8, 17]])).toEqual([color]);
  });
}

test("the line under a text is below every sign of it", async ({
  page,
  show,
}) => {
  await show(style("4", "a✓割a"));
  const columns = Array.from({ length: 5 * CELL.width * SCALE }, (_, x) => x);
  const rows = Array.from({ length: CELL.height * SCALE }, (_, y) => y);

  const colors = await readColors(
    page,
    rows.flatMap((y) => columns.map((x) => [x, y] as const))
  );

  const isLine = (y: number) =>
    columns.every(
      (x) => colors[y * columns.length + x] === COLORS.dark.foreground
    );

  expect(rows.some(isLine)).toBe(true);
});

test("an emoji has colors, though Menlo has it without", async ({
  page,
  show,
}) => {
  await show("⚡");

  expect(await readColors(page, [[14, 13]])).toEqual([
    expect.stringMatching(/^#ff/u),
  ]);
});

test("a test can find a text, also when its parts look different", async ({
  page,
  show,
}) => {
  await show(`Prüfe ${style("1", "割引 ✓")} & <b>`);

  await expect(page.getByText("Prüfe 割引 ✓ & <b>")).toHaveCount(1);
});
