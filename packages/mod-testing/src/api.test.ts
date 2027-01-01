import { once } from "node:events";
import {
  setImmediate as settle,
  setTimeout as wait,
} from "node:timers/promises";

import { describe, expect, it, onTestFinished } from "vite-plus/test";
import { z } from "zod";

import { startApi } from "./api.ts";
import type { Answer, ModelRequest } from "./api.ts";

const ASKED = JSON.stringify({
  max_tokens: 100,
  messages: [
    { content: "Look.", role: "user" },
    {
      content: [{ id: "1", input: {}, name: "Bash", type: "tool_use" }],
      role: "assistant",
    },
    {
      content: [
        { content: "x".repeat(1000), tool_use_id: "1", type: "tool_result" },
      ],
      role: "user",
    },
  ],
  model: "claude",
  stream: true,
  tools: [{ description: "Runs a command.", input_schema: {}, name: "Bash" }],
});

const NEW = {
  asked: [
    {
      content: [
        {
          content: `${"x".repeat(200)}… (1000 characters)`,
          tool_use_id: "1",
          type: "tool_result",
        },
      ],
      role: "user",
    },
  ],
  settings: { max_tokens: 100, model: "claude", stream: true, tools: ["Bash"] },
};

const someSignal: unknown = expect.any(AbortSignal);

const start = async (
  answer: (request: ModelRequest) => Answer | Promise<Answer>
) => {
  const arrival = Promise.withResolvers<ModelRequest>();

  const api = await startApi({
    answer: async (request) => {
      arrival.resolve(request);

      return await answer(request);
    },
    project: "/shop",
  });

  onTestFinished(api.close);

  const send = async (
    path: string,
    body: string,
    signal: AbortSignal | null = null
  ) => await fetch(`${api.url}${path}`, { body, signal, method: "POST" });

  return {
    ...api,
    send,
    arrived: arrival.promise,
    ask: async (path: string, body: string) => {
      const { status } = await send(path, body);

      return status;
    },
    readLog: () =>
      api.readLog().map((line) => z.json().parse(JSON.parse(line))),
  };
};

