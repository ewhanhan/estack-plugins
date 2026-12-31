import { mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { setTimeout as wait } from "node:timers/promises";
import { parseArgs } from "node:util";

import { z } from "zod";

import { openTerminal } from "../../pages/terminal.page.ts";
import { addIds } from "./calls.ts";
import type { Calls } from "./calls.ts";
import { findFailures } from "./failures.ts";
import { createSession, readWhenStill, waitUntil } from "./session.ts";

const RECORDER = path.join(import.meta.dirname, "recorder");
const SIZE = /^(?<width>\d+)x(?<height>\d+)$/u;
const OWN_CALL = /^(?<tool>\S+) (?<input>.+)$/su;
const HARD_SPACES = /\u00A0/gu;
const BETWEEN_KEYS = 50;
const SETTLING = 500;
const SECOND = 1000;

const USAGE = `Say what to do, one step after the other:

  pnpm run drive [--name last] [--size 160x44] <step> …

  turn             let Claude make the calls of its next turn, and wait until it has
  call:<tool and input>
                   let Claude make a call of your own, and go on while it runs:
                   'call:Bash {"command":"ls"}'
  type:<text>      write a text or a command, and press Enter
  press:<keys>     press a key, or several with spaces between them: "Up", "Control+x x"
  click:<text>     click the first place in the pane that has this text
  wheel:up|down    turn the wheel over the pane, as far as it goes
  size:120x40      change the size of the terminal
  see:<text>       wait until the screen has this text, or stop
  gone:<text>      wait until the screen no longer has it, or stop
  wait:<seconds>   wait that long`;

const readSize = (words: string) => {
  const { height, width } = SIZE.exec(words)?.groups ?? {};

  if (height === undefined || width === undefined) {
    throw new Error(`"${words}" isn't a size. Write it like 120x40.`);
  }

  return { height: Number(height), width: Number(width) };
};

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: {
    name: { default: "last", type: "string" },
    size: { default: "160x44", type: "string" },
  },
});

if (positionals.length === 0) {
  throw new Error(USAGE);
}

const steps = positionals.map((step) => {
  const [action = "", ...words] = step.split(":");

  return { action, step, words: words.join(":") };
});

const inputSchema = z.record(z.string(), z.json());

const readCall = (words: string) => {
  const { input = "", tool = "" } = OWN_CALL.exec(words)?.groups ?? {};

  return { tool, input: inputSchema.parse(JSON.parse(input)) };
};

const planTurns = ({ subagent, turns }: Calls) => {
  const rest = [...turns];

  const planned = steps.flatMap(({ action, words }, index) => {
    if (action === "call") {
      return [addIds(`step${index + 1}`, [readCall(words)])];
    }

    return action === "turn" ? rest.splice(0, 1) : [];
  });

  return { subagent, turns: [...planned, ...rest] };
};

const window = readSize(values.size);
const out = path.join(import.meta.dirname, "../../out/drive", values.name);

await rm(out, { force: true, recursive: true });

await mkdir(out, { recursive: true });

const session = await createSession(planTurns);
const { args, home } = session;
const env = { ...home.env, CALLS_FILE: path.join(out, "calls.json") };

const terminal = await openTerminal({
  window,
  results: path.join(out, "claude"),
  session: {
    ...session,
    args: [...args, "--plugin-dir", RECORDER],
    home: { ...home, env },
  },
});

const waitForScreen = async (words: string, isThere: boolean) => {
  await waitUntil(
    async () => {
      const screen = await terminal.readAll();

      return screen.replaceAll(HARD_SPACES, " ").includes(words) === isThere;
    },
    `the screen ${isThere ? "never had" : "still has"} "${words}"`
  );
};

const ACTIONS = new Map<string, (words: string) => Promise<void>>([
  [
    "call",
    async () => {
      await terminal.startTurn();
    },
  ],
  ["click", terminal.clickText],
  [
    "gone",
    async (words) => {
      await waitForScreen(words, false);
    },
  ],
  [
    "press",
    async (words) => {
      // oxlint-disable no-await-in-loop -- A person presses one key after the other.
      for (const key of words.split(" ")) {
        await terminal.press(key);
        await wait(BETWEEN_KEYS);
      }
      // oxlint-enable no-await-in-loop
    },
  ],
  [
    "see",
    async (words) => {
      await waitForScreen(words, true);
    },
  ],
  [
    "size",
    async (words) => {
      await terminal.resize(readSize(words));
    },
  ],
  ["turn", terminal.takeTurn],
  ["type", terminal.type],
  [
    "wait",
    async (words) => {
      await wait(Number(words) * SECOND);
    },
  ],
  [
    "wheel",
    async (words) => {
      await terminal.scroll(words === "up" ? "up" : "down");
    },
  ],
]);

try {
  await readWhenStill(terminal.readAll);

  // oxlint-disable no-await-in-loop -- A person does one thing after the other.
  for (const [index, { action, step, words }] of steps.entries()) {
    const act = ACTIONS.get(action);

    if (act === undefined) {
      throw new Error(`There is no step "${action}". ${USAGE}`);
    }

    console.log(`${index + 1}. ${step}`);
    await act(words);
    await wait(SETTLING);
    await terminal.save(String(index + 1));
  }
  // oxlint-enable no-await-in-loop
} catch (error) {
  process.exitCode = 1;
  console.error(`It stopped here: ${String(error)}`);
} finally {
  console.log(await terminal.readAll());
  await terminal.close();
  await session.close(out);
  const failures = await findFailures(out);

  if (failures.length > 0) {
    process.exitCode = 1;
    console.error(["A part of the mod failed:", ...failures].join("\n"));
  }

  console.log(`What each step left is in ${path.relative("", out)}.`);
}
