import { describe, expect, it } from "vite-plus/test";

import type { Use } from "./tool.ts";
import { findTool, nameTool } from "./tools.ts";

const createUse = (
  input: Use["input"],
  result: Use["input"] = null,
  text = "ok"
) => ({ answer: { isError: false, result, text }, input }) satisfies Use;

const PNG = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAAB";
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
      "Bash",
      { command: "node chart.js" },
      { isImage: true, stderr: "", stdout: "" },
      { kind: "text", text: "node chart.js" },
      "image",
    ],
    [
      "Bash",
      {
        command: "date; uptime",
        description: "Show current date and system uptime",
      },
      { stderr: "", stdout: "11:32 up 7 days" },
      { kind: "text", text: "Show current date and system uptime" },
      "",
    ],
    [
      "Monitor",
      {
        command: "tail -f app.log | grep ERROR",
        description: "Errors in the app log",
        timeout_ms: 300_000,
      },
      { taskId: "b1", timeoutMs: 300_000 },
      { kind: "text", text: "Errors in the app log" },
      "",
    ],
    [
      "PowerShell",
      { command: "Get-Date -Format D", description: "Show the date" },
      { stderr: "", stdout: "Thursday, December 31, 2026" },
      { kind: "text", text: "Show the date" },
      "",
    ],
    [
      "PowerShell",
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

  it("describes a picture whose size in pixels isn't known", () => {
    const dimensions = { displayHeight: 720, displayWidth: 1280 };
    const file = { dimensions, base64: PNG, originalSize: 2048 };
    const use = createUse({ file_path: "/a/b.png" }, { file, type: "image" });

    expect(findTool("Read").explain(use)).toMatchObject([
      { caption: "b.png · 2 KB", drawing: null },
    ]);
  });

  it.each([
    [
      "the picture",
      "data:image/jpeg;base64,/9j/",
      "",
      [{ caption: "JPEG picture · 1 KB", kind: "image" }],
    ],
    [
      "the picture and the errors",
      "data:image/jpeg;base64,/9j/",
      "1 font is missing",
      [
        { caption: "JPEG picture · 1 KB", kind: "image" },
        { kind: "output", text: "1 font is missing" },
      ],
    ],
    [
      "that there was a picture",
      "",
      "",
      [
        {
          kind: "note",
          text: "The command printed a picture, which can't be shown now.",
        },
      ],
    ],
    [
      "what it can't read as a picture",
      "a newer format",
      "",
      [{ kind: "output", text: "a newer format" }],
    ],
  ])("shows %s of a command", (_what, stdout, stderr, blocks) => {
    const result = { isImage: true, stderr, stdout };
    const use = createUse({ command: "node chart.js" }, result, "");

    expect(findTool("Bash").explain(use)).toMatchObject([
      { kind: "code", language: "bash", source: "node chart.js" },
      ...blocks,
    ]);
  });

  it("lists the tools that a search found", () => {
    const input = { query: "select:WebSearch,Monitor" };
    const result = { matches: ["WebSearch", "Monitor"] };
    const tool = findTool("ToolSearch");

    expect(tool.explain(createUse(input, result, ""))).toStrictEqual([
      { kind: "note", text: "select:WebSearch,Monitor" },
      { kind: "output", text: "WebSearch\nMonitor" },
    ]);
    expect(tool.explain(createUse(input, { matches: [] }, ""))).toContainEqual({
      kind: "note",
      text: "No tools found",
    });
  });

  it.each([undefined, { file: { cells: [null, null] }, type: "notebook" }])(
    "shows the cells of a notebook, with the result %j",
    (result) => {
      const text =
        '<cell id="a"><cell_type>markdown</cell_type># Revenue</cell id="a">\n<cell id="b">df.sum()</cell id="b">\n\n1284\n';

      const use = {
        answer: { isError: false, result, text },
        input: { file_path: "/a/b.ipynb" },
      };

      expect(findTool("Read").explain(use)).toStrictEqual([
        {
          kind: "code",
          language: "python",
          source: "# Revenue\n\ndf.sum()\n\n1284",
        },
      ]);
    }
  );

  it.each([
    ["Edit", { file_path: "/a.ts", new_string: "c", old_string: "b" }],
    ["Write", { content: "c", file_path: "/a.ts" }],
    ["NotebookEdit", { new_source: "c", notebook_path: "/a.ipynb" }],
  ])("shows what %s was asked when its result is missing", (name, input) => {
    const { explain } = findTool(name);
    const text = "The file has been updated. (no need to Read it back)";
    const answer = { isError: false, result: null, text };

    expect(explain({ answer, input })).toStrictEqual(
      explain({ answer: null, input })
    );
  });

  it("links to a picture of which nothing is known", () => {
    const answer = { isError: false, result: null, text: "" };
    const input = { file_path: "/a/b.png" };

    expect(findTool("Read").explain({ answer, input })).toStrictEqual([
      {
        caption: "b.png",
        drawing: null,
        href: "file:///a/b.png",
        kind: "image",
      },
    ]);
  });

  it("doesn't say that a result without text is no output", () => {
    const use = createUse({ app: "Shop" }, [], "");

    expect(findTool("mcp__computer__screenshot").explain(use)).toContainEqual({
      kind: "note",
      text: "The result has no text",
    });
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

  it.each([[" "], [null], [7]])(
    "shows a command by itself when its description is %j",
    (description) => {
      const use = createUse({ command: "date", description });

      expect(findTool("Bash").explain(use)).toContainEqual({
        kind: "code",
        language: "bash",
        source: "date",
      });
    }
  );

  it.each(
    ["Bash", "Monitor", "PowerShell"].flatMap((name) =>
      [{}, { description: " " }, { description: null }, { description: 7 }].map(
        (described) => [name, described] as const
      )
    )
  )("names a call of %s with %j by its command", (name, described) => {
    const use = createUse({ command: "date", ...described });

    expect(findTool(name).readSubject(use)).toStrictEqual({
      kind: "text",
      text: "date",
    });
  });

  it("shows all that a watch was given, and what came back", () => {
    const input = {
      description: "Deployments",
      timeout_ms: 300_000,
      ws: { url: "wss://example.com/deployments" },
    };

    const use = createUse(input, { taskId: "b1" }, "Monitor started");

    expect(findTool("Monitor").explain(use)).toStrictEqual([
      {
        kind: "code",
        language: "json",
        source: JSON.stringify(input, null, 2),
      },
      { kind: "output", text: "Monitor started" },
    ]);
  });

  it.each([
    ["runs", null],
    ["is over", { isError: false, result: { stderr: "", stdout: "11:32" } }],
    ["failed", { isError: true, result: "Error: no" }],
  ])(
    "shows the whole description above a command that %s",
    (_when, answered) => {
      const input = {
        command: "date; uptime",
        description: "Show current date\nand \u001B[1msystem uptime",
      };

      const answer = answered === null ? null : { ...answered, text: "11:32" };

      expect(
        findTool("Bash").explain({ answer, input }).slice(0, 2)
      ).toStrictEqual([
        { kind: "note", text: "Show current date and system uptime" },
        { kind: "code", language: "bash", source: "date; uptime" },
      ]);
    }
  );

  it("shows a command of PowerShell like one of Bash, in its own language", () => {
    const input = { command: "Get-Date", description: "Show the date" };
    const use = createUse(input, { stderr: "", stdout: "Thursday" });

    expect(findTool("PowerShell").explain(use)).toStrictEqual([
      { kind: "note", text: "Show the date" },
      { kind: "code", language: "powershell", source: "Get-Date" },
      { kind: "output", text: "Thursday" },
    ]);
  });

  it("shows the command and the error of a command that failed", () => {
    const answer = { isError: true, result: "Error: no", text: "no such file" };
    const input = { command: "cat a" };

    expect(findTool("Bash").explain({ answer, input })).toStrictEqual([
      { kind: "code", language: "bash", source: "cat a" },
      { kind: "output", text: "no such file" },
    ]);
  });

  it("leaves out the tags around an error", () => {
    const text = "<tool_use_error>String not found.</tool_use_error>";
    const answer = { isError: true, result: `Error: ${text}`, text };
    const input = { file_path: "/a.ts", new_string: "c", old_string: "b" };
    const error = { kind: "output", text: "String not found." };

    expect(findTool("Edit").explain({ answer, input })).toContainEqual(error);
    expect(findTool("Glob").explain({ answer, input })).toContainEqual(error);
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
