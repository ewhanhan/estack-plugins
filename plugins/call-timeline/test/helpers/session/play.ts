import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdir, rm } from "node:fs/promises";
import path from "node:path";

import { NEXT_TURN } from "./calls.ts";
import { createSession, PLUGIN } from "./session.ts";

const OUT = path.join(import.meta.dirname, "../../out/play");
const RECORDER = path.join(import.meta.dirname, "recorder");

const { COLORTERM = "", TERM = "", TERM_PROGRAM = "" } = process.env;

await rm(OUT, { force: true, recursive: true });

await mkdir(OUT, { recursive: true });

const session = await createSession();

const claude = spawn(
  // oxlint-disable-next-line sonarjs/no-os-command-from-path -- It is the person's own Claude Code.
  "claude",
  [
    NEXT_TURN,
    "--plugin-dir",
    PLUGIN,
    "--plugin-dir",
    RECORDER,
    "--permission-mode",
    "default",
    "--debug-file",
    path.join(OUT, "claude-debug.log"),
    ...session.args,
  ],
  {
    cwd: session.home.project,
    env: {
      ...session.home.env,
      CALLS_FILE: path.join(OUT, "calls.json"),
      COLORTERM,
      TERM,
      TERM_PROGRAM,
    },
    stdio: "inherit",
  }
);

try {
  await once(claude, "exit");
} finally {
  await session.close(OUT);
}

console.log(`What the session left is in ${path.relative("", OUT)}.`);
