import { once } from "node:events";
import { createServer } from "node:http";
import type { IncomingMessage, ServerResponse } from "node:http";
import type { AddressInfo } from "node:net";
import { json } from "node:stream/consumers";

import { z } from "zod";

const MESSAGES = "/v1/messages";
const EVENTS = { "content-type": "text/event-stream" };
const JSON_DATA = { "content-type": "application/json" };
const USAGE = { input_tokens: 10, output_tokens: 10 };
const LONG_TEXT = 200;

const blockSchema = z.looseObject({
  id: z.string().optional(),
  text: z.string().optional(),
  tool_use_id: z.string().optional(),
  type: z.string(),
});

type Block = Readonly<z.infer<typeof blockSchema>>;

const writeText = (text: string) => {
  const blocks: readonly Block[] = [{ text, type: "text" }];

  return blocks;
};

const requestSchema = z.looseObject({
  messages: z.array(
    z.looseObject({
      content: z.union([z.string().transform(writeText), z.array(blockSchema)]),
      role: z.string(),
    })
  ),
  model: z.string(),
  stream: z.literal(true),
  tools: z.array(z.looseObject({ name: z.string() })).default([]),
});

type Asked = Readonly<z.infer<typeof requestSchema>>;

/** What Claude Code asks of Claude. */
export type Request = {
  /**
   * The whole conversation so far: what everybody said, the calls, and their results. A
   * call and its result have the ID of the call. Their text is empty.
   */
  readonly blocks: readonly {
    readonly id?: string;
    readonly text: string;
    readonly type: string;
  }[];
  /** The folder of the project. */
  readonly project: string;
};

type Json =
  | boolean
  | number
  | string
  | readonly Json[]
  | { readonly [name: string]: Json | undefined }
  | null;

/** A call that the stand-in for Claude makes. */
export type Call = {
  /** The ID that Claude Code and the mod know it by. */
  readonly id: string;
  readonly input: { readonly [name: string]: Json | undefined };
  readonly tool: string;
};

/** What the stand-in for Claude says or does next. It can say something, and then do it. */
export type Answer = {
  readonly calls?: readonly Call[];
  readonly words?: string;
};

const ASIDE = { words: "Finished." } satisfies Answer;

const writeCall = ({ id, input, tool }: Call) => ({
  block: { id, input: {}, name: tool, type: "tool_use" },
  delta: { partial_json: JSON.stringify(input), type: "input_json_delta" },
});

const writeWords = (words: string) => ({
  block: { text: "", type: "text" },
  delta: { text: words, type: "text_delta" },
});

const writeEvents = (
  { calls = [], words }: Answer,
  { id, model }: { readonly id: string; readonly model: string }
) => {
  const blocks = [
    ...(words === undefined ? [] : [writeWords(words)]),
    ...calls.map(writeCall),
  ];

  const message = {
    id,
    model,
    content: [],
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

const readRequest = (body: Json) => {
  const { data, error } = requestSchema.safeParse(body);

  if (error !== undefined) {
    throw new Error(
      `Claude Code asks for an answer in a form that is new:\n${z.prettifyError(error)}`
    );
  }

  return data;
};

const readBlocks = ({ messages }: Asked) =>
  messages.flatMap(({ content }) =>
    content.map(({ id, text = "", tool_use_id: caller, type }) => {
      const call = caller ?? id;

      return { text, type, ...(call !== undefined && { id: call }) };
    })
  );

const describeAsked = ({ messages, tools, ...settings }: Asked) => {
  const last = messages.findLastIndex(({ role }) => role === "assistant");

  return {
    asked: messages.slice(last + 1),
    settings: { ...settings, tools: tools.map(({ name }) => name) },
  };
};

type Known = {
  readonly asked?: Asked["messages"] | Json;
  readonly settings?: ReturnType<typeof describeAsked>["settings"];
};

type Entry =
  | (Known & { readonly answer: Answer })
  | (Known & { readonly mistake: string })
  | { readonly refused: string };

const shorten = (_name: string, value: Json) =>
  // oxlint-disable-next-line anti-slop/no-runtime-typeof -- That is what tells a text from any other value.
  typeof value === "string" && value.length > LONG_TEXT
    ? `${value.slice(0, LONG_TEXT)}… (${value.length} characters)`
    : value;

const writeLine = (entry: Entry) => `${JSON.stringify(entry, shorten)}\n`;

const describeMistake = (message: string) =>
  JSON.stringify({
    error: { message, type: "invalid_request_error" },
    type: "error",
  });

type ApiOptions<Reply extends Answer> = {
  readonly answer: (request: Request) => Reply;
  readonly project: string;
};

/**
 * Starts a stand-in for the API, so that no session needs an account. What it answers is
 * up to `answer`, which gets the whole conversation each time. When that goes wrong, Claude
 * Code gets to show why, and `mistakes` has it.
 *
 * In between, Claude Code asks for a title of the session. Such a request quotes the
 * person, but has no tools. It belongs to no turn, so `answer` doesn't get to see it. It is
 * only in the log.
 *
 * The log has a line for each request. Every request repeats the whole conversation, so
 * `asked` has only what is new in it. `settings` is all the rest, with only the names of the
 * tools. A request that got no answer is there too, with the reason.
 */
export const startApi = async <Reply extends Answer>({
  answer,
  project,
}: ApiOptions<Reply>) => {
  const answers: Reply[] = [];
  const log: string[] = [];
  const mistakes: Error[] = [];

  const findAnswer = (asked: Asked) => {
    if (asked.tools.length === 0) {
      return ASIDE;
    }

    const reply = answer({ blocks: readBlocks(asked), project });
    answers.push(reply);

    return reply;
  };

  const respond = async (
    request: IncomingMessage,
    response: ServerResponse
  ) => {
    const { method = "", url = "" } = request;
    const { pathname } = new URL(url, "http://localhost");

    if (method !== "POST" || pathname !== MESSAGES) {
      log.push(writeLine({ refused: `${method} ${url}` }));
      response.writeHead(404).end();

      return;
    }

    let known: Known = {};

    try {
      const body = z.json().parse(await json(request));
      known = { asked: body };
      const asked = readRequest(body);
      known = describeAsked(asked);
      const reply = findAnswer(asked);
      log.push(writeLine({ answer: reply, ...known }));
      const message = { id: `msg_${log.length}`, model: asked.model };
      response.writeHead(200, EVENTS).end(writeEvents(reply, message));
    } catch (error) {
      const mistake = error instanceof Error ? error : new Error(String(error));
      mistakes.push(mistake);
      log.push(writeLine({ mistake: mistake.message, ...known }));
      response.writeHead(400, JSON_DATA).end(describeMistake(mistake.message));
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
    log,
    mistakes,
    close: () => {
      server.closeAllConnections();
      server.close();
    },
    url: `http://127.0.0.1:${port}`,
  };
};
