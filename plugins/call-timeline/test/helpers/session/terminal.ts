import { writeFile } from "node:fs/promises";
import path from "node:path";

import { TuiTest } from "@microsoft/tui-test";
import { expect } from "@playwright/test";

import type { Home } from "../apps/home.ts";
import type { Mode, View } from "./drawing.ts";
import type { Screen } from "./mod.ts";
import type { Session } from "./session.ts";
import { PATIENCE } from "./wait.ts";

const START_TIMEOUT = 15_000;
const WHEEL = { down: 65, up: 64 };
const COLUMNS_APART = 2;
const MANY_STEPS = 100;

const COLORS = {
  dark: { background: "#1e1e1e", foreground: "#d4d4d4" },
  light: { background: "#ffffff", foreground: "#1f1f1f" },
} as const;

const WITHOUT_CELL = /[\p{M}\p{Cf}]/u;

type ClaudeOptions = {
  /** More arguments for the command `claude`. */
  readonly args?: readonly string[];
  readonly env?: Readonly<Record<string, string>>;
  readonly home: Home;
  readonly mode: Mode;
  /** The folder of the mod to load. */
  readonly plugin: string;
  /** Where a report of all that happened goes, when `close` hears that something failed. */
  readonly trace?: string;
  readonly window: View["window"];
};

type Direction = keyof typeof WHEEL;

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
    direction: Direction,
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
  trace,
  window,
}: ClaudeOptions) => {
  const terminal = TuiTest.ephemeral("look", {
    backend: "ghostty",
    profile: { colors: COLORS[mode] },
    style: {
      canvasPadding: 0,
      contentPadding: 0,
      shadow: { enabled: false },
      window: { titleBar: false },
    },
    ...(trace !== undefined && {
      trace: { directory: trace, mode: "on-failure" },
    }),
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
    await terminal.getByText("❯").first().wait({ timeout: START_TIMEOUT });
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

      await expect
        .poll(
          async () => {
            const word = await readWordAtCursor();

            return word !== "" && text.endsWith(word);
          },
          { ...PATIENCE, message: `the prompt box has "${text}"` }
        )
        .toBe(true);

      await terminal.press("Enter");
    },
    turnWheel: async (
      direction: Direction,
      { column, row }: Place,
      steps: number
    ) => {
      const step = `\u001B[<${WHEEL[direction]};${column + 1};${row + 1}M`;
      await terminal.write(step.repeat(steps));
    },
  });

  return claude;
};

const readCells = async (terminal: Pick<TuiTest, "cells" | "packedScreen">) => {
  const { cols, rows, utf8 } = await terminal.packedScreen();
  const lines = new TextDecoder().decode(utf8).split("\n").slice(0, rows);

  const screen: Screen = await Promise.all(
    lines.map(async (line, row) => {
      // oxlint-disable-next-line typescript/no-misused-spread -- A cell has one code point. `cells` reads the rows where that isn't so.
      const letters = [...line];

      if (letters.length === cols && !WITHOUT_CELL.test(line)) {
        return letters;
      }

      const cells = await terminal.cells(0, row, cols, 1);

      return cells.map(({ char }) => char);
    })
  );

  return screen;
};

/** A terminal with Claude Code in it, and with the mod in that. */
export type Terminal = {
  /** Clicks a place in what the mod shows. Its upper left corner is column 0 and row 0. */
  readonly click: (place: Place) => Promise<void>;
  /** Clicks the first place in the mod that has a text, once there is one. */
  readonly clickText: (text: string) => Promise<void>;
  /** Ends Claude Code. When something failed, a report of all that happened stays. */
  readonly close: (result: { readonly failed: boolean }) => Promise<void>;
  /** Presses one key, such as "Up" or "Control+x". */
  readonly press: (key: string) => Promise<void>;
  /** Reads the lines that the mod shows. There are none when it shows nothing. */
  readonly read: () => Promise<readonly string[]>;
  /** Reads all that the terminal shows, also what isn't from the mod. */
  readonly readScreen: () => Promise<string>;
  readonly resize: (window: View["window"]) => Promise<void>;
  /** Stores what the terminal shows, as a text and as a picture. */
  readonly save: (name: string) => Promise<void>;
  /** Turns the mouse wheel over the mod, as far as it goes. */
  readonly scroll: (direction: Direction) => Promise<void>;
  /** Writes a prompt or a command, and presses Enter once the prompt box has it. */
  readonly submit: (text: string) => Promise<void>;
  /** Waits until the mod shows a text. */
  readonly waitFor: (text: string) => Promise<void>;
};

