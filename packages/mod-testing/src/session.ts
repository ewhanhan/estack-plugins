import { randomBytes } from "node:crypto";
import { cp, lstat, mkdir, realpath, rm, writeFile } from "node:fs/promises";
import path from "node:path";

import { startApi } from "./api.ts";
import type { Answer, ModelRequest } from "./api.ts";
import type { Mode } from "./drawing.ts";
import { createHome } from "./home.ts";
import type { Home } from "./home.ts";
import { findFailures } from "./mod-log.ts";
import type { Mod } from "./mod.ts";
import type { ToolAnswer } from "./tool-answer.ts";

// oxlint-disable-next-line sonarjs/publicly-writable-directories -- Each session makes its own folder there, with a random name.
const TEMPORARY = await realpath("/tmp");

const ID_BYTES = 4;
const NAME = String.raw`[\w-]+-session`;
const ID = String.raw`[\da-f]{${2 * ID_BYTES}}`;
const FOLDER = new RegExp(`${TEMPORARY}/${NAME}/${ID}`, "gu");

const QUOTE_IN_QUOTES = String.raw`'\''`;

const FOLDER_AS_NAME = new RegExp(
  `${TEMPORARY.replaceAll("/", "-")}-${NAME}-${ID}`,
  "gu"
);

/** What a session starts with, and what Claude does in it. */
export type Scenario<Reply extends Answer = Answer> = {
  /** The tools of Claude Code that Claude may use without asking. */
  readonly allowedTools?: readonly string[];
  /**
   * Plays Claude. It gets the whole conversation each time, and says what comes next. It can
   * return a promise, for an answer that comes late or never. After a failure, Claude Code
   * may try again. Then `answer` is asked again too.
   */
  readonly answer: (request: ModelRequest) => Promise<Reply> | Reply;
  /** More variables for Claude Code, such as one that turns on a tool. */
  readonly env?: Readonly<Record<string, string>>;
  /** The files of the project, by their path in it. */
  readonly files?: Readonly<Record<string, Uint8Array | string>>;
  /**
   * Stand-ins for programs that the computer may not have, or that mustn't really run, such
   * as `gh` or `pbcopy`. Each has the name of its program, and is a file that Node runs.
   * Claude Code, the mods and the tools find it before the real one.
   */
  readonly programs?: Readonly<Record<string, string>>;
  /**
   * The connected servers, and what each of their tools answers. Claude may use all of
   * them without asking. It calls a tool `mcp__<server>__<tool>`. In there, each space and
   * each dot of a name is a `_`.
   */
  readonly servers?: Readonly<
    Record<string, Readonly<Record<string, ToolAnswer>>>
  >;
};

/** A session that is ready to start. */
export type Session<Reply extends Answer = Answer> = {
  /**
   * What `answer` of the scenario has given so far, in order. An answer that comes after
   * Claude Code stopped waiting isn't in it.
   */
  readonly answers: readonly Reply[];
  /** What the command `claude` needs for this session. */
  readonly args: readonly string[];
  /**
   * Ends the session, and moves its files to a folder. It fails when the scenario had no
   * answer for Claude Code, or when a part of the mod failed. It looks for the latter in the
   * logs, so they have to be in the same folder. Close the terminal and the apps first. It's
   * fine when a request still waits for its answer.
   */
  readonly close: (results: string) => Promise<void>;
  readonly home: Home;
  readonly mod: Mod;
  readonly mode: Mode;
  /** What Claude Code has asked so far, in order. Each of them went to `answer` of the scenario. */
  readonly requests: readonly ModelRequest[];
};

type SessionOptions<Reply extends Answer> = {
  readonly mod: Mod;
  readonly mode?: Mode;
  readonly scenario: Scenario<Reply>;
};

/** Takes the folder of a session out of a text, because it has another name each time. */
export const hideSession = (text: string) =>
  text.replaceAll(FOLDER, "/session").replaceAll(FOLDER_AS_NAME, "-session");

