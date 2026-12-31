import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const TIME = /^\S+ /u;

const FAILURE =
  /hook (?:failed:|skipped)|callback threw|instance unmounted|(?:did not|failed to) load/u;

const REJECTED = "a promise a plugin did not await rejected";

/**
 * Lists what Claude Code's logs say about parts of a mod that failed: a hook that threw or
 * took too long, a callback of a timer, a `Client`, or the whole module. Claude Code goes on
 * without such a part, and doesn't show each of these on the screen. A hook that failed
 * doesn't count when its `.catch` has answered.
 *
 * When nothing waits for a promise and it rejects, the log doesn't always say whose it was.
 * It counts for this mod then. In the logs of 487 sessions, no other mod did that.
 */
export const findFailures = async (folder: string, name: string) => {
  const isNamed = new RegExp(String.raw`(?<![\w-])${name}[\]:@]`, "u");
  const files = await readdir(folder);

  const logs = await Promise.all(
    files
      .filter((file) => file.endsWith("-debug.log"))
      .map(async (file) => await readFile(path.join(folder, file), "utf-8"))
  );

  const lines = logs
    .flatMap((log) => log.split("\n"))
    .filter(
      (line) =>
        line.includes(REJECTED) || (isNamed.test(line) && FAILURE.test(line))
    )
    .map((line) => line.replace(TIME, ""));

  return [...new Set(lines)];
};