type TerminalOptions = {
  /** More arguments for the command `claude`. */
  readonly args?: readonly string[];
  /** Where to store what helps to find out why something went wrong. */
  readonly results: string;
  readonly session: Session;
  readonly window: View["window"];
};

/**
 * Starts Claude Code in a terminal without a window, and acts as the person in front of
 * it.
 *
 * Two quick clicks at one place, or one column apart, are a double click, which selects a
 * word. So a click always goes at least two columns away from the one before it. Keys that
 * arrive in the same moment scroll a pane instead of moving the focus, so `press` takes
 * only one.
 *
 * To find the mod, it has to know what each cell of the screen has. `packedScreen` takes a
 * fraction of the time that `cells` does, but it has only the letters of a row, and a wide
 * letter takes two cells. So `cells` reads only the rows where the two don't agree.
 */
export const openTerminal = async ({
  args = [],
  results,
  session,
  window,
}: TerminalOptions) => {
  const { home, mod, mode } = session;

  const claude = await startClaude({
    home,
    mode,
    window,
    args: ["--debug-file", `${results}-debug.log`, ...session.args, ...args],
    plugin: path.join(mod.root, "plugin"),
    trace: `${results}-trace`,
  });

  let lastColumn = -COLUMNS_APART;

  const find = async () => {
    const screen = await readCells(claude);
    const region = mod.findInTerminal(screen);

    if (region === null) {
      return null;
    }

    const { height, left, top, width } = region;

    return {
      ...region,
      lines: screen.slice(top, top + height).map((row) =>
        row
          .slice(left, left + width)
          .join("")
          .trimEnd()
      ),
    };
  };

  const locate = async () => {
    const found = await find();

    if (found === null) {
      throw new Error(`${mod.name} shows nothing in the terminal.`);
    }

    return found;
  };

  const read = async () => {
    const found = await find();

    return found?.lines ?? [];
  };

  const click = async ({ column, row }: Place) => {
    const { left, top } = await locate();
    const wanted = left + column;
    const isNear = Math.abs(wanted - lastColumn) < COLUMNS_APART;
    lastColumn = isNear ? lastColumn + COLUMNS_APART : wanted;
    await claude.mouse.click(lastColumn, top + row);
  };

  const save = async (name: string) => {
    await writeFile(`${results}-${name}.txt`, await claude.text());
    await claude.screenshot(`${results}-${name}.png`);
  };

  const waitFor = async (text: string) => {
    await expect
      .poll(
        async () => {
          const lines = await read();

          return lines.join("\n");
        },
        { ...PATIENCE, message: `${mod.name} shows "${text}"` }
      )
      .toContain(text);
  };

  const terminal: Terminal = {
    click,
    read,
    save,
    waitFor,
    clickText: async (text) => {
      await waitFor(text);
      const { lines } = await locate();
      const row = lines.findIndex((line) => line.includes(text));
      await click({ column: lines[row]?.indexOf(text) ?? 0, row });
    },
    close: async ({ failed }) => {
      try {
        await save("screen");
      } finally {
        await claude.close({ failed });
      }
    },
    press: async (key) => {
      await claude.keyboard.press(key);
    },
    readScreen: async () => await claude.text(),
    resize: async ({ height, width }) => {
      await claude.resize(width, height);
    },
    scroll: async (direction) => {
      const { height, left, top, width } = await locate();

      const middle = {
        column: left + Math.floor(width / 2),
        row: top + Math.floor(height / 2),
      };

      await claude.turnWheel(direction, middle, MANY_STEPS);
    },
    submit: claude.submit,
  };

  return terminal;
};
