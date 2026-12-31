import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { TuiTest } from "@microsoft/tui-test";
import type { Browser } from "@playwright/test";
import { z } from "zod";

import type { Mode, View } from "../../../plugin/test/views.ts";
import { waitUntil } from "../session/session.ts";
import { createHome } from "./home.ts";
import type { Home } from "./home.ts";
import { checkRoom } from "./room.ts";
import type { Draw } from "./room.ts";

const STAGE = path.join(import.meta.dirname, "stage");
const TIMEOUT = 15_000;
const WHEEL = { down: 65, up: 64 };

const roomSchema = z.object({
  columns: z.number(),
  placement: z.enum(["dock", "inline"]),
  rows: z.number(),
});

const COLORS = {
  dark: { background: "#1e1e1e", foreground: "#d4d4d4" },
  light: { background: "#ffffff", foreground: "#1f1f1f" },
} as const;

const findFrame = (screen: string) => {
  const lines = screen.split("\n");
  const top = lines.findIndex((line) => line.includes("╭"));
  const bottom = lines.findLastIndex((line) => line.includes("╯"));
  const left = lines[top]?.indexOf("╭") ?? 0;
  const right = lines[top]?.lastIndexOf("╮") ?? 0;

  return { bottom, left, right, top };
};

type Frame = ReturnType<typeof findFrame>;

const showInPage = async (
  browser: Browser,
  screenshot: Buffer,
  { bottom, left, right, top }: Frame,
  { height: rows, width: columns }: View["window"]
) => {
  const page = await browser.newPage();
  await page.setContent(
    `<style>* { margin: 0 }</style><img src="data:image/png;base64,${screenshot.toString("base64")}">`
  );
  const image = await page.locator("img").boundingBox();

  const cell = {
    height: (image?.height ?? 0) / rows,
    width: (image?.width ?? 0) / columns,
  };

  return {
    page,
    clip: {
      height: (bottom - top + 1) * cell.height,
      width: (right - left + 1) * cell.width,
      x: left * cell.width,
      y: top * cell.height,
    },
  };
};

type Session = {
  /** More arguments for the command `claude`. */
  readonly args?: readonly string[];
  readonly env?: Readonly<Record<string, string>>;
  readonly home: Home;
  readonly mode: Mode;
  /** The folder of the mod to load. */
  readonly plugin: string;
  readonly window: View["window"];
};

type Place = { readonly column: number; readonly row: number };

/**
 * A terminal with Claude Code in it. It has no way to write a text and Enter at once,
 * because Claude Code can lose such an Enter.
 */
export type ClaudeTerminal = Omit<TuiTest, "submit" | "type" | "write"> & {
  /**
   * Writes a text or a command, and presses Enter once the prompt box has it. While Claude
   * Code starts, it keeps a text that arrives, but an Enter right behind it can be lost.
   */
  readonly submit: (text: string) => Promise<void>;
  /** Turns the mouse wheel at a place, one step after the other. */
  readonly turnWheel: (
    direction: keyof typeof WHEEL,
    place: Place,
    steps: number
  ) => Promise<void>;
};

/**
 * Starts the Claude Code that is installed, in a terminal without a window, and waits
 * until it shows the prompt box. It gets none of the variables around it.
 */
export const startClaude = async ({
  args = [],
  env = {},
  home,
  mode,
  plugin,
  window,
}: Session) => {
  const terminal = TuiTest.ephemeral("look", {
    backend: "ghostty",
    profile: { colors: COLORS[mode] },
    style: {
      canvasPadding: 0,
      contentPadding: 0,
      shadow: { enabled: false },
      window: { titleBar: false },
    },
  });

  const variables = Object.entries({
    ...home.env,
    CLAUDE_CODE_NO_FLICKER: "1",
    COLORTERM: "truecolor",
    TERM: "xterm-256color",
    ...env,
  }).map(([name, value]) => `${name}=${value}`);

  await terminal.run(
    "env",
    [
      "-i",
      ...variables,
      "claude",
      "--plugin-dir",
      plugin,
      "--permission-mode",
      "default",
      ...args,
    ],
    { cols: window.width, cwd: home.project, rows: window.height }
  );

  try {
    await terminal.getByText("❯").first().wait({ timeout: TIMEOUT });
  } catch (error) {
    await terminal.closeQuiet();
    throw error;
  }

  const readWordAtCursor = async () => {
    const { x, y } = await terminal.getCursor();
    const cells = await terminal.cells(0, y, x, 1);
    const text = cells.map(({ char }) => char).join("");

    return text.split(/\s/u).at(-1) ?? "";
  };

  const claude: ClaudeTerminal = Object.assign(terminal, {
    submit: async (text: string) => {
      await terminal.type(text);

      await waitUntil(async () => {
        const word = await readWordAtCursor();

        return word !== "" && text.endsWith(word);
      }, `the prompt box has "${text}"`);

      await terminal.press("Enter");
    },
    turnWheel: async (
      direction: keyof typeof WHEEL,
      { column, row }: Place,
      steps: number
    ) => {
      const step = `\u001B[<${WHEEL[direction]};${column + 1};${row + 1}M`;
      await terminal.write(step.repeat(steps));
    },
  });

  return claude;
};

/**
 * Draws the pane as Claude Code does in a terminal. The mod in `stage` shows the
 * drawing there. Emoji are missing in the picture, though the terminal has them.
 */
export const drawInTerminal: Draw = async (
  browser,
  drawing,
  { folder, mode }
) => {
  const { window } = drawing.view;
  await mkdir(folder, { recursive: true });
  await writeFile(path.join(folder, "drawing.json"), JSON.stringify(drawing));

  const terminal = await startClaude({
    env: { LOOK_FOLDER: folder },
    home: await createHome({ folder, mode }),
    plugin: STAGE,
    mode,
    window,
  });

  try {
    await terminal.submit("/stage");
    await terminal.getByText("All").first().wait({ timeout: TIMEOUT });
    await terminal.waitIdle();

    checkRoom(
      drawing.view,
      roomSchema.parse(
        JSON.parse(await readFile(path.join(folder, "room.json"), "utf-8"))
      )
    );

    const frame = findFrame(await terminal.text());

    const edge = await terminal.cells(
      frame.right,
      frame.top + 1,
      1,
      frame.bottom - frame.top - 1
    );

    const screenshot = path.join(folder, "screen.png");
    await terminal.screenshot(screenshot);

    return {
      ...(await showInPage(browser, await readFile(screenshot), frame, window)),
      problems: edge.flatMap(({ char }, index) =>
        char === "│" ? [] : `Line ${index + 1} covers the frame of the pane`
      ),
    };
  } finally {
    await terminal.closeQuiet();
  }
};
