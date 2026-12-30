import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";

import { judge, matchNext } from "./judge.ts";

const RUN = {
  name: "Run the tests",
  prompt: "Run the tests in add.test.js.",
  kind: "run",
} as const;

const COMMIT = {
  name: "Commit this",
  prompt: "Commit this as a fix.",
  kind: "commit",
} as const;

const RATING = {
  extra: [],
  isFirstStepRight: true,
  place: 1,
  unclear: [],
  wrong: [],
};

const ANSWER = JSON.stringify({
  matches: [true, false],
  ratings: [RATING, RATING],
});

const SETS = [[RUN, COMMIT], [COMMIT]];
const SEAT = { isReversed: false, model: "stand-in" };

describe("what a judge gets", () => {
  let folder = "";

  beforeEach(async () => {
    folder = await mkdtemp(path.join(tmpdir(), "next-prompts-test-"));
    vi.stubEnv("PATH", folder);

    await writeFile(
      path.join(folder, "claude"),
      `#!/bin/sh\n/bin/cat > '${folder}/input'\necho '${ANSWER}'\n`,
      { mode: 0o755 }
    );
  });

  afterEach(async () => {
    vi.unstubAllEnvs();
    await rm(folder, { force: true, recursive: true });
  });

  it.each([
    {
      name: "rates them",
      ask: async () => await judge("person: hi\n", SETS, SEAT),
    },
    {
      name: "looks for the next message",
      ask: async () =>
        await matchNext({ next: "ok", talk: "person: hi\n" }, SETS, SEAT),
    },
  ])("is the name and the prompt alone when it $name", async ({ ask }) => {
    await ask();
    const input = await readFile(path.join(folder, "input"), "utf-8");
    const sets = input.match(/(?<=<set number="\d">\n).*?(?=\n<\/set>)/gsu);

    expect(JSON.parse(`[${sets?.join(",")}]`)).toStrictEqual([
      [
        { name: "Run the tests", prompt: "Run the tests in add.test.js." },
        { name: "Commit this", prompt: "Commit this as a fix." },
      ],
      [{ name: "Commit this", prompt: "Commit this as a fix." }],
    ]);
  });
});
