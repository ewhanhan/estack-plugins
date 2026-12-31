import { createInterface } from "node:readline";

import { z } from "zod";

import { PICTURE } from "../../../plugin/test/pictures.ts";

const image = { data: PICTURE, mimeType: "image/png", type: "image" };

const answerWith = (text: string) => ({ content: [{ text, type: "text" }] });

const ANSWERS = new Map<string, object>(
  Object.entries({
    app_screenshot: { content: [image] },
    batch: answerWith(
      '{"ok":true,"ids":["9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f"],"count":1284,"next":null}'
    ),
    nothing: { content: [] },
    refuse: {
      ...answerWith(
        "403 Forbidden: https://api.example.com/v2/workspaces/9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f/calendars/bartholomew.fitzgerald%40northwind-industries-holdings.example.com/events"
      ),
      isError: true,
    },
    search_docs: {
      content: [
        ...answerWith(
          "## 割引コードとギフトカード\n\nPrüfe die Benachrichtigungseinstellungen."
        ).content,
        image,
      ],
    },
  })
);

const requestSchema = z.discriminatedUnion("method", [
  z.object({
    id: z.number(),
    method: z.literal("initialize"),
    params: z.object({ protocolVersion: z.string() }),
  }),
  z.object({ id: z.number(), method: z.literal("tools/list") }),
  z.object({
    id: z.number(),
    method: z.literal("tools/call"),
    params: z.object({ name: z.string() }),
  }),
]);

const answer = (request: z.infer<typeof requestSchema>) => {
  if (request.method === "tools/call") {
    return ANSWERS.get(request.params.name);
  }

  return request.method === "initialize"
    ? {
        capabilities: { tools: {} },
        protocolVersion: request.params.protocolVersion,
        serverInfo: { name: "session", version: "1" },
      }
    : {
        tools: [...ANSWERS.keys()].map((name) => ({
          name,
          description: name,
          inputSchema: { type: "object" },
        })),
      };
};

createInterface({ input: process.stdin }).on("line", (line) => {
  const { data } = requestSchema.safeParse(JSON.parse(line));

  if (data !== undefined) {
    const { id } = data;
    const reply = { id, jsonrpc: "2.0", result: answer(data) };
    process.stdout.write(`${JSON.stringify(reply)}\n`);
  }
});
