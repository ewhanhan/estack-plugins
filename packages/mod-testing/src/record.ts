import path from "node:path";

import type { Answer } from "./api.ts";
import type { Session } from "./session.ts";

const RECORDER = path.join(import.meta.dirname, "../recorder");

/**
 * Adds the command `/calls` to a session. It writes a file with what a mod gets to know
 * about each call.
 */
export const addRecorder = <Reply extends Answer>(
  { args, home, ...session }: Session<Reply>,
  file: string
) => {
  const recorded: Session<Reply> = {
    ...session,
    args: [...args, "--plugin-dir", RECORDER],
    home: { ...home, env: { ...home.env, CALLS_FILE: file } },
  };

  return recorded;
};
