import { readdir } from "node:fs/promises";
import path from "node:path";

import { test as base } from "@playwright/test";
import type { TestInfo } from "@playwright/test";

import type { Answer } from "./api.ts";
import { openApp } from "./app.ts";
import type { App, AppView } from "./app.ts";
import type { View } from "./drawing.ts";
import type { Mod } from "./mod.ts";
import { createSession } from "./session.ts";
import type { Scenario, Session } from "./session.ts";
import { openTerminal } from "./terminal.ts";
import type { Terminal } from "./terminal.ts";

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

const attachTrace = async (info: TestInfo, folder: string) => {
  const [run = ""] = await readdir(folder);

  await info.attach("terminal", {
    contentType: "text/html",
    path: path.join(folder, run, "trace.html"),
  });
};

const makeStep =
  <Values extends readonly unknown[], Result>(
    name: string,
    act: (...values: Values) => Promise<Result>
  ) =>
  async (...values: Values) =>
    await base.step(
      [name, ...values.map((value) => JSON.stringify(value))].join(" "),
      async () => await act(...values),
      { box: true }
    );

const reportTerminal = (terminal: Terminal) =>
  ({
    ...terminal,
    click: makeStep("click", terminal.click),
    clickText: makeStep("click", terminal.clickText),
    press: makeStep("press", terminal.press),
    resize: makeStep("resize", terminal.resize),
    scroll: makeStep("scroll", terminal.scroll),
    submit: makeStep("submit", terminal.submit),
    waitFor: makeStep("wait for", terminal.waitFor),
  }) satisfies Terminal;

const reportApp = (app: App) =>
  ({
    ...app,
    choose: makeStep("choose", app.choose),
    press: makeStep("press", app.press),
    say: makeStep("say", app.say),
  }) satisfies App;

/** What a test, or all tests in a file, can choose with `test.use`. */
export type ModOptions<Reply extends Answer> = {
  /** What Claude does. */
  readonly scenario: Scenario<Reply>;
  /** The size of the terminal, in cells. */
  readonly window: View["window"];
};

/** What a test gets. */
export type ModFixtures<Reply extends Answer> = {
  readonly session: Session<Reply>;
  /** Starts Claude Code for an app. It goes on until the test is over. */
  readonly startApp: (view: AppView, args?: readonly string[]) => Promise<App>;
  readonly terminal: Terminal;
};

type ModTestOptions<Reply extends Answer> = {
  readonly mod: Mod;
  /** What Claude does in a test that doesn't choose a scenario of its own. */
  readonly scenario: Scenario<Reply>;
};

/**
 * A test with a session of its own, in which the mod is loaded. Whatever happens, the
 * session ends with it, and what helps to find out why it failed stays in its results. When
 * it failed, the report has those files too.
 *
 * What a test does in the session is a step of the report. An error in one points to the
 * line that asked for it, and not to one in here.
 */
export const createModTest = <Reply extends Answer>({
  mod,
  scenario: usual,
}: ModTestOptions<Reply>) =>
  base.extend<ModFixtures<Reply> & ModOptions<Reply>>({
    scenario: [usual, { option: true }],
    session: async ({ scenario }, use, info) => {
      const session = await createSession({ mod, scenario });
      await use(session);
      let hasFailed = true;

      try {
        await session.close(info.outputPath());
        hasFailed = info.status !== info.expectedStatus;
      } finally {
        if (hasFailed) {
          await attachFiles(info);
        }
      }
    },
    startApp: async ({ session }, use, info) => {
      const apps: Promise<App>[] = [];

      await use(async (view, args = []) => {
        const results = info.outputPath(`claude-${apps.length + 1}`);
        // oxlint-disable-next-line landmines/no-cold-start-in-test -- Each test needs a Claude Code of its own. It starts in about a second.
        const app = openApp({ args, results, session, view });
        apps.push(app);

        return reportApp(await app);
      });

      const opened = await Promise.allSettled(apps);

      await Promise.all(
        opened.map(async (app) => {
          if (app.status === "fulfilled") {
            await app.value.close();
          }
        })
      );
    },
    terminal: async ({ session, window }, use, info) => {
      const results = info.outputPath("claude");
      const terminal = await openTerminal({ results, session, window });
      await use(reportTerminal(terminal));

      const failed = info.status !== info.expectedStatus;
      await terminal.close({ failed });

      if (failed) {
        await attachTrace(info, `${results}-trace`);
      }
    },
    window: [{ height: 44, width: 160 }, { option: true }],
  });
