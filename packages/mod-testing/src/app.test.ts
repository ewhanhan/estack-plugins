import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { describe, expect, it, onTestFinished, vi } from "vite-plus/test";

import { openApp } from "./app.ts";
import type { AppView } from "./app.ts";
import type { Mod } from "./mod.ts";
import { createSession } from "./session.ts";
import { openTerminal } from "./terminal.ts";
import { START_TIMEOUT } from "./wait.ts";

const SILENT_CLAUDE = `#!/bin/sh
echo $$ > "$HOME/started" && mv "$HOME/started" "$HOME/pid"
exec sleep 60
`;

const EXECUTABLE = 0o755;

const MOD: Mod = {
  name: "silent",
  root: "/silent",
  site: { component: "Pane", id: "silent", title: "Silent" },
};

const DESKTOP: AppView = {
  app: "desktop",
  columns: 80,
  placement: "dock",
  rows: 40,
};

const createSilentSession = async () => {
  const session = await createSession({
    mod: MOD,
    scenario: { answer: () => ({ words: "Finished." }) },
  });

  const { env, project } = session.home;
  const results = await mkdtemp(path.join(tmpdir(), "app-"));

  onTestFinished(async () => {
    vi.useRealTimers();
    await session.close(results);
    await rm(results, { recursive: true });
  });

  await writeFile(path.join(project, "claude"), SILENT_CLAUDE, {
    mode: EXECUTABLE,
  });

  const PATH = [project, env["PATH"]].join(path.delimiter);

  return {
    results: path.join(results, "claude-1"),
    session: { ...session, home: { project, env: { ...env, PATH } } },
    readPid: async () =>
      await readFile(path.join(env["HOME"] ?? "", "pid"), "utf-8"),
  };
};

describe(openApp, () => {
  it("gives up on a Claude Code that never answers, and ends it", async () => {
    const { readPid, results, session } = await createSilentSession();
    vi.useFakeTimers({ toFake: ["clearTimeout", "setTimeout"] });

    const waitLong = async () => {
      const id = await vi.waitFor(readPid);
      await vi.advanceTimersByTimeAsync(START_TIMEOUT);

      return Number(id);
    };

    const [pid] = await Promise.all([
      waitLong(),
      expect(
        // oxlint-disable-next-line landmines/no-cold-start-in-test -- It's a shell that sleeps, and what happens to it is what the test is about.
        openApp({ results, session, view: DESKTOP })
      ).rejects.toThrow("Claude Code didn't answer"),
    ]);

    expect(() => process.kill(pid, 0)).toThrow("ESRCH");

    await expect(
      readFile(`${results}-messages.log`, "utf-8")
    ).resolves.toContain('"subtype":"initialize"');
  });

  it("asks where the app has put a pane", async () => {
    const { results, session } = await createSilentSession();
    const view: AppView = { app: "desktop", columns: 80, rows: 40 };

    await expect(
      // oxlint-disable-next-line landmines/no-cold-start-in-test -- It fails before it starts anything.
      openApp({ results, session, view })
    ).rejects.toThrow("placement");
  });

  it("refuses results that another start has used, as a terminal does", async () => {
    const { results, session } = await createSilentSession();
    await writeFile(`${results}-debug.log`, "[DEBUG] The start before");

    await expect(
      // oxlint-disable-next-line landmines/no-cold-start-in-test -- It fails before it starts anything.
      openApp({ results, session, view: DESKTOP })
    ).rejects.toThrow("EEXIST");

    await expect(
      openTerminal({ results, session, window: { height: 40, width: 80 } })
    ).rejects.toThrow("EEXIST");
  });
});
