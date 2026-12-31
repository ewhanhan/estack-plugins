import { execFile } from "node:child_process";
import { cp, mkdir, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";

import { z } from "zod";

const ROOT = path.join(import.meta.dirname, "../../..");
const PLUGIN = path.join(ROOT, "plugin");
const OUT = path.join(ROOT, "test/out/visual");
const COPY = path.join(OUT, "plugin");
const MARK = "DRAWING ";
const HANDLE = /"handle":\d+/gu;
const MAX_OUTPUT = 100_000_000;

await rm(COPY, { force: true, recursive: true });

await mkdir(OUT, { recursive: true });

await cp(PLUGIN, COPY, {
  filter: (file) => !file.endsWith(".test.ts"),
  recursive: true,
});

await rename(
  path.join(COPY, "test/draw.ts"),
  path.join(COPY, "test/draw.test.ts")
);

// oxlint-disable-next-line typescript/strict-void-return -- It has a version of its own for `promisify`.
const run = promisify(execFile);

const failedSchema = z.object({
  code: z.number(),
  stderr: z.string(),
  stdout: z.string(),
});

const drawCases = async () => {
  try {
    const output = await run("claude", ["plugin", "test", "."], {
      cwd: COPY,
      maxBuffer: MAX_OUTPUT,
    });

    return { ...output, code: 0 };
  } catch (error) {
    const { data } = failedSchema.safeParse(error);

    if (data === undefined) {
      throw error;
    }

    return data;
  }
};

const { code, stderr, stdout } = await drawCases();
const lines = `${stdout}\n${stderr}`.split("\n");
const isDrawing = (line: string) => line.startsWith(MARK);

const drawings = lines
  .filter(isDrawing)
  .map((line) => line.slice(MARK.length).replaceAll(HANDLE, '"handle":0'));

if (code !== 0 || drawings.length === 0) {
  const words = lines.filter((line) => !isDrawing(line)).join("\n");

  throw new Error(`The test kit couldn't draw every case.\n${words}`);
}

await writeFile(path.join(OUT, "drawings.json"), `[${drawings.join(",\n")}]`);
