import { mkdir, rm } from "node:fs/promises";
import path from "node:path";

import type { Answer } from "./api.ts";
import type { Mod } from "./mod.ts";
import { createSession } from "./session.ts";
import type { Scenario, Session } from "./session.ts";

const RECORDER = path.join(import.meta.dirname, "../recorder");

type RunOptions<Reply extends Answer> = {
  readonly mod: Mod;
  /** The folder for all that the session leaves. It's emptied first. */
  readonly out: string;
  readonly scenario: Scenario<Reply>;
};

/**
 * Runs a session without a test, for `drive` and `play`. It has the command `/calls`, which
 * writes a file with what a mod gets to know about each call. In the end, it says where the
 * files of the session are, and what went wrong in it.
 */
export const runSession = async <Reply extends Answer>(
  { mod, out, scenario }: RunOptions<Reply>,
  act: (session: Session<Reply>) => Promise<void>
) => {
  await rm(out, { force: true, recursive: true });
  await mkdir(out, { recursive: true });
  const session = await createSession({ mod, scenario });
  const { args, home } = session;
  const env = { ...home.env, CALLS_FILE: path.join(out, "calls.json") };

  try {
    await act({
      ...session,
      args: [...args, "--plugin-dir", RECORDER],
      home: { ...home, env },
    });
  } finally {
    try {
      await session.close(out);
    } catch (error) {
      process.exitCode = 1;
      console.error(String(error));
    }

    console.log(`What the session left is in ${path.relative("", out)}.`);
  }
};
