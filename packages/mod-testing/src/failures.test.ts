import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { describe, expect, it, onTestFinished } from "vite-plus/test";

import { findFailures } from "./failures.ts";

const findIn = async (logs: Readonly<Record<string, readonly string[]>>) => {
  const folder = await mkdtemp(path.join(tmpdir(), "failures-"));

  onTestFinished(async () => {
    await rm(folder, { recursive: true });
  });

  await Promise.all(
    Object.entries(logs).map(async ([name, lines]) => {
      const log = lines.map((line) => `2026-12-31T19:54:14.640Z ${line}\n`);
      await writeFile(path.join(folder, name), log.join(""));
    })
  );

  return await findFailures(folder, "whats-next");
};

describe(findFailures, () => {
  it.each([
    {
      line: "[DEBUG] [whats-next] $.ui.log: session.start hook skipped: threw Error: no",
      part: "a hook, in a terminal",
    },
    {
      line: "[ERROR] whats-next: session.start hook skipped: threw Error: no",
      part: "a hook, in an app",
    },
    {
      line: "[ERROR] hook failed: whats-next: errorKind=HooksError errorChars=51 (ui.render; skipped; what is below it ran in its place)",
      part: "a hook that took too long",
    },
    {
      line: "[WARN] whats-next: $.clock.after: the callback threw: no",
      part: "a timer",
    },
    {
      line: "[WARN] whats-next: Client hooks/spinner.js: no; the instance unmounted",
      part: "a Client",
    },
    {
      line: "[ERROR] hooks module whats-next@inline failed to load: Error: no",
      part: "the module",
    },
    {
      line: "[DEBUG] hooks worker: a promise a plugin did not await rejected: no",
      part: "a promise that nothing waits for",
    },
  ])("finds $part", async ({ line }) => {
    await expect(
      findIn({ "claude-debug.log": ["[DEBUG] All is well", line] })
    ).resolves.toStrictEqual([line]);
  });

  it("leaves out what isn't a failure of the mod", async () => {
    await expect(
      findIn({
        "claude-debug.log": [
          "[DEBUG] $.command.register (whats-next): /next listed",
          "[ERROR] install check: claude command at /private/tmp/whats-next-session/1a2b3c4d/.local/bin/claude missing or broken",
          "[WARN] whats-next: ui.render (AbovePrompt): Link 1 is drawn as plain text, no link made of it: its href is not https:",
          "[WARN] hook failed closed: whats-next: errorKind=Error errorChars=2 (turn.start; its .catch answered)",
          "[ERROR] not-whats-next: session.start hook skipped: threw Error: no",
          "[ERROR] next: session.start hook skipped: threw Error: no",
        ],
        "claude-screen.txt": ["whats-next: session.start hook skipped"],
      })
    ).resolves.toStrictEqual([]);
  });

  it("reads the log of each app, and says the same only once", async () => {
    const threw = "[WARN] whats-next: $.clock.every: the callback threw: no";
    const skipped = "[ERROR] whats-next: ui.press hook skipped: threw no";

    await expect(
      findIn({
        "claude-1-debug.log": [threw, threw],
        "claude-2-debug.log": [skipped, threw],
      })
    ).resolves.toStrictEqual([threw, skipped]);
  });
});
