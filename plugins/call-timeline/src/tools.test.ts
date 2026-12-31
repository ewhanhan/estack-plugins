import { describe, expect, it } from "vite-plus/test";

import type { Use } from "./tool.ts";
import { findTool, nameTool } from "./tools.ts";

const createUse = (
  input: Use["input"],
  result: Use["input"] = null,
  text = "ok"
) => ({ answer: { isError: false, result, text }, input }) satisfies Use;

const UUID = "9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f";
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

  it("writes large numbers so that they can be read", () => {
    const lines = Array.from({ length: 1284 }, () => "+a");

    const edited = createUse(null, { structuredPatch: [{ ...HUNK, lines }] });

    const written = createUse(null, {
      content: "a\n".repeat(12_345),
      structuredPatch: [],
      type: "create",
    });

    expect(findTool("Edit").readNote(edited)).toBe("+1,284 −0");
    expect(findTool("Write").readNote(written)).toBe("+12,345");
  });

  it.each([
    [{ cloudId: UUID, jql: "project = SHOP" }, "project = SHOP"],
    [{ channel_id: "C024BE91L", message: "Hi" }, "Hi"],
    [{ workspace: UUID, project: "Shop" }, "Shop"],
    [{ workspace: UUID }, UUID],
    [{ limit: 5, page_id: "24", query: "cart" }, "cart"],
    [{ grid: "wide" }, "wide"],
    [{ description: "Since May", title: "Bug" }, "Bug"],
    [{ status: "completed", subject: "Ship it", taskId: "3" }, "Ship it"],
    [{ taskId: "3", status: "completed" }, "3"],
    [{ id: "ENG-123", state: "Done" }, "ENG-123"],
    [{ uid: "1_5", value: "hunter2" }, "1_5"],
    [{ value: "hunter2", uid: "1_5" }, "1_5"],
    [{ password: "hunter2", user: "jo" }, "jo"],
    [{ apiKey: "a", accessToken: "b", client_secret: "c" }, ""],
    [{ cursor: "", issue_id: "10042" }, "10042"],
    [{ query: " ", title: "Bug" }, "Bug"],
    [{ path: "", pattern: "x" }, "x"],
  ])("finds what a call with %j is about", (input, text) => {
    const tool = findTool("mcp__atlassian__search");

    expect(tool.readSubject({ answer: null, input })).toStrictEqual({
      kind: "text",
      text,
    });
  });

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

  it.each([
    ["/a/b.webp", 1_048_576, "b.webp · 1 MB"],
    ["C:\\Users\\Jo\\b.webp", 8_400_896, "b.webp · 8 MB"],
    ["/a/b.webp", 1_600_000, "b.webp · 1.5 MB"],
    ["/a/b.webp", 1_047_000, "b.webp · 1,023 KB"],
  ])("writes the size of %s with %d bytes", (path, originalSize, caption) => {
    const file = { base64: "UklG", originalSize };
    const use = createUse({ file_path: path }, { file, type: "image" });

    expect(findTool("Read").explain(use)).toMatchObject([{ caption }]);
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

describe(nameTool, () => {
  it("says what a tool of an MCP server does, and then whose it is", () => {
    expect(nameTool("mcp__github__create_issue")).toBe("create_issue (github)");
    expect(nameTool("Bash")).toBe("Bash");
  });

  it.each(["mcp__github__", "mcp____get_me", "mcp__github"])(
    "leaves %s as it is, which is no whole name",
    (tool) => {
      expect(nameTool(tool)).toBe(tool);
    }
  );

  it("leaves out whose it is where that doesn't fit", () => {
    expect(nameTool("mcp__github__get_me", 15)).toBe("get_me (github)");
    expect(nameTool("mcp__github__get_me", 14)).toBe("get_me");
    expect(nameTool("mcp__github__create_issue", 5)).toBe("create_issue");
  });
});
