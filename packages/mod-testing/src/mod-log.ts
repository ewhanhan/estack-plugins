import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { expect } from "@playwright/test";

import { PATIENCE } from "./wait.ts";

const LOG = "-debug.log";
const TIME = /^\S+ /u;

const FAILURE =
  /hook (?:failed:|skipped)|callback threw|instance unmounted|(?:did not|failed to) load|promise a surface module did not return/u;

const NOT_LOADED = "Plugin loading errors:";
const REJECTED = "a promise a plugin did not await rejected";

const SAID_BY_MOD =
  /^\[\w+\] "?\[[^\]]+\] (?:surface )?(?:\$\.ui\.log|console\.)/u;

const listFailures = (log: string, name: string) => {
  const isNamed = new RegExp(String.raw`(?<![\w-])${name}[\]:@]`, "u");

  const lines = log
    .split("\n")
    .filter(
      (line) =>
        line.includes(NOT_LOADED) ||
        line.includes(REJECTED) ||
        (isNamed.test(line) && FAILURE.test(line))
    )
    .map((line) => line.replace(TIME, ""));

  return lines.every((line) => SAID_BY_MOD.test(line))
    ? []
    : [...new Set(lines)];
};

/**
 * Creates the log that one start of Claude Code writes, and gives its path. It fails when the
 * log is there already, because `waitForMod` would take the lines of an earlier start for
 * those of this one.
 */
export const createLog = async (results: string) => {
  const log = `${results}${LOG}`;
  await writeFile(log, "", { flag: "wx" });

  return log;
};

/**
 * Lists what Claude Code's logs say about parts of a mod that failed: a hook that threw or
 * took too long, a callback of a timer, a promise, a `Client`, or the whole module. Claude
 * Code goes on without such a part, and doesn't show each of these on the screen. A hook that
 * failed doesn't count when its `.catch` has answered.
 *
 * A mod can log words like these itself, with `$.ui.log` or `console`. They alone don't count.
 * Claude Code logs the error of a hook as if the mod had, but it always has another line about
 * that hook.
 *
 * When nothing waits for a promise and it rejects, the log doesn't always say whose it was.
 * It counts for this mod then. Claude Code has mods of its own in each session, but none of
 * them did that in version 2.1.358.
 */
export const findFailures = async (folder: string, name: string) => {
  const files = await readdir(folder);

  const logs = await Promise.all(
    files
      .filter((file) => file.endsWith(LOG))
      .map(async (file) => await readFile(path.join(folder, file), "utf-8"))
  );

  return listFailures(logs.join("\n"), name);
};

/**
 * Waits until a mod is ready: Claude Code has loaded it, and its hook for `session.start` is
 * over, or asks the person something. In a terminal, the prompt box is there a moment before
 * that. When Claude Code ends in this moment, the hook fails, though nothing is wrong with it.
 *
 * It fails when Claude Code can't load the mod, for example because nobody has built it.
 */
export const waitForMod = async (log: string, name: string) => {
  const loaded = `hooks module ${name}@inline loaded`;

  const isReady = new RegExp(
    [
      String.raw`${loaded} (?!.*\bsession\.start\b)`,
      String.raw`(?<![\w-])${name}@inline.* session\.start settled`,
      String.raw`\$\.tool\.call \(${name}\): AskUserQuestion`,
    ].join("|"),
    "u"
  );

  let failures: readonly string[] = [];

  await expect
    .poll(
      async () => {
        const text = await readFile(log, "utf-8");
        failures = text.includes(loaded) ? [] : listFailures(text, name);

        return failures.length > 0 || isReady.test(text);
      },
      {
        ...PATIENCE,
        message: `Claude Code should have loaded "${name}", and its hook for session.start should be over`,
      }
    )
    .toBe(true);

  if (failures.length > 0) {
    throw new Error(
      [`Claude Code can't load ${name}. Its log says:`, ...failures].join("\n")
    );
  }
};
