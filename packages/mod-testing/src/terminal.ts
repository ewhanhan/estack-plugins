import { writeFile } from "node:fs/promises";
import path from "node:path";

import { TuiTest } from "@microsoft/tui-test";
import { expect } from "@playwright/test";

import type { Mode, View } from "./drawing.ts";
import type { Home } from "./home.ts";
import { createLog, waitForMod } from "./mod-log.ts";
import { endsLikeRow, findText, isHint } from "./screen.ts";
import type { Screen } from "./screen.ts";
import type { Session } from "./session.ts";
import { findPromptBox, findSite } from "./site.ts";
import type { Region } from "./site.ts";
import {
  PATIENCE,
  SAME_ROW_TIMEOUT,
  START_TIMEOUT,
  waitForText,
} from "./wait.ts";

const WHEEL = { down: 65, up: 64 };
const COLUMNS_APART = 2;
const LONGEST_TEXT = 800;
const MANY_STEPS = 100;

const COLORS = {
  dark: { background: "#1e1e1e", foreground: "#d4d4d4" },
  light: { background: "#ffffff", foreground: "#1f1f1f" },
} as const;

const NOTHING: Found = { cells: [], height: 0, left: 0, top: 0, width: 0 };

const WITHOUT_CELL = /[\p{M}\p{Cf}]/u;

type ClaudeOptions = {
  /** More arguments for the command `claude`. */
  readonly args?: readonly string[];
  readonly env?: Readonly<Record<string, string>>;
  readonly home: Home;
  readonly mode: Mode;
  /** The folder of the mod to load. */
  readonly plugin: string;
  readonly window: View["window"];
};

type Direction = keyof typeof WHEEL;

type Place = { readonly column: number; readonly row: number };

type Found = Region & { readonly cells: Screen };

/**
 * A terminal with Claude Code in it. It has no way to write a text and Enter at once,
 * because Claude Code can lose such an Enter.
 */
export type ClaudeTerminal = Omit<TuiTest, "submit" | "type" | "write"> & {
  /**
   * Writes at the cursor of the prompt box, and waits until the text is there. Claude Code
   * takes more than 800 letters at once for a paste, so write a longer text in parts.
   */
  readonly draft: (text: string) => Promise<void>;
  /**
   * Writes a text or a command, and presses Enter once the prompt box has it. While Claude
   * Code starts, it keeps a text that arrives, but an Enter right behind it can be lost.
   * Spaces and line breaks at the end are left out, as Claude Code does too.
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
  });

  const variables = Object.entries({
    CLAUDE_CODE_NO_FLICKER: "1",
    COLORTERM: "truecolor",
    TERM: "xterm-256color",
    ...home.env,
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

  const readRowToCursor = async () => {
    const { x, y } = await terminal.getCursor();
    const cells = await terminal.cells(0, y, x, 1);

    return cells.map(({ char }) => char).join("");
  };

  const write = async (text: string) => {
    const before = await readRowToCursor();
    await terminal.type(text);
    const latest = Date.now() + SAME_ROW_TIMEOUT;

    await expect
      .poll(
        async () => {
          const row = await readRowToCursor();
          const isNew = row !== before || Date.now() > latest;

          return isNew && endsLikeRow(text, row);
        },
        { ...PATIENCE, message: `the prompt box should have "${text}"` }
      )
      .toBe(true);
  };

  const draft = async (text: string) => {
    if (text.length > LONGEST_TEXT) {
      throw new Error(
        `Claude Code takes more than ${LONGEST_TEXT} letters at once for a paste. Write the text in parts, with draft.`
      );
    }

    const lines = text.replaceAll(/\r\n?/gu, "\n");
    const words = lines.trimEnd();

    if (words !== "") {
      await write(words);
    }

    if (words !== lines) {
      await write(lines.slice(words.length));
    }
  };

  const claude: ClaudeTerminal = Object.assign(terminal, {
    draft,
    submit: async (text: string) => {
      await draft(text.trimEnd());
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

const readText = (cells: Screen) =>
  cells.map((row) => row.join("").trimEnd()).join("\n");

const cut = (screen: Screen, { height, left, top, width }: Region) =>
  screen.slice(top, top + height).map((row) => row.slice(left, left + width));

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
  /** Stores what the terminal shows last, and ends Claude Code. */
  readonly close: () => Promise<void>;
  /**
   * Writes at the cursor of the prompt box, and waits until the text is there. Claude Code
   * takes more than 800 letters at once for a paste, so write a longer text in parts.
   */
  readonly draft: (text: string) => Promise<void>;
  /** Presses one key, such as "Up" or "Control+x". */
  readonly press: (key: string) => Promise<void>;
  /**
   * Reads what the mod shows, without what Claude Code draws around it. Empty when it shows
   * nothing. A terminal doesn't say whose pane is open. So while you test a mod in a pane,
   * open no other one.
   */
  readonly read: () => Promise<string>;
  /**
   * Reads the text in the prompt box. The gray hint in an empty box isn't part of it. A line
   * that is too long for the window comes as more than one. Each line break is a `\n`, and the
   * indent of the box isn't part of the text. Lines that the box has no room for are missing.
   * Null when there is no prompt box, for example while Claude Code asks for permission.
   */
  readonly readPromptBox: () => Promise<string | null>;
  /** Reads all that the terminal shows, also what isn't from the mod. */
  readonly readScreen: () => Promise<string>;
  readonly resize: (window: View["window"]) => Promise<void>;
  /**
   * Stores what the terminal shows, as a text and as a picture. tui-test can't draw every
   * sign. Then a second text says why there's no picture.
   */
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
  /**
   * How the path of each file begins that helps to find out why something went wrong, such as
   * `out/claude`. Each start needs its own.
   */
  readonly results: string;
  readonly session: Session;
  readonly window: View["window"];
};

