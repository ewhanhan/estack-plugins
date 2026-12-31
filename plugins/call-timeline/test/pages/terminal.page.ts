import { writeFile } from "node:fs/promises";

import type { View } from "../../plugin/test/views.ts";
import { startClaude } from "../helpers/apps/terminal.ts";
import { NEXT_TURN } from "../helpers/session/calls.ts";
import { findCards, readScreen } from "../helpers/session/screen.ts";
import {
  PLUGIN,
  readWhenStill,
  waitUntil,
} from "../helpers/session/session.ts";
import type { Session } from "../helpers/session/session.ts";

const CLICK_COLUMNS = [8, 12] as const;
const KEYS = { down: "Down", enter: "Enter", escape: "Escape", up: "Up" };
const WHEEL = { down: 65, up: 64 };
const MANY_TURNS = 100;

const turnWheel = (
  direction: keyof typeof WHEEL,
  { column, row }: { readonly column: number; readonly row: number }
) => `\u001B[<${WHEEL[direction]};${column + 1};${row + 1}M`;

type TerminalOptions = {
  /** Where to store what helps to find out why something went wrong. */
  readonly results: string;
  readonly session: Session;
  readonly window: View["window"];
};

/**
 * Starts Claude Code in a terminal without a window, and acts as the person in front of
 * it. Two quick clicks at one place are a double click, which selects a word, so a click
 * never goes to the column of the one before it.
 */
export const openTerminal = async ({
  results,
  session,
  window,
}: TerminalOptions) => {
  const terminal = await startClaude({
    args: ["--debug-file", `${results}-debug.log`, ...session.args],
    home: session.home,
    mode: "dark",
    plugin: PLUGIN,
    window,
  });

  let size = window;
  let clicks = 0;
  let turns = 0;

  const read = async () => await readScreen(terminal, size);

  const readText = async () => {
    const { lines } = await read();

    return lines.join("\n");
  };

  const readAll = async () => await terminal.text();

  const readCards = async () => {
    await readWhenStill(readAll);

    return findCards(await read());
  };

  return {
    readAll,
    readCards,
    readText,
    click: async (row: number) => {
      const { left } = await read();
      clicks += 1;
      const column = CLICK_COLUMNS[clicks % 2 === 0 ? 0 : 1];
      await terminal.mouse.click(left + column, row);
    },
    clickText: async (text: string) => {
      const { left, lines, top } = await read();

      const row = lines.findIndex(
        (line, index) => index > top && line.includes(text)
      );

      const column = lines[row]?.indexOf(text) ?? 0;
      await terminal.mouse.click(left + column, row);
    },
    close: async () => {
      await writeFile(`${results}-screen.txt`, await terminal.text());
      await terminal.screenshot(`${results}-screen.png`);
      await terminal.closeQuiet();
    },
    openTimeline: async () => {
      await terminal.write("/timeline\r");
      await terminal.getByText("No tool calls yet.").first().wait();
    },
    goToTimeline: async () => {
      await terminal.write("/timeline\r");
    },
    press: async (key: keyof typeof KEYS) => {
      await terminal.keyboard.press(KEYS[key]);
    },
    resize: async (next: View["window"]) => {
      size = next;
      await terminal.resize(next.width, next.height);
    },
    scroll: async (direction: keyof typeof WHEEL) => {
      const { left, top } = await read();
      const place = { column: left + CLICK_COLUMNS[0], row: top + 5 };
      await terminal.write(turnWheel(direction, place).repeat(MANY_TURNS));
    },
    takeTurn: async () => {
      turns += 1;
      const turn = turns;
      await terminal.write(`${NEXT_TURN}\r`);

      await waitUntil(
        async () => await Promise.resolve(session.hasFinished(turn)),
        `turn ${turn} is finished`
      );

      await readWhenStill(readAll);
    },
    waitFor: async (text: string) => {
      await waitUntil(async () => {
        const shown = await readText();

        return shown.includes(text);
      }, `the pane shows "${text}"`);
    },
  };
};

/** A terminal with Claude Code in it. */
export type Terminal = Awaited<ReturnType<typeof openTerminal>>;
