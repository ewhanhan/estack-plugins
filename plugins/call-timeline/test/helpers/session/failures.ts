import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const FAILURE =
  /call-timeline[\]:].*(?:callback threw|did not load|hook skipped)/u;

/**
 * Lists the parts of the mod that failed in a session, from the logs in a folder. Claude
 * Code goes on without such a part, and nothing but its log says so.
 */
export const findFailures = async (folder: string) => {
  const files = await readdir(folder);

  const logs = await Promise.all(
    files
      .filter((name) => name.endsWith("-debug.log"))
      .map(async (name) => await readFile(path.join(folder, name), "utf-8"))
  );

  return logs
    .flatMap((log) => log.split("\n"))
    .filter((line) => FAILURE.test(line));
};