/**
 * Starts Claude Code in a terminal without a window, waits until the mod is ready, and acts
 * as the person in front of it.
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
  const log = await createLog(results);

  const claude = await startClaude({
    home,
    mode,
    window,
    args: ["--debug-file", log, ...session.args, ...args],
    plugin: path.join(mod.root, "plugin"),
  });

  const save = async (name: string) => {
    const file = `${results}-${name}`;
    await writeFile(`${file}.txt`, await claude.text());

    try {
      await claude.screenshot(`${file}.png`);
    } catch (error) {
      await writeFile(`${file}-no-picture.txt`, String(error));
    }
  };

  const close = async () => {
    try {
      await save("screen");
    } finally {
      await claude.closeQuiet();
    }
  };

  try {
    await waitForMod(log, mod.name);
  } catch (error) {
    await close();
    throw error;
  }

  let lastColumn = -COLUMNS_APART;

  const find = async () => {
    const screen = await readCells(claude);
    const region = findSite(screen, mod.site) ?? NOTHING;

    return { ...region, cells: cut(screen, region) } satisfies Found;
  };

  const locate = async () => {
    const found = await find();

    if (found.cells.length === 0) {
      throw new Error(`${mod.name} shows nothing in the terminal.`);
    }

    return found;
  };

  const findWith = async (text: string) => {
    let found = NOTHING;

    await waitForText(mod.name, text, async () => {
      found = await find();

      return readText(found.cells);
    });

    return found;
  };

  const clickCell = async ({ column, row }: Place) => {
    const isNear = Math.abs(column - lastColumn) < COLUMNS_APART;
    lastColumn = isNear ? lastColumn + COLUMNS_APART : column;
    await claude.mouse.click(lastColumn, row);
  };

  const terminal: Terminal = {
    close,
    save,
    click: async ({ column, row }) => {
      const { left, top } = await locate();
      await clickCell({ column: left + column, row: top + row });
    },
    clickText: async (text) => {
      const { cells, left, top } = await findWith(text);
      const place = findText(cells, text);

      if (place === null) {
        throw new Error(`No single line of ${mod.name} has "${text}".`);
      }

      await clickCell({ column: left + place.column, row: top + place.row });
    },
    draft: claude.draft,
    press: async (key) => {
      await claude.keyboard.press(key);
    },
    read: async () => {
      const { cells } = await find();

      return readText(cells).trimEnd();
    },
    readPromptBox: async () => {
      const screen = await readCells(claude);
      const box = findPromptBox(screen);

      if (box === null) {
        return null;
      }

      const { height, left, top, width } = box;
      const cells = await claude.cells(left, top, width, height);

      return isHint(cells) ? "" : readText(cut(screen, box));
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
    waitFor: async (text) => {
      await findWith(text);
    },
  };

  return terminal;
};
