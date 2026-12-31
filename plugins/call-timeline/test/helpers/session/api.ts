import { once } from "node:events";
import { createServer } from "node:http";
import type { IncomingMessage, ServerResponse } from "node:http";
import type { AddressInfo } from "node:net";
import { json } from "node:stream/consumers";

import { z } from "zod";

import type { Call } from "./calls.ts";

const USAGE = { input_tokens: 10, output_tokens: 10 };

const requestSchema = z.object({
  messages: z.array(
    z.object({
      content: z.union([
        z.string().transform((words) => [{ text: words, type: "text" }]),
        z.array(z.object({ text: z.string().default(""), type: z.string() })),
      ]),
    })
  ),
  model: z.string(),
  stream: z.literal(true),
  tools: z.array(z.unknown()).default([]),
});

/** What Claude Code asks of Claude. */
export type Request = z.infer<typeof requestSchema>;

/** What the stand-in for Claude says or does next. It can say something, and then do it. */
export type Answer = {
  readonly calls?: readonly Call[];
  readonly words?: string;
};

const writeCall = ({ id, input, tool }: Call) => ({
  block: { id, input: {}, name: tool, type: "tool_use" },
  delta: { partial_json: JSON.stringify(input), type: "input_json_delta" },
});

const writeWords = (words: string) => ({
  block: { text: "", type: "text" },
  delta: { text: words, type: "text_delta" },
});

const writeEvents = ({ calls = [], words }: Answer, model: string) => {
  const blocks = [
    ...(words === undefined ? [] : [writeWords(words)]),
    ...calls.map(writeCall),
  ];

  const message = {
    model,
    content: [],
    id: "msg_1",
    role: "assistant",
    stop_reason: null,
    stop_sequence: null,
    type: "message",
    usage: USAGE,
  };

  return [
    { message, type: "message_start" },
    ...blocks.flatMap(({ block, delta }, index) => [
      { index, content_block: block, type: "content_block_start" },
      { delta, index, type: "content_block_delta" },
      { index, type: "content_block_stop" },
    ]),
    {
      delta: {
        stop_reason: calls.length > 0 ? "tool_use" : "end_turn",
        stop_sequence: null,
      },
      type: "message_delta",
      usage: USAGE,
    },
    { type: "message_stop" },
  ]
    .map((event) => `event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`)
    .join("");
};

/**
 * Starts a stand-in for the API, so that no session needs an account. What it answers is
 * up to `findAnswer`, which gets the whole conversation each time.
 */
export const startApi = async <Found extends Answer>(
  findAnswer: (request: Request) => Found
) => {
  const answers: Found[] = [];

  const respond = async (
    request: IncomingMessage,
    response: ServerResponse
  ) => {
    const { data } = requestSchema.safeParse(
      request.method === "POST" ? await json(request) : null
    );

    if (data === undefined) {
      response.writeHead(404).end();
    } else {
      const answer = findAnswer(data);
      answers.push(answer);
      response.writeHead(200, { "content-type": "text/event-stream" });
      response.end(writeEvents(answer, data.model));
    }
  };

  const server = createServer((request, response) => {
    void respond(request, response);
  });

  server.listen(0, "127.0.0.1");
  await once(server, "listening");

  // SAFETY: A server that listens at a port has an address with one.
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- See above.
  const { port } = server.address() as AddressInfo;

  return {
    answers,
    close: () => {
      server.closeAllConnections();
      server.close();
    },
    url: `http://127.0.0.1:${port}`,
  };
};
