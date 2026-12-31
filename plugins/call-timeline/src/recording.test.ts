import { read } from "claude-code";
import type { Args, EngineInterface, On, ToolCallResult } from "claude-code";
import { describe, expect, it } from "vite-plus/test";

import { measure } from "./calls.ts";
import { recordCalls } from "./recording.ts";
import { calls } from "./state.ts";

type Raised = "tool.call" | "tool.run";

type Finish = () => Promise<ToolCallResult>;

type Hook = (
  $: EngineInterface,
  e: Args<Raised>,
  next: Finish & { readonly signal: AbortSignal }
) => Promise<ToolCallResult>;

type Raise = {
  readonly input?: Args<Raised>;
  readonly signal?: AbortSignal;
};

const SECOND = 1000;

const LIST: Args<Raised> = {
  command: "ls /missing",
  tool: "Bash",
  tool_use_id: "list",
};

const FAILED: ToolCallResult = {
  isError: true,
  result: "Error: Exit code 1",
  text: "Exit code 1\nls: /missing: No such file or directory",
};

type Options = {
  readonly root?: string;
  readonly task?: string;
};

const createSession = ({ root = "/shop", task = "" }: Options = {}) => {
  let now = 0;

  const agent: Pick<EngineInterface["agent"], "list"> = {
    list: async () =>
      await Promise.resolve([
        {
          cwd: root,
          description: task,
          hasRow: true,
          id: "a",
          kind: "local_agent",
          label: task,
          startTime: 0,
          status: "running",
          taskStatus: "running",
          tokenCount: 0,
          tokenSamples: [],
          type: "general-purpose",
        },
      ]),
  };

  const clock: Pick<EngineInterface["clock"], "now"> = {
    now: async () => await Promise.resolve(now),
  };

  const env: Pick<EngineInterface["env"], "get"> = {
    get: async () => {
      await Promise.resolve(undefined);
    },
  };

  const fs: Pick<EngineInterface["fs"], "list"> = {
    list: async () => await Promise.resolve([]),
  };

  const session: Pick<EngineInterface["session"], "id" | "root"> = {
    id: async () => await Promise.resolve("session-1"),
    root: async () => await Promise.resolve(root),
  };

  // SAFETY: The hooks under test call nothing else. Another call fails the test.
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- See above.
  const $ = { agent, clock, env, fs, session } as EngineInterface;

  const readCall = async () => {
    const recorded = await read($, calls);

    return recorded.at(-1);
  };

  return {
    loadMod: () => {
      const hooks = new Map<Raised, Hook>();

      const on = (event: Raised, hook: Hook) => {
        hooks.set(event, hook);
      };

      // SAFETY: The mod records calls with these two events, and names no matcher.
      // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- See above.
      recordCalls(on as On);

      return {
        raise: async (
          event: Raised,
          finish: Finish,
          { input = LIST, signal = new AbortController().signal }: Raise = {}
        ) =>
          await hooks.get(event)?.($, input, Object.assign(finish, { signal })),
      };
    },
    readPhase: async () => {
      const call = await readCall();

      return call?.phase;
    },
    readTime: async () => {
      const call = await readCall();

      return call === undefined ? null : measure(call, now);
    },
    wait: (seconds: number) => {
      now += seconds * SECOND;
    },
    readCall,
  };
};

describe(recordCalls, () => {
  it("tells a call that the person stopped from one that failed", async () => {
    const { loadMod, readPhase } = createSession();
    const { raise } = loadMod();

    const run = async () =>
      await raise("tool.run", async () => await Promise.resolve(FAILED));

    await raise("tool.call", async () => (await run()) ?? FAILED, {
      signal: AbortSignal.abort(),
    });

    await expect(readPhase()).resolves.toMatchObject({ kind: "stopped" });
  });

  it("writes a path from the folder of the project on, in Windows too", async () => {
    const { loadMod, readCall } = createSession({ root: String.raw`C:\shop` });

    await loadMod().raise(
      "tool.call",
      async () => await Promise.resolve(FAILED),
      {
        input: {
          file_path: String.raw`C:\shop\src\total.ts`,
          tool: "Read",
          tool_use_id: "read",
        },
      }
    );

    await expect(readCall()).resolves.toMatchObject({
      subject: { kind: "path", text: String.raw`src\total.ts` },
    });
  });

  it("marks where it cuts a long command, and a long task", async () => {
    const { loadMod, readCall } = createSession({ task: "t".repeat(101) });

    await loadMod().raise(
      "tool.call",
      async () => await Promise.resolve(FAILED),
      {
        input: { ...LIST, agentId: "a", command: "c".repeat(201) },
      }
    );

    await expect(readCall()).resolves.toMatchObject({
      agent: { task: `${"t".repeat(99)}…` },
      subject: { text: `${"c".repeat(199)}…` },
    });
  });

  it("lets a call run that it doesn't know", async () => {
    const { raise } = createSession().loadMod();
    const run = async () => await Promise.resolve(FAILED);

    await expect(raise("tool.run", run)).resolves.toBe(FAILED);
  });

  it("doesn't time the hooks that run after a call", async () => {
    const { loadMod, readTime, wait } = createSession();
    const { raise } = loadMod();

    await raise("tool.call", async () => {
      await raise("tool.run", async () => {
        wait(2);

        return await Promise.resolve(FAILED);
      });

      wait(5);

      await expect(readTime()).resolves.toBe(2 * SECOND);

      return FAILED;
    });

    await expect(readTime()).resolves.toBe(2 * SECOND);
  });

  it("follows a call that waits for permission while a setting changes", async () => {
    const { loadMod, readPhase, wait } = createSession();
    const before = loadMod();

    await before.raise("tool.call", async () => {
      wait(30);
      const after = loadMod();

      await after.raise("tool.run", async () => {
        await expect(readPhase()).resolves.toStrictEqual({
          kind: "running",
          ms: null,
          since: 30 * SECOND,
        });

        wait(2);

        return FAILED;
      });

      return FAILED;
    });

    await expect(readPhase()).resolves.toStrictEqual({
      kind: "failed",
      ms: 2 * SECOND,
      note: "exit 1",
      problem: "ls: /missing: No such file or directory",
    });
  });
});
