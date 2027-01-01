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
const TITLE = "You are naming a coding session";
const WANTED = "The scenario asked for this failure.";

const FAILURES = {
  400: "invalid_request_error",
  401: "authentication_error",
  429: "rate_limit_error",
  500: "api_error",
  529: "overloaded_error",
} as const;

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

const requestSchema = z
  .object({
    messages: z.array(
      z.looseObject({
        content: z.union([
          z.string().transform(writeText),
          z.array(blockSchema),
        ]),
        role: z.string(),
      })
    ),
    model: z.string(),
    stream: z.literal(true),
    tools: z.array(z.looseObject({ name: z.string() })).default([]),
  })
  .catchall(z.json());

type Asked = Readonly<z.infer<typeof requestSchema>>;

/** What Claude Code asks of Claude. */
export type ModelRequest = {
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
  /** The rest of what it asks for: the model, the names of the tools, and all other settings. */
  readonly settings: {
    readonly model: string;
    readonly tools: readonly string[];
    readonly [name: string]: Json;
  };
  /** Aborts when Claude Code stops waiting before the answer is there. */
  readonly signal: AbortSignal;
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

/** The status of a failure of the API. The type of the error follows from it. */
export type Failure = keyof typeof FAILURES;

/**
 * What the stand-in for Claude says or does next. It can say something, and then do it. Or
 * the API fails, and Claude does neither.
 */
export type Answer =
  | {
      readonly calls?: readonly Call[];
      readonly failure?: never;
      readonly words?: string;
    }
  | {
      readonly calls?: never;
      readonly failure: Failure;
      readonly words?: never;
    };

const ASIDE: Answer = { words: "Finished." };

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

type Entry = {
  known: {
    readonly asked?: Asked["messages"] | Json;
    readonly settings?: ModelRequest["settings"];
  };
  outcome:
    | { readonly answer: Answer | null }
    | { readonly mistake: string }
    | { readonly refused: string };
};

const shorten = (_name: string, value: Json) =>
  // oxlint-disable-next-line anti-slop/no-runtime-typeof -- That is what tells a text from any other value.
  typeof value === "string" && value.length > LONG_TEXT
    ? `${value.slice(0, LONG_TEXT)}… (${value.length} characters)`
    : value;

const writeLine = ({ known, outcome }: Entry) =>
  `${JSON.stringify({ ...outcome, ...known }, shorten)}\n`;

const watchConnection = (response: ServerResponse) => {
  const connection = new AbortController();

  response.on("close", () => {
    if (!response.writableEnded) {
      connection.abort();
    }
  });

  return connection.signal;
};

const sendFailure = (
  response: ServerResponse,
  failure: Failure,
  message: string
) => {
  const error = { message, type: FAILURES[failure] };

  response
    .writeHead(failure, JSON_DATA)
    .end(JSON.stringify({ error, type: "error" }));
};

type ApiOptions<Reply extends Answer> = {
  readonly answer: (request: ModelRequest) => Promise<Reply> | Reply;
  readonly project: string;
};

/**
 * Wraps `answer` of a scenario, so that every request and every answer is kept. An answer
 * that comes after Claude Code stopped waiting isn't kept. Nobody can get it any more, so
 * the wrapped `answer` throws instead.
 */
export const keepRecord = <Reply extends Answer>(
  answer: ApiOptions<Reply>["answer"]
) => {
  const answers: Reply[] = [];
  const requests: ModelRequest[] = [];

  return {
    answers,
    requests,
    answer: async (request: ModelRequest) => {
      requests.push(request);
      const reply = await answer(request);
      request.signal.throwIfAborted();
      answers.push(reply);

      return reply;
    },
  };
};

/**
 * Starts a stand-in for the API, so that no session needs an account. What it answers is
 * up to `answer`, which gets the whole conversation each time. When that goes wrong, Claude
 * Code gets to show why, and `mistakes` has it. An error after Claude Code stopped waiting
 * is no mistake.
 *
 * In between, Claude Code asks for a title of the session. Such a request quotes the
 * person, but belongs to no turn. So `answer` doesn't get to see it, and it's only in the
 * log.
 *
 * The log has a line for each request, in the order in which they came. Every request
 * repeats the whole conversation, so `asked` has only what is new in it. `settings` is all
 * the rest, with only the names of the tools. A request that got no answer is there too,
 * with the reason. When Claude Code stopped waiting, or still waits, the answer is null.
 */
export const startApi = async <Reply extends Answer>({
  answer,
  project,
}: ApiOptions<Reply>) => {
  const { answer: ask, answers, requests } = keepRecord(answer);
  const entries: Entry[] = [];
  const mistakes: Error[] = [];

  const respond = async (
    request: IncomingMessage,
    response: ServerResponse
  ) => {
    const { method = "", url = "" } = request;
    const { pathname } = new URL(url, "http://localhost");

    if (method !== "POST" || pathname !== MESSAGES) {
      entries.push({ known: {}, outcome: { refused: `${method} ${url}` } });
      response.writeHead(404).end();

      return;
    }

    const signal = watchConnection(response);
    const entry: Entry = { known: {}, outcome: { answer: null } };
    const number = entries.push(entry);

    try {
      const body = z.json().parse(await json(request));
      entry.known = { asked: body };
      const asked = readRequest(body);
      const known = describeAsked(asked);
      const { settings } = known;
      entry.known = known;

      const reply = JSON.stringify(settings).includes(TITLE)
        ? ASIDE
        : await ask({ project, settings, signal, blocks: readBlocks(asked) });

      entry.outcome = { answer: reply };

      if (reply.failure === undefined) {
        const message = { id: `msg_${number}`, model: asked.model };
        response.writeHead(200, EVENTS).end(writeEvents(reply, message));
      } else {
        sendFailure(response, reply.failure, WANTED);
      }
    } catch (error) {
      if (signal.aborted) {
        return;
      }

      const mistake = error instanceof Error ? error : new Error(String(error));
      mistakes.push(mistake);
      entry.outcome = { mistake: mistake.message };
      sendFailure(response, 400, mistake.message);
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
    mistakes,
    requests,
    close: () => {
      server.closeAllConnections();
      server.close();
    },
    readLog: () => entries.map(writeLine),
    url: `http://127.0.0.1:${port}`,
  };
};
