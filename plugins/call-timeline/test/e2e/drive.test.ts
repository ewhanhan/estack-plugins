import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { text } from "node:stream/consumers";

import { test as base, expect } from "@playwright/test";

const DRIVE = path.join(import.meta.dirname, "../helpers/session/drive.ts");

type Driven = {
  readonly code: number | null;
  readonly complaint: string;
  readonly printed: string;
  readonly results: string;
};

type Fixtures = {
  readonly drive: (...steps: readonly string[]) => Promise<Driven>;
};

const test = base.extend<Fixtures>({
  // oxlint-disable-next-line no-empty-pattern -- Playwright asks for the braces, also when a fixture needs no other one.
  drive: async ({}, use, info) => {
    await use(async (...steps) => {
      const results = info.outputPath("drive");

      // oxlint-disable-next-line landmines/no-cold-start-in-test -- Whether it starts, and how it ends, is what these tests are about.
      const child = spawn(process.execPath, [
        DRIVE,
        "--name",
        results,
        ...steps,
      ]);

      const [printed, complaint] = await Promise.all([
        text(child.stdout),
        text(child.stderr),
        once(child, "close"),
      ]);

      return { code: child.exitCode, complaint, printed, results };
    });
  },
});

test("a drive does each step, and leaves what the screen showed after it", async ({
  drive,
}) => {
  const { code, printed, results } = await drive(
    "turn",
    "click:sleep 0.2",
    "see:No output",
    "type:/calls",
    "see:Wrote 9 calls"
  );

  expect(code, printed).toBe(0);

  await expect(
    readFile(path.join(results, "claude-3.txt"), "utf-8")
  ).resolves.toContain("No output");

  await expect(readdir(results)).resolves.toEqual(
    expect.arrayContaining(["api.jsonl", "calls.json", "claude-5.png", "home"])
  );
});

test("a drive lets Claude make calls that aren't in the scenario", async ({
  drive,
}) => {
  const { code, printed } = await drive(
    'call:Bash {"command":"sleep 1; echo one"}',
    'call:Bash {"command":"echo two"}',
    "turn",
    "type:/timeline",
    "see:✓ Bash sleep 1; echo one",
    "see:✓ Bash echo two"
  );

  expect(code, printed).toBe(0);
});

for (const { step, why } of [
  { step: "size:wide", why: '"wide" isn\'t a size' },
  { step: "call:Bash ls", why: '"Bash ls" isn\'t a call' },
]) {
  test(`a drive stops at "${step}", says why, and leaves its files`, async ({
    drive,
  }) => {
    const { code, complaint, results } = await drive(step, "turn");

    expect(code).toBe(1);
    expect(complaint).toContain(`It stopped here: Error: ${why}`);

    const files = await readdir(results);

    expect(files).toEqual(
      expect.arrayContaining(["claude-screen.txt", "home"])
    );
    expect(files).not.toContain("claude-2.txt");
  });
}

for (const { steps, title } of [
  { steps: [], title: "no step" },
  { steps: ["turn", "jump:high"], title: "a step that doesn't exist" },
]) {
  test(`a drive with ${title} starts nothing, and says which steps there are`, async ({
    drive,
  }) => {
    const { code, complaint, results } = await drive(...steps);

    expect(code).toBe(1);
    expect(complaint).toMatch(/click:<text> .*\n.*draft:<text> /u);
    expect(complaint).toContain("let Claude make the calls of its next turn");
    await expect(readdir(results)).rejects.toThrow("ENOENT");
  });
}

test("a drive refuses to empty a folder that isn't for results", async ({
  drive,
}) => {
  const folder = await mkdtemp(path.join(tmpdir(), "drive-"));
  await writeFile(path.join(folder, "thesis.txt"), "Chapter 1");

  const { code, complaint } = await drive("--name", folder, "turn");
  const files = await readdir(folder);
  await rm(folder, { recursive: true });

  expect(code).toBe(1);
  expect(complaint).toContain("test/out");
  expect(files).toEqual(["thesis.txt"]);
});
