import { describe, expect, it } from "vite-plus/test";

import type { Use } from "./tool.ts";
import { findTool, shortenName } from "./tools.ts";

const createUse = (
  input: Use["input"],
  result: Use["input"] = null,
  text = "ok"
) => ({ answer: { isError: false, result, text }, input }) satisfies Use;

const HUNK = { lines: [" a", "-b", "+c", "+d"], newStart: 1, oldStart: 1 };

describe(findTool, () => {
  it.each([
    [
      "Read",
      { file_path: "/a.ts" },
      { file: { content: "a\nb\n", startLine: 1 }, type: "text" },
      { kind: "path", text: "/a.ts" },
      "2 lines",
    ],
    [
      "Edit",
      { file_path: "/a.ts", new_string: "c", old_string: "b" },
      { structuredPatch: [HUNK] },
      { kind: "path", text: "/a.ts" },
      "+2 −1",
    ],
    [
      "Write",
      { content: "a\nb\n", file_path: "/a.ts" },
      { content: "a\nb\n", structuredPatch: [], type: "create" },
      { kind: "path", text: "/a.ts" },
      "+2",
    ],
    [
      "Bash",
      { command: "npm run dev" },
      { backgroundTaskId: "b1", stderr: "", stdout: "" },
      { kind: "text", text: "npm run dev" },
      "in background",
    ],
    [
      "WebSearch",
      { query: "claude code mods" },
      {
        results: [
          "Here is what I found.",
          { content: [{ title: "Mods", url: "https://a.b" }] },
        ],
      },
      { kind: "text", text: "claude code mods" },
      "1 result",
    ],
    [
      "Agent",
      { description: "Look around", prompt: "Look around the project." },
      {
        content: [{ text: "Done." }],
        status: "completed",
        totalToolUseCount: 3,
      },
      { kind: "text", text: "Look around" },
      "3 calls",
    ],
  ])(
    "reads what %s was about, and one fact",
    (name, input, result, subject, note) => {
      const tool = findTool(name);
      const use = createUse(input, result);

      expect(tool.readSubject(use)).toStrictEqual(subject);
      expect(tool.readNote(use)).toBe(note);
    }
  );

  it("shows the JSON that an MCP server answers in", () => {
    const use = createUse({ issue: 7 }, [], '{"title":"Bug"}');

    expect(findTool("mcp__github__get_issue").explain(use)).toStrictEqual([
      { kind: "code", language: "json", source: '{\n  "issue": 7\n}' },
      { kind: "code", language: "json", source: '{\n  "title": "Bug"\n}' },
    ]);
  });

  it("describes a picture that a terminal can't draw", () => {
    const file = {
      base64: "/9j/",
      dimensions: { originalHeight: 720, originalWidth: 1280 },
      originalSize: 2048,
      type: "image/jpeg",
    };

    const use = createUse({ file_path: "/a/b.jpg" }, { file, type: "image" });

    expect(findTool("Read").explain(use)).toStrictEqual([
      {
        caption: "b.jpg · 1280×720 · 2 KB",
        drawing: null,
        href: "file:///a/b.jpg",
        kind: "image",
      },
    ]);
  });

  it("shows a call that it can't read as it came", () => {
    const use = createUse({ file_path: 7 }, "an older format", "the result");
    const tool = findTool("Read");

    expect(tool.readSubject(use)).toStrictEqual({ kind: "text", text: "" });
    expect(tool.readNote(use)).toBe("");
    expect(tool.explain(use)).toContainEqual({
      kind: "output",
      text: "the result",
    });
  });

  it("shows the command and the error of a command that failed", () => {
    const answer = { isError: true, result: "Error: no", text: "no such file" };
    const input = { command: "cat a" };

    expect(findTool("Bash").explain({ answer, input })).toStrictEqual([
      { kind: "code", language: "bash", source: "cat a" },
      { kind: "output", text: "no such file" },
    ]);
  });
});

describe(shortenName, () => {
  it("shortens only the names of MCP tools", () => {
    expect(shortenName("mcp__github__create_issue")).toBe(
      "github:create_issue"
    );
    expect(shortenName("Bash")).toBe("Bash");
  });
});
