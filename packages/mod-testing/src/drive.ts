import { mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { setTimeout as wait } from "node:timers/promises";
import { parseArgs } from "node:util";

import { expect } from "@playwright/test";

import type { Answer } from "./api.ts";
import type { Mod } from "./mod.ts";
import { addRecorder } from "./record.ts";
import { createSession } from "./session.ts";
import type { Scenario, Session } from "./session.ts";
import { openTerminal } from "./terminal.ts";
import type { Terminal } from "./terminal.ts";
import { PATIENCE, readWhenStill } from "./wait.ts";

const SIZE = /^(?<width>\d+)x(?<height>\d+)$/u;
const HARD_SPACES = /\u00A0/gu;
const NAME_COLUMNS = 17;
const BETWEEN_KEYS = 50;
const SETTLING = 500;
const SECOND = 1000;

/** Something that a person can do with a mod, for `drive`. */
export type Step<Page> = {
  /** What it does, for the list of all steps. */
  readonly about: string;
  readonly run: (page: Page, words: string) => Promise<void>;
  /** What comes after its name and a colon, such as `<text>`. */
  readonly words?: string;
};

const readSize = (words: string) => {
  const { height, width } = SIZE.exec(words)?.groups ?? {};

  if (height === undefined || width === undefined) {
    throw new Error(`"${words}" isn't a size. Write it like 120x40.`);
  }

  return { height: Number(height), width: Number(width) };
};

const findFolder = ({ root }: Mod, name: string) => {
  const results = path.join(root, "test/out");
  const folder = path.resolve(results, "drive", name);

  if (!folder.startsWith(`${results}${path.sep}`)) {
    throw new Error(
      `A drive empties the folder in --name first, so that has to be in ${results}. This one is ${folder}.`
    );
  }

  return folder;
};

const readScreen = async (terminal: Terminal) => {
  const screen = await terminal.readScreen();

  return screen.replaceAll(HARD_SPACES, " ");
};

const STEPS = {
  click: {
    about: "click the first place in the mod that has this text",
    run: async (terminal, words) => {
      await terminal.clickText(words);
    },
    words: "<text>",
  },
  gone: {
    about: "wait until the screen no longer has this text, or stop",
    run: async (terminal, words) => {
      await expect
        .poll(async () => await readScreen(terminal), PATIENCE)
        .not.toContain(words);
    },
    words: "<text>",
  },
  press: {
    about:
      'press a key, or several with spaces between them: "Up", "Control+x x"',
    run: async (terminal, words) => {
      // oxlint-disable no-await-in-loop -- A person presses one key after the other.
      for (const key of words.split(" ")) {
        await terminal.press(key);
        await wait(BETWEEN_KEYS);
      }
      // oxlint-enable no-await-in-loop
    },
    words: "<keys>",
  },
  see: {
    about: "wait until the screen has this text, or stop",
    run: async (terminal, words) => {
      await expect
        .poll(async () => await readScreen(terminal), PATIENCE)
        .toContain(words);
    },
    words: "<text>",
  },
  size: {
    about: "change the size of the terminal",
    run: async (terminal, words) => {
      await terminal.resize(readSize(words));
    },
    words: "120x40",
  },
  type: {
    about: "write a text or a command, and press Enter",
    run: async (terminal, words) => {
      await terminal.submit(words);
    },
    words: "<text>",
  },
  wait: {
    about: "wait that long",
    run: async (_terminal, words) => {
      await wait(Number(words) * SECOND);
    },
    words: "<seconds>",
  },
  wheel: {
    about: "turn the wheel over the mod, as far as it goes",
    run: async (terminal, words) => {
      await terminal.scroll(words === "up" ? "up" : "down");
    },
    words: "up|down",
  },
} satisfies Readonly<Record<string, Step<Terminal>>>;

const describeStep = <Page>([name, { about, words }]: [string, Step<Page>]) => {
  const form = words === undefined ? name : `${name}:${words}`;

  return `  ${form.padEnd(NAME_COLUMNS)}${about}`;
};

const adaptSteps = <Page, Here>(
  steps: Readonly<Record<string, Step<Page>>>,
  find: (here: Here) => Page
) =>
  Object.entries(steps).map(([name, step]) => {
    const adapted: Step<Here> = {
      ...step,
      run: async (here, words) => {
        await step.run(find(here), words);
      },
    };

    return [name, adapted] as const;
  });

type DriveOptions<Page, Reply extends Answer> = {
  /** Makes what the steps of the mod act on. */
  readonly createPage: (terminal: Terminal, session: Session<Reply>) => Page;
  readonly mod: Mod;
  readonly scenario: Scenario<Reply>;
  /** The steps that only this mod has. None can have the name of one that every mod has. */
  readonly steps: Readonly<Record<string, Step<Page>>> & {
    readonly [Name in keyof typeof STEPS]?: never;
  };
};

/**
 * Starts a session in a terminal without a window, and does what the command line says, one
 * step after the other. Each step leaves the screen, as a text and as a picture. In the
 * end, it writes what the screen has.
 *
 * `--name` is the folder for all that, in `test/out/drive`. It's emptied first, so it can't
 * be one outside of `test/out`.
 */
export const drive = async <Page, Reply extends Answer>({
  createPage,
  mod,
  scenario,
  steps,
}: DriveOptions<Page, Reply>) => {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: {
      name: { default: "last", type: "string" },
      size: { default: "160x44", type: "string" },
    },
  });

  type Here = { readonly page: Page; readonly terminal: Terminal };

  const all = new Map([
    ...adaptSteps(steps, ({ page }: Here) => page),
    ...adaptSteps(STEPS, ({ terminal }: Here) => terminal),
  ]);

  const usage = [
    "Say what to do, one step after the other:",
    "",
    "  pnpm run drive [--name last] [--size 160x44] <step> …",
    "",
    ...[...all].map(describeStep),
  ].join("\n");

  if (positionals.length === 0) {
    throw new Error(usage);
  }

  const chosen = positionals.map((written) => {
    const [name = "", ...rest] = written.split(":");
    const step = all.get(name);

    if (step === undefined) {
      throw new Error(`There is no step "${name}". ${usage}`);
    }

    return { step, written, words: rest.join(":") };
  });

  const window = readSize(values.size);
  const out = findFolder(mod, values.name);
  await rm(out, { force: true, recursive: true });
  await mkdir(out, { recursive: true });

  const session = addRecorder(
    await createSession({ mod, scenario }),
    path.join(out, "calls.json")
  );

  const act = async (terminal: Terminal) => {
    const here = { page: createPage(terminal, session), terminal };
    await readWhenStill(terminal.readScreen);

    // oxlint-disable no-await-in-loop -- A person does one thing after the other.
    for (const [index, { step, words, written }] of chosen.entries()) {
      console.log(`${index + 1}. ${written}`);
      await step.run(here, words);
      await wait(SETTLING);
      await terminal.save(String(index + 1));
    }
    // oxlint-enable no-await-in-loop
  };

  try {
    const terminal = await openTerminal({
      results: path.join(out, "claude"),
      session,
      window,
    });

    try {
      await act(terminal);
    } catch (error) {
      process.exitCode = 1;
      console.error(`It stopped here: ${String(error)}`);
    } finally {
      console.log(await terminal.readScreen());
      await terminal.close();
    }
  } finally {
    await session.close(out);
    console.log(`What each step left is in ${path.relative("", out)}.`);
  }
};
