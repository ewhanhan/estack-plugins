import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdir, rm } from "node:fs/promises";
import path from "node:path";

import type { Answer } from "./api.ts";
import type { Mod } from "./mod.ts";
import { addRecorder } from "./record.ts";
import { createSession } from "./session.ts";
import type { Scenario } from "./session.ts";

type PlayOptions<Reply extends Answer> = {
  readonly mod: Mod;
  /** What the person says first. */
  readonly prompt: string;
  readonly scenario: Scenario<Reply>;
};

/** Starts a session in the terminal of the person, who can then try out the mod by hand. */
export const play = async <Reply extends Answer>({
  mod,
  prompt,
  scenario,
}: PlayOptions<Reply>) => {
  const { COLORTERM = "", TERM = "", TERM_PROGRAM = "" } = process.env;
  const out = path.join(mod.root, "test/out/play");
  await rm(out, { force: true, recursive: true });
  await mkdir(out, { recursive: true });

  const session = addRecorder(
    await createSession({ mod, scenario }),
    path.join(out, "calls.json")
  );

  const claude = spawn(
    // oxlint-disable-next-line sonarjs/no-os-command-from-path -- It is the person's own Claude Code.
    "claude",
    [
      prompt,
      "--plugin-dir",
      path.join(mod.root, "plugin"),
      "--permission-mode",
      "default",
      "--debug-file",
      path.join(out, "claude-debug.log"),
      ...session.args,
    ],
    {
      cwd: session.home.project,
      env: { ...session.home.env, COLORTERM, TERM, TERM_PROGRAM },
      stdio: "inherit",
    }
  );

  try {
    await once(claude, "exit");
  } finally {
    await session.close(out);
  }

  console.log(`What the session left is in ${path.relative("", out)}.`);
};
