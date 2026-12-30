import { spawn } from "node:child_process";
import { once } from "node:events";
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";

import * as z from "zod/mini";

import type { Conversation } from "./conversations.ts";
import type { Setup, TurnEnd } from "./mod/hooks/register.ts";

const MAX_BLOCK = 6000;
const MOD = fileURLToPath(new URL("mod", import.meta.url));
const TIMEOUT_MS = 300_000;

const blockSchema = z.object({
  content: z.optional(z.unknown()),
  input: z.optional(z.unknown()),
  name: z.optional(z.string()),
  text: z.optional(z.string()),
});

const eventSchema = z.union([
  z.object({
    message: z.object({
      content: z.union([z.string(), z.array(blockSchema)]),
    }),
    type: z.enum(["assistant", "user"]),
  }),
  z.object({ type: z.string() }),
]);

const callFields = {
  model: z.nullable(z.string()),
  ms: z.number(),
  usage: z.object({
    cache_creation_input_tokens: z.number(),
    cache_read_input_tokens: z.number(),
    input_tokens: z.number(),
    output_tokens: z.number(),
  }),
};

const replySchema = z.discriminatedUnion("isAnswered", [
  z.object({
    ...callFields,
    isAnswered: z.literal(false),
    reason: z.string(),
  }),
  z.object({ ...callFields, isAnswered: z.literal(true), text: z.string() }),
]);

const turnEndSchema = z.discriminatedUnion("reason", [
  z.object({ reason: z.literal("answer"), replies: z.array(replySchema) }),
  z.object({
    reason: z.enum({
      aborted: "aborted",
      error: "error",
      refusal: "refusal",
    } satisfies { [Reason in Exclude<TurnEnd["reason"], "answer">]: Reason }),
  }),
]) satisfies z.ZodMiniType<TurnEnd>;

const converse = async (
  folder: string,
  messages: readonly string[],
  requests: Setup["requests"]
) => {
  const claude = spawn(
    "claude",
    [
      "--print",
      "--verbose",
      "--input-format=stream-json",
      "--output-format=stream-json",
      "--model=opus",
      "--setting-sources=project",
      "--strict-mcp-config",
      "--no-session-persistence",
      "--permission-mode=acceptEdits",
      "--allowedTools=Bash(node *),Bash(npm test*),Bash(ls *),Bash(cat *)",
      `--plugin-dir=${folder}/mod`,
    ],
    {
      cwd: `${folder}/project`,
      env: {
        ...process.env,
        NEXT_PROMPTS_EVAL: JSON.stringify({ folder, requests } satisfies Setup),
      },
      stdio: ["pipe", "pipe", "inherit"],
      timeout: TIMEOUT_MS,
    }
  );

  claude.stdin.on("error", () => {
    // WARNING: Without a listener, writing to a session that is gone ends the run.
  });

  const waiting = [...messages];
  const talks: string[] = [];
  let talk = "";

  const say = () => {
    const content = waiting.shift();

    if (content === undefined) {
      claude.stdin.end();
    } else {
      const message = { content, role: "user" };
      talk += `person: ${content}\n`;
      claude.stdin.write(`${JSON.stringify({ message, type: "user" })}\n`);
    }
  };

  const listen = async () => {
    for await (const line of createInterface({ input: claude.stdout })) {
      const event = eventSchema.parse(JSON.parse(line));

      if ("message" in event) {
        const who = event.type === "user" ? "tool result" : "Claude";
        talk += `${who}: ${JSON.stringify(event.message.content).slice(0, MAX_BLOCK)}\n`;
      }

      if (event.type === "result") {
        talks.push(talk);
        say();
      }
    }
  };

  try {
    say();
    await Promise.all([once(claude, "close"), listen()]);

    const ending = claude.killed
      ? `stopped after ${TIMEOUT_MS / 60_000} minutes`
      : `exit code ${claude.exitCode ?? claude.signalCode}`;

    return { ending, talks };
  } finally {
    claude.kill();
  }
};

/**
 * Plays a conversation as a real Claude Code session, in a temporary copy of
 * its files. Returns the talk up to the end of each turn, and what came back
 * there for each of the requests, in their order. `next` is what the person sent
 * after that turn, or null after the last one and before a goodbye, which nothing
 * should suggest. Throws when a message didn't get an answer.
 */
export const play = async (
  { files, isClosed = false, messages }: Conversation,
  requests: Setup["requests"]
) => {
  const folder = await mkdtemp(path.join(tmpdir(), "shop-"));

  const isClosing = (index: number) =>
    isClosed && index === messages.length - 1;

  try {
    await cp(MOD, `${folder}/mod`, { recursive: true });

    await Promise.all(
      Object.entries(files).map(async ([file, text]) => {
        const target = path.join(folder, "project", file);
        await mkdir(path.dirname(target), { recursive: true });
        await writeFile(target, text);
      })
    );

    const { ending, talks } = await converse(folder, messages, requests);

    const turns = await Promise.all(
      talks.map(async (talk, index) => {
        const file = `${folder}/turn-${index + 1}.json`;

        const end = turnEndSchema.parse(
          JSON.parse(await readFile(file, "utf-8"))
        );

        if (end.reason !== "answer") {
          throw new Error(
            `Message ${index + 1} of ${messages.length} got no answer (${end.reason}).`
          );
        }

        return {
          isClosing: isClosing(index),
          next: isClosing(index + 1) ? null : (messages[index + 1] ?? null),
          replies: end.replies,
          talk,
        };
      })
    );

    if (turns.length < messages.length) {
      throw new Error(
        `The session ended after it answered ${turns.length} of ${messages.length} messages (${ending}).`
      );
    }

    return turns;
  } finally {
    await rm(folder, { force: true, recursive: true });
  }
};

export type Turn = Awaited<ReturnType<typeof play>>[number];
