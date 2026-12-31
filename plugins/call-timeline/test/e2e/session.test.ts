import { once } from "node:events";
import { readdir } from "node:fs/promises";
import { createServer } from "node:net";
import path from "node:path";

import { expect, test } from "@playwright/test";

import { answerWith, hasFinished } from "../helpers/session/answers.ts";
import { createCalls, NEXT_TURN } from "../helpers/session/calls.ts";
import { createSession } from "../helpers/session/session.ts";

test("a turn isn't finished when Claude Code asks for something else", () => {
  const calls = createCalls("/project");

  const aside = answerWith(calls)({
    messages: [{ content: [{ text: NEXT_TURN, type: "text" }] }],
    model: "claude",
    stream: true,
    tools: [],
  });

  expect(aside.words).toBeDefined();
  expect(hasFinished([aside], calls, 1)).toBe(false);
});

test("a session leaves its files, also when Claude Code left a socket", async () => {
  const session = await createSession();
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
