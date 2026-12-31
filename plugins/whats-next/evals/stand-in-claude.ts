import { close } from "node:fs";
import { writeFile } from "node:fs/promises";
import { createInterface } from "node:readline";
import { pathToFileURL } from "node:url";
import { parseArgs, promisify } from "node:util";

import * as z from "zod/mini";

const engine = {
  env: {
    get: async (name: string) => await Promise.resolve(process.env[name]),
  },
  fs: { write: writeFile },
  model: {
    complete: async ({ prompt }: { readonly prompt: string }) =>
      await Promise.resolve({
        isAnswered: true,
        model: "stand-in",
        text: `Reply to: ${prompt}`,
        usage: {
          cache_creation_input_tokens: 1,
          cache_read_input_tokens: 2,
          input_tokens: 3,
          output_tokens: 4,
        },
      }),
  },
};

type Hook = (
  $: typeof engine,
  e: { readonly reason: string },
  next: () => Promise<void>
) => Promise<void>;

const functionSchema = z.function();

const modSchema = z.object({
  register: z.custom<(on: (event: string, hook: Hook) => void) => void>(
    (value) => functionSchema.safeParse(value).success,
    "The mod has to export this function"
  ),
});

const lineSchema = z.object({ message: z.object({ content: z.string() }) });

const { values: options } = parseArgs({
  options: { "plugin-dir": { type: "string" } },
  strict: false,
});

const { href } = pathToFileURL(`${options["plugin-dir"]}/hooks/register.ts`);
const { register } = modSchema.parse(await import(href));
const hooks: Hook[] = [];

register((_event, hook) => {
  hooks.push(hook);
});

for await (const line of createInterface({ input: process.stdin })) {
  const { message } = lineSchema.parse(JSON.parse(line));
  const [reason = "", isLast] = message.content.split(", then ");
  const answer = { content: [{ text: "Done." }] };

  console.log(JSON.stringify({ message: answer, type: "assistant" }));

  await Promise.all(
    hooks.map(async (hook) => {
      await hook(engine, { reason }, async () => {
        await Promise.resolve();
      });
    })
  );

  if (isLast !== undefined) {
    await promisify(close)(process.stdin.fd);
  }

  console.log(JSON.stringify({ type: "result" }));

  if (isLast !== undefined) {
    process.exit(1);
  }
}
