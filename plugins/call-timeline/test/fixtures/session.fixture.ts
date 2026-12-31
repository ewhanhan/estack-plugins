import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

import { test as base, expect } from "@playwright/test";
import type { TestInfo } from "@playwright/test";

import type { View } from "../../plugin/test/views.ts";
import { openApp } from "../helpers/session/app.ts";
import type { App, Surface } from "../helpers/session/app.ts";
import { createSession } from "../helpers/session/session.ts";
import type { Session } from "../helpers/session/session.ts";
import { openTerminal } from "../pages/terminal.page.ts";
import type { Terminal } from "../pages/terminal.page.ts";

const attachFiles = async (info: TestInfo) => {
  const attached = new Set(info.attachments.map(({ name }) => name));
  const files = await readdir(info.outputDir, { withFileTypes: true });

  await Promise.all(
    files
      .filter((file) => file.isFile() && !attached.has(file.name))
      .map(async ({ name }) => {
        await info.attach(name, { path: path.join(info.outputDir, name) });
      })
  );
};

const findFailures = async (folder: string) => {
  const files = await readdir(folder);

  const logs = await Promise.all(
    files
      .filter((name) => name.endsWith("-debug.log"))
      .map(async (name) => await readFile(path.join(folder, name), "utf-8"))
  );

  return logs
    .flatMap((log) => log.split("\n"))
    .filter((line) => line.includes("hook skipped"));
};

type Options = {
  /** The size of the terminal, in cells. */
  readonly window: View["window"];
};

type Fixtures = {
  readonly session: Session;
  /** Starts Claude Code for an app. It goes on until the test is over. */
  readonly startApp: (surface: Surface, args?: readonly string[]) => App;
  /** A terminal in which the timeline is open. */
  readonly terminal: Terminal;
};

/**
 * A test with a session of its own. Whatever happens, the session ends with it, and what
 * helps to find out why it failed stays in `test/out/e2e/results`. When it failed, the
 * report has those files too.
 *
 * When a part of the mod fails, Claude Code goes on without it, and only its log says so.
 * So a test also fails when the log says that.
 */
export const test = base.extend<Fixtures & Options>({
  session: async ({ browserName: _ }, use, info) => {
    const session = await createSession();
    await use(session);
    await session.close(info.outputPath());

    expect
      .soft(await findFailures(info.outputPath()), "no part of the mod failed")
      .toStrictEqual([]);

    if (info.status !== info.expectedStatus) {
      await attachFiles(info);
    }
  },
  startApp: async ({ session }, use, info) => {
    const apps: App[] = [];

    await use((surface, args = []) => {
      const results = info.outputPath(`claude-${apps.length + 1}`);
      // oxlint-disable-next-line landmines/no-cold-start-in-test -- Each test needs a Claude Code of its own, which starts in about a second.
      const app = openApp({ args, results, session, surface });
      apps.push(app);

      return app;
    });

    await Promise.all(
      apps.map(async (app) => {
        await app.close();
      })
    );
  },
  terminal: async ({ session, window }, use, info) => {
    const terminal = await openTerminal({
      results: info.outputPath("claude"),
      session,
      window,
    });

    try {
      await terminal.openTimeline();
      await use(terminal);
    } finally {
      await terminal.close();
    }
  },
  window: [{ height: 44, width: 160 }, { option: true }],
});
