import { appendFile, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { setTimeout } from "node:timers/promises";

import { describe, expect, it, onTestFinished } from "vite-plus/test";

import { findFailures, waitForMod } from "./mod-log.ts";

const writeLog = (lines: readonly string[]) =>
  lines.map((line) => `2026-12-31T19:54:14.640Z ${line}\n`).join("");

const makeFolder = async () => {
  const folder = await mkdtemp(path.join(tmpdir(), "mod-log-"));

  onTestFinished(async () => {
    await rm(folder, { recursive: true });
  });

  return folder;
};

const findIn = async (logs: Readonly<Record<string, readonly string[]>>) => {
  const folder = await makeFolder();

  await Promise.all(
    Object.entries(logs).map(async ([name, lines]) => {
      await writeFile(path.join(folder, name), writeLog(lines));
    })
  );

  return await findFailures(folder, "whats-next");
};

const startLog = async (...lines: readonly string[]) => {
  const log = path.join(await makeFolder(), "claude-debug.log");
  await writeFile(log, writeLog(lines));

  return log;
};

describe(findFailures, () => {
  it.each([
    {
      line: "[ERROR] whats-next: session.start hook skipped: threw Error: no",
      part: "a hook",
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
    {
      line: "[DEBUG] whats-next: Client: a promise a surface module did not return was rejected: no; the session goes on",
      part: "such a promise in a Client",
    },
    {
      line: "[DEBUG] Plugin loading errors: Path not found: /whats-next/plugin/hooks/register.js (hooks)",
      part: "a mod that isn't built",
    },
  ])("finds $part", async ({ line }) => {
    await expect(
      findIn({ "claude-debug.log": ["[DEBUG] All is well", line] })
    ).resolves.toStrictEqual([line]);
  });

  it("lists the error of a hook too, which Claude Code logs as if the mod had", async () => {
    const lines = [
      "[ERROR] hook failed: whats-next: errorKind=Error errorChars=2 (prompt.submit; skipped; what is below it ran in its place)",
      "[DEBUG] [whats-next] $.ui.log: prompt.submit hook skipped: threw Error: no",
    ];

    await expect(findIn({ "claude-debug.log": lines })).resolves.toStrictEqual(
      lines
    );
  });

  it.each([
    "[WARN] whats-next: $.clock.after: the callback threw: $.ui.log got no text",
    "[DEBUG] hooks worker: a promise a plugin did not await rejected: console.warn is gone",
    "[ERROR] hooks module whats-next@inline failed to load: whats-next: /plugin/hooks/register.js:1: $.ui.log is used as a value",
  ])("finds a failure that is about a log: %s", async (line) => {
    await expect(findIn({ "claude-debug.log": [line] })).resolves.toStrictEqual(
      [line]
    );
  });

  it("leaves out what isn't a failure of the mod", async () => {
    await expect(
      findIn({
        "claude-debug.log": [
          "[DEBUG] [whats-next] $.ui.log: No suggestions: the settings failed to load",
          '[DEBUG] "[whats-next] $.ui.log (to debug): one\\nthe settings failed to load"',
          "[DEBUG] [whats-next] console.warn: the settings failed to load",
          "[DEBUG] [whats-next] surface console.warn: the picture failed to load",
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

describe(waitForMod, () => {
  const LOADED =
    "[DEBUG] hooks module whats-next@inline loaded (worker, environment 1, tier user); events: turn.start";

  it("goes on when the mod is loaded, and has no hook for the start", async () => {
    const log = await startLog(LOADED);

    await expect(waitForMod(log, "whats-next")).resolves.toBeUndefined();
  });

  it("waits until the hook of the mod for the start is over", async () => {
    const log = await startLog(
      `${LOADED},session.start,command.run`,
      "[DEBUG] hooks module cc-plugin-agents-md@builtin session.start settled in 1.2ms (native link, next() included)"
    );

    const steps: string[] = [];

    const start = async () => {
      await setTimeout(200);
      steps.push("over");

      await appendFile(
        log,
        writeLog([
          "[DEBUG] hooks module whats-next@inline, recorder@inline session.start settled in 8.8ms (worker hop, next() included)",
        ])
      );
    };

    const wait = async () => {
      await waitForMod(log, "whats-next");
      steps.push("ready");
    };

    await Promise.all([start(), wait()]);

    expect(steps).toStrictEqual(["over", "ready"]);
  });

  it("goes on when the hook of the mod for the start asks the person", async () => {
    const log = await startLog(
      `${LOADED},session.start`,
      "[DEBUG] $.tool.call (whats-next): AskUserQuestion (questions)"
    );

    await expect(waitForMod(log, "whats-next")).resolves.toBeUndefined();
  });

  it.each([
    "[DEBUG] Plugin loading errors: Path not found: /whats-next/plugin/hooks/register.js (hooks)",
    "[ERROR] hooks module whats-next@inline failed to load: Error: no",
  ])("fails at once when the log says: %s", async (line) => {
    const log = await startLog("[DEBUG] All is well", line, line);

    await expect(waitForMod(log, "whats-next")).rejects.toThrow(
      new Error(`Claude Code can't load whats-next. Its log says:\n${line}`)
    );
  });
});
