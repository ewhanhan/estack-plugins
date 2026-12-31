import { setTimeout as wait } from "node:timers/promises";

import { describe, expect, it, onTestFinished } from "vite-plus/test";
import { z } from "zod";

import { startApi } from "./api.ts";
import type { Answer, Request } from "./api.ts";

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

const start = async (
  answer: (request: Request) => Answer | Promise<Answer>
) => {
  const api = await startApi({ answer, project: "/shop" });
  onTestFinished(api.close);

  const send = async (path: string, body: string) =>
    await fetch(`${api.url}${path}`, { body, method: "POST" });

  return {
    send,
    answers: api.answers,
    ask: async (path: string, body: string) => {
      const { status } = await send(path, body);

      return status;
    },
    readLog: () => api.log.map((line) => z.json().parse(JSON.parse(line))),
  };
};

describe(startApi, () => {
  it("says which call a result belongs to", async () => {
    const seen: Request[] = [];

    const { ask } = await start((request) => {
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
      },
    ]);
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