const writeFiles = async (
  folder: string,
  files: NonNullable<Scenario["files"]>
) => {
  await Promise.all(
    Object.entries(files).map(async ([name, content]) => {
      const file = path.join(folder, name);
      await mkdir(path.dirname(file), { recursive: true });
      await writeFile(file, content);
    })
  );
};

const connectServers = async (
  folder: string,
  servers: NonNullable<Scenario["servers"]>
) => {
  const described = Object.entries(servers).map(([name, answers]) => {
    const file = path.join(folder, `${name}.json`);

    return {
      file: [`${name}.json`, JSON.stringify(answers)],
      server: [
        name,
        {
          args: [path.join(import.meta.dirname, "serve.ts"), file],
          command: process.execPath,
        },
      ],
    } as const;
  });

  await writeFiles(
    folder,
    Object.fromEntries(described.map(({ file }) => file))
  );

  return Object.fromEntries(described.map(({ server }) => server));
};

const quote = (text: string) => `'${text.replaceAll("'", QUOTE_IN_QUOTES)}'`;

const installPrograms = async (
  folder: string,
  programs: NonNullable<Scenario["programs"]>
) => {
  await mkdir(folder);

  await Promise.all(
    Object.entries(programs).map(async ([name, file]) => {
      const run = `exec ${quote(process.execPath)} ${quote(file)} "$@"`;

      await writeFile(path.join(folder, name), `#!/bin/sh\n${run}\n`, {
        mode: 0o700,
      });
    })
  );
};

const allowServer = (name: string) =>
  `mcp__${name.replaceAll(/[^\w-]/gu, "_")}`;

const canBeCopied = async (file: string) => {
  const stats = await lstat(file);

  return !stats.isSocket();
};

/**
 * Prepares a session: a home folder, a project with files, and a stand-in for the API, for
 * each connected server and for each program of the scenario. The tools of Claude Code are
 * the real ones. The folder is outside of this repository, so that Claude Code doesn't take
 * that for its project. Its name is random, so that the tests can run in two copies of the
 * repository at once. Its path is as long on every Mac, so that a line with that path breaks
 * at the same place.
 *
 * `close` keeps all files of the session but sockets, which can't be copied. Claude Code
 * makes one, and sometimes leaves it behind.
 */
export const createSession = async <Reply extends Answer>({
  mod,
  mode = "dark",
  scenario: {
    allowedTools = [],
    answer,
    env = {},
    files = {},
    programs = {},
    servers = {},
  },
}: SessionOptions<Reply>) => {
  const id = randomBytes(ID_BYTES).toString("hex");
  const folder = path.join(TEMPORARY, `${mod.name}-session`, id);
  const api = await startApi({ answer, project: path.join(folder, "project") });

  const home = await createHome({
    folder,
    mode,
    allowedTools: [...allowedTools, ...Object.keys(servers).map(allowServer)],
    api: api.url,
  });

  await writeFiles(home.project, files);

  const mcpServers = await connectServers(
    path.join(folder, "servers"),
    servers
  );

  const standIns = path.join(folder, "programs");
  await installPrograms(standIns, programs);
  const variables = { ...home.env, ...env };

  const session: Session<Reply> = {
    mod,
    mode,
    answers: api.answers,
    args: ["--mcp-config", JSON.stringify({ mcpServers })],
    home: {
      ...home,
      env: {
        ...variables,
        PATH: [standIns, variables.PATH].join(path.delimiter),
      },
    },
    close: async (results) => {
      api.close();
      await cp(folder, path.join(results, "home"), {
        filter: canBeCopied,
        recursive: true,
      });
      await rm(folder, { force: true, recursive: true });

      await writeFile(path.join(results, "api.jsonl"), api.readLog());

      const [mistake] = api.mistakes;

      if (mistake !== undefined) {
        throw new Error(
          `The stand-in for Claude had no answer: ${mistake.message}`,
          { cause: mistake }
        );
      }

      const failures = await findFailures(results, mod.name);

      if (failures.length > 0) {
        throw new Error(
          [
            `A part of ${mod.name} failed. Claude Code went on without it, but its log says:`,
            ...failures,
          ].join("\n")
        );
      }
    },
    requests: api.requests,
  };

  return session;
};
