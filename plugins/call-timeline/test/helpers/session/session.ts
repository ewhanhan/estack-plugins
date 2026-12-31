import { randomBytes } from "node:crypto";
import { cp, lstat, realpath, rm, writeFile } from "node:fs/promises";
import path from "node:path";

import { expect } from "@playwright/test";

import { createHome } from "../apps/home.ts";
import { answerWith, hasFinished } from "./answers.ts";
import { startApi } from "./api.ts";
import { createCalls, SERVER } from "./calls.ts";
import type { Calls } from "./calls.ts";
import { writeProject } from "./project.ts";

// oxlint-disable-next-line sonarjs/publicly-writable-directories -- Each session makes its own folder there, with a random name.
export const TEMPORARY = await realpath("/tmp");

/**
 * The folder with the sessions that run. The path of a session is as long on every Mac, so
 * that a line with that path breaks at the same place.
 */
export const FOLDER = path.join(TEMPORARY, "call-timeline-session");

/** The mod, as the last build left it. */
export const PLUGIN = path.join(import.meta.dirname, "../../../plugin");

const PROGRAMS = path.join(import.meta.dirname, "programs");

const ID_BYTES = 4;

const TOOLS = [
  "Agent",
  "Bash",
  "Edit",
  "NotebookEdit",
  "PowerShell",
  "Read",
  "ToolSearch",
  "Write",
  `mcp__${SERVER}`,
];

const SERVERS = {
  mcpServers: {
    [SERVER]: {
      args: [path.join(import.meta.dirname, "tools.ts")],
      command: process.execPath,
    },
  },
};

const canBeCopied = async (file: string) => {
  const stats = await lstat(file);

  return !stats.isSocket();
};

/**
 * Prepares a session: a home folder, a project with files, a stand-in for the API, one
 * for a connected server and one for PowerShell, whose tool is turned on. The tools of
 * Claude Code are the real ones. The folder is
 * outside of this repository, so that Claude Code doesn't take that for its project. Its
 * name is random, so that the tests can run in two copies of the repository at once.
 *
 * `plan` can change which calls Claude makes in which turn.
 *
 * `close` keeps all files of the session but sockets, which can't be copied. Claude Code
 * makes one, and sometimes leaves it behind.
 */
export const createSession = async (plan = (calls: Calls) => calls) => {
  const folder = path.join(FOLDER, randomBytes(ID_BYTES).toString("hex"));
  const calls = plan(createCalls(path.join(folder, "project")));
  const api = await startApi(answerWith(calls));

  const home = await createHome({
    folder,
    allowedTools: TOOLS,
    api: api.url,
    mode: "dark",
  });

  await writeProject(home.project);

  const env = {
    ...home.env,
    CLAUDE_CODE_USE_POWERSHELL_TOOL: "1",
    PATH: [PROGRAMS, home.env.PATH].join(path.delimiter),
  };

  return {
    calls,
    home: { ...home, env },
    args: ["--mcp-config", JSON.stringify(SERVERS)],
    close: async (results: string) => {
      api.close();
      await cp(folder, path.join(results, "home"), {
        filter: canBeCopied,
        recursive: true,
      });
      await rm(folder, { force: true, recursive: true });

      await writeFile(
        path.join(results, "api.jsonl"),
        api.answers.map((answer) => `${JSON.stringify(answer)}\n`).join("")
      );
    },
    hasFinished: (turn: number) => hasFinished(api.answers, calls, turn),
  };
};

/** A session that is ready to start. */
export type Session = Awaited<ReturnType<typeof createSession>>;

const PATIENCE = { intervals: [60], timeout: 10_000 };

/** Waits until something is true. */
export const waitUntil = async (
  isTrue: () => Promise<boolean>,
  message: string
) => {
  await expect.poll(isTrue, { ...PATIENCE, message }).toBe(true);
};

/** Reads something until it is there, and the same twice in a row. */
export const readWhenStill = async (read: () => Promise<string>) => {
  let last = "";

  await waitUntil(async () => {
    const before = last;
    last = await read();

    return last !== "" && last === before;
  }, "the pane no longer changes");

  return last;
};
