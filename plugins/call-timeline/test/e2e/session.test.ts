import { once } from "node:events";
import { readdir } from "node:fs/promises";
import { createServer } from "node:net";
import path from "node:path";

import { createSession, startClaude } from "@estack/mod-testing";
import { expect } from "@playwright/test";

import { test } from "../fixtures/session.fixture.ts";
import { hasFinished } from "../helpers/session/answers.ts";
import { NEXT_TURN } from "../helpers/session/calls.ts";
import { CALLS } from "../helpers/session/scenario.ts";
import { MOD } from "../mod.ts";

const testStart = test.extend<{
  readonly starting: Awaited<ReturnType<typeof startClaude>>;
}>({
  starting: async ({ session, window }, use, info) => {
    const { args, home, mod, mode } = session;

    const claude = await startClaude({
      home,
      mode,
      window,
      args: ["--debug-file", info.outputPath("claude-debug.log"), ...args],
      plugin: path.join(mod.root, "plugin"),
    });

    await use(claude);
    await claude.closeQuiet();
  },
});

testStart(
  "a prompt arrives, though Claude Code still starts",
  async ({ session, starting }) => {
    await starting.submit(NEXT_TURN);

    await expect
      .poll(() => session.answers.map(({ turn }) => turn), {
        message: "the turns that Claude has answered in",
        timeout: 10_000,
      })
      .toContain(1);
  }
);

test("a turn isn't finished when Claude Code asks for a title", async ({
  calls,
  session,
}) => {
  const { ANTHROPIC_BASE_URL: api } = session.home.env;

  const aside = await fetch(`${api}/v1/messages`, {
    body: JSON.stringify({
      messages: [{ content: NEXT_TURN, role: "user" }],
      model: "claude",
      stream: true,
      system: [{ text: "You are naming a coding session.", type: "text" }],
    }),
    method: "POST",
  });

  expect(aside.status).toBe(200);
  expect(await aside.text()).toContain("text_delta");
  expect(hasFinished(session.answers, calls, 1)).toBe(false);
});

test("a session leaves its files, also when Claude Code left a socket", async () => {
  const session = await createSession({ mod: MOD, scenario: CALLS });
  const { project } = session.home;
  const files = await readdir(project);
  const results = test.info().outputPath();
  const server = createServer().listen(path.join(project, "left.sock"));
  await once(server, "listening");

  await session.close(results);
  server.close();

  await expect(readdir(path.join(results, "home/project"))).resolves.toEqual(
    files
  );
  await expect(readdir(project)).rejects.toThrow("ENOENT");
});