describe(startApi, () => {
  it("says which call a result belongs to, and what else was asked", async () => {
    const seen: ModelRequest[] = [];

    const { ask, requests } = await start((request) => {
      seen.push(request);

      return { words: "Done." };
    });

    await ask("/v1/messages", ASKED);

    expect(seen).toStrictEqual([
      {
        blocks: [
          { text: "Look.", type: "text" },
          { id: "1", text: "", type: "tool_use" },
          { id: "1", text: "", type: "tool_result" },
        ],
        project: "/shop",
        settings: NEW.settings,
        signal: someSignal,
      },
    ]);
    expect(requests).toStrictEqual(seen);
    expect(requests[0]?.signal.aborted).toBeFalsy();
  });

  it("answers only the request for a title by itself", async () => {
    const { answers, ask, readLog, requests } = await start(() => ({
      words: "Blue.",
    }));

    const question = { messages: [], model: "claude", stream: true };
    const system = [{ text: "You are naming a coding session.", type: "text" }];
    await ask("/v1/messages", JSON.stringify({ ...question, system }));

    expect(requests).toStrictEqual([]);

    await ask("/v1/messages", JSON.stringify(question));

    expect(requests).toHaveLength(1);
    expect(answers).toStrictEqual([{ words: "Blue." }]);
    expect(readLog()).toHaveLength(2);
  });

  it("waits for an answer that comes later", async () => {
    const { answers, send } = await start(
      async () => await wait(20, { words: "Done." })
    );

    const response = await send("/v1/messages", ASKED);

    await expect(response.text()).resolves.toContain('"text":"Done."');
    expect(answers).toStrictEqual([{ words: "Done." }]);
  });

  it.each([
    {
      answer: async ({ signal }: ModelRequest) => {
        await once(signal, "abort");

        return { words: "Too late." };
      },
      late: "an answer",
    },
    {
      answer: async ({ signal }: ModelRequest) =>
        await wait(60_000, { words: "Too late." }, { signal }),
      late: "an error",
    },
  ])("forgets $late after Claude Code stopped waiting", async ({ answer }) => {
    const { answers, arrived, mistakes, readLog, send } = await start(answer);
    const patience = new AbortController();
    const response = send("/v1/messages", ASKED, patience.signal);
    const { signal } = await arrived;
    const stopped = once(signal, "abort");
    patience.abort();

    await expect(response).rejects.toThrow("aborted");

    await stopped;
    await settle();

    expect({ answers, mistakes }).toStrictEqual({ answers: [], mistakes: [] });
    expect(readLog()).toStrictEqual([{ answer: null, ...NEW }]);
  });

  it.each([
    { failure: 400, type: "invalid_request_error" },
    { failure: 401, type: "authentication_error" },
    { failure: 429, type: "rate_limit_error" },
    { failure: 500, type: "api_error" },
    { failure: 529, type: "overloaded_error" },
  ] as const)("fails with $failure as $type", async ({ failure, type }) => {
    const { readLog, send } = await start(() => ({ failure }));
    const response = await send("/v1/messages", ASKED);

    expect(response.status).toBe(failure);
    await expect(response.json()).resolves.toStrictEqual({
      error: { message: "The scenario asked for this failure.", type },
      type: "error",
    });
    expect(readLog()).toStrictEqual([{ answer: { failure }, ...NEW }]);
  });

  it("logs what is new in a request, and what it got", async () => {
    const { ask, readLog } = await start(() => ({ words: "Done." }));

    await expect(ask("/v1/messages?beta=true", ASKED)).resolves.toBe(200);
    expect(readLog()).toStrictEqual([{ answer: { words: "Done." }, ...NEW }]);
  });

  it("logs requests in the order in which they came", async () => {
    const first = Promise.withResolvers<Answer>();
    let count = 0;

    const { arrived, ask, readLog } = await start(async () => {
      count += 1;

      return count === 1 ? await first.promise : { words: "Second." };
    });

    const slow = ask("/v1/messages", ASKED);
    await arrived;
    await ask("/v1/messages", ASKED);
    first.resolve({ words: "First." });
    await slow;

    expect(readLog()).toStrictEqual([
      { answer: { words: "First." }, ...NEW },
      { answer: { words: "Second." }, ...NEW },
    ]);
  });

  it("logs a request that still waits when the session ends", async () => {
    const never = Promise.withResolvers<Answer>();

    const { arrived, close, readLog, send } = await start(
      async () => await never.promise
    );

    const response = send("/v1/messages", ASKED);
    await arrived;
    close();

    expect(readLog()).toStrictEqual([{ answer: null, ...NEW }]);
    await expect(response).rejects.toThrow("fetch failed");
  });

  it("logs why a request got no answer", async () => {
    const { ask, readLog } = await start(() => {
      throw new Error("Nobody planned this.");
    });

    await expect(ask("/v1/messages", ASKED)).resolves.toBe(400);
    expect(readLog()).toStrictEqual([
      { mistake: "Nobody planned this.", ...NEW },
    ]);
  });

  it("logs a request that it doesn't know", async () => {
    const { ask, readLog } = await start(() => ({ words: "Done." }));

    await expect(ask("/v1/complete", "{}")).resolves.toBe(404);
    await expect(ask("/v1/messages", '{"prompt":"Look."}')).resolves.toBe(400);

    const [elsewhere, unknown] = readLog();

    expect(elsewhere).toStrictEqual({ refused: "POST /v1/complete" });
    expect(unknown).toHaveProperty("asked", { prompt: "Look." });
    expect(unknown).toHaveProperty(
      "mistake",
      expect.stringContaining("in a form that is new")
    );
  });
});
