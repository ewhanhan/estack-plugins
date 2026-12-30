import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { afterAll, beforeAll, describe, expect, it, vi } from "vite-plus/test";

import { play } from "./play.ts";

const STAND_IN = fileURLToPath(new URL("stand-in-claude.ts", import.meta.url));

const playMessages = async (...messages: readonly string[]) => {
  const conversation = {
    files: { "README.md": "# shop\n" },
    isClosed: true,
    messages,
  };

  const [outcome] = await Promise.allSettled([
    play(conversation, [
      { from: {}, prompt: "first" },
      { from: {}, prompt: "second" },
    ]),
  ]);

  return outcome;
};

const playAll = async () => {
  const folder = await mkdtemp(path.join(tmpdir(), "next-prompts-test-"));
  vi.stubEnv("PATH", folder);

  try {
    const missing = await playMessages("answer", "answer");

    await writeFile(
      path.join(folder, "claude"),
      `#!/bin/sh\nexec '${process.execPath}' '${STAND_IN}' "$@"\n`,
      { mode: 0o755 }
    );

    const [complete, short, failed] = await Promise.all([
      playMessages("answer", "answer", "answer"),
      playMessages("answer, then quit", "answer"),
      playMessages("error", "answer"),
    ]);

    return { complete, failed, missing, short };
  } finally {
    await rm(folder, { force: true, recursive: true });
  }
};

const someNumber: unknown = expect.any(Number);

const replyTo = (prompt: string) => ({
  isAnswered: true,
  model: "stand-in",
  ms: someNumber,
  text: `Reply to: ${prompt}`,
  usage: {
    cache_creation_input_tokens: 1,
    cache_read_input_tokens: 2,
    input_tokens: 3,
    output_tokens: 4,
  },
});

describe(play, () => {
  let sessions: Partial<Awaited<ReturnType<typeof playAll>>> = {};

  beforeAll(async () => {
    sessions = await playAll();
  });

  afterAll(() => {
    vi.unstubAllEnvs();
  });

  it("returns every turn of a complete session, with what was sent next unless that was a goodbye", () => {
    const replies = [replyTo("first"), replyTo("second")];
    const exchange = 'person: answer\nClaude: [{"text":"Done."}]\n';

    expect(sessions.complete).toStrictEqual({
      status: "fulfilled",
      value: [
        { replies, isClosing: false, next: "answer", talk: exchange },
        { replies, isClosing: false, next: null, talk: exchange.repeat(2) },
        { replies, isClosing: true, next: null, talk: exchange.repeat(3) },
      ],
    });
  });

  it("rejects when the session ends before every message is answered", () => {
    expect(sessions.short).toHaveProperty(
      "reason.message",
      "The session ended after it answered 1 of 2 messages (exit code 1)."
    );
  });

  it("rejects when a turn ends in an error, even if the session goes on", () => {
    expect(sessions.failed).toHaveProperty(
      "reason.message",
      "Message 1 of 2 got no answer (error)."
    );
  });

  it("rejects when claude can't be started", () => {
    expect(sessions.missing).toHaveProperty(
      "reason.message",
      "spawn claude ENOENT"
    );
  });
});
