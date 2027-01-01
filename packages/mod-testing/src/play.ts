import { spawn } from "node:child_process";
import { once } from "node:events";
import path from "node:path";

import type { Answer } from "./api.ts";
import { createLog } from "./mod-log.ts";
import type { Mod } from "./mod.ts";
import { runSession } from "./run-session.ts";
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

  await runSession({ mod, out, scenario }, async ({ args, home }) => {
    const log = await createLog(path.join(out, "claude"));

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
        log,
        ...args,
      ],
      {
        cwd: home.project,
        env: { ...home.env, COLORTERM, TERM, TERM_PROGRAM },
        stdio: "inherit",
      }
    );

    await once(claude, "exit");
  });
};
