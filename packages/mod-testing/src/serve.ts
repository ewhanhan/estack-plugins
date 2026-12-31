import { readFile } from "node:fs/promises";
import { createInterface } from "node:readline";

import { z } from "zod";

import { toolAnswerSchema } from "./tool-answer.ts";

const [file = ""] = process.argv.slice(2);

const answers = z
  .record(z.string(), toolAnswerSchema)
  .parse(JSON.parse(await readFile(file, "utf-8")));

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
    return answers[request.params.name];
  }

  return request.method === "initialize"
    ? {
        capabilities: { tools: {} },
        protocolVersion: request.params.protocolVersion,
        serverInfo: { name: "session", version: "1" },
      }
    : {
        tools: Object.keys(answers).map((name) => ({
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
