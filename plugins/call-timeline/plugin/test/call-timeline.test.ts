import type { On, SessionMessage } from "claude-code";
import { describe, expect, test } from "claude-code/testing";
import type { Engine } from "claude-code/testing";

import {
  EDIT,
  EDITED,
  LONG_RUN,
  OUTPUTS,
  ROOT,
  SECOND,
  TEST,
  TESTED,
  TEST_FAILED,
  TOTAL,
  clearConversation,
  createWorld,
  drawPrompt,
  endTurn,
  fail,
  finishCalls,
  mountPane,
  runTimeline,
  startCall,
  succeed,
} from "./world.ts";
import type { Input, SavedCall, World } from "./world.ts";

const PICTURE =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";

const SCREENSHOT = `${ROOT}/wide.png`;

const READ_SCREENSHOT: Input = { file_path: SCREENSHOT, tool: "Read" };

const AS_PNG = succeed({
  file: {
    base64: PICTURE,
    dimensions: { originalHeight: 720, originalWidth: 1280 },
    originalSize: 86_016,
    type: "image/png",
  },
  type: "image",
});

const AS_JPEG = succeed({
  file: {
    base64: "/9j/",
    dimensions: { originalHeight: 1308, originalWidth: 2736 },
    originalSize: atob(PICTURE).length,
    type: "image/jpeg",
  },
  type: "image",
});

const PRINTED_TOO_MUCH =
  "<persisted-output>\nOutput too large (39.1KB). Full output saved to: /results/b1.txt\n\nPreview (first 2KB):\nearlier\n...\n</persisted-output>";

const FRAME = "subtle";

const CALLS = { key: "calls", plugin: "call-timeline" } as const;

const EXPLAINED_LATER = "The output appears when the command finishes.";

const SAVED: SavedCall = {
  agent: null,
  id: "saved",
  phase: { kind: "done", ms: 5, note: "", problem: "" },
  subject: { kind: "text", text: "npm test" },
  tool: "Bash",
};

describe("a call's row", () => {
  test("shows what a finished call was about, and one fact", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    const { readRow } = await mountPane($);

    expect(await readRow("edit")).toBe("✓ Edit src/cart/total.ts +1 −1");
  });

  test("tells waiting from running, and times only the run", async ($, on) => {
    const world = createWorld(on);
    const answer = { runSeconds: 5, sends: TESTED, waitSeconds: 30 };
    await startCall($, world, "test", TEST, answer);
    const { readRow } = await mountPane($);

    expect(await readRow("test")).toBe("? Bash npm test waiting");

    await world.clock.advance(31 * SECOND);

    expect(await readRow("test")).toMatch(/^. Bash npm test 1\.0s$/u);

    await world.clock.advance(4 * SECOND);

    expect(await readRow("test")).toBe("✓ Bash npm test ━━━━━━ 5.0s");
  });

  test("says why a command failed", async ($, on) => {
    const world = createWorld(on);
    const answer = { runSeconds: 1, sends: TEST_FAILED };
    await startCall($, world, "test", TEST, answer);
    await world.clock.advance(SECOND);
    const { readRow } = await mountPane($);

    expect(await readRow("test")).toBe(
      "✗ Bash npm test exit 1 1.0s ▎ AssertionError: expected 90, received 110"
    );
  });

  test("tells a refusal from a mistake in the call", async ($, on) => {
    const world = createWorld(on);

    const wrong = fail(
      "<tool_use_error>String to replace not found in file.</tool_use_error>"
    );

    await startCall($, world, "refused", TEST, {
      refusal: "Not on this branch.",
      sends: TESTED,
    });
    await startCall($, world, "wrong", EDIT, { sends: wrong });
    const { readRow } = await mountPane($);

    expect(await readRow("refused")).toBe(
      "⊘ Bash npm test denied ▎ Not on this branch."
    );
    expect(await readRow("wrong")).toBe(
      "✗ Edit src/cart/total.ts ▎ String to replace not found in file."
    );
  });

  test("keeps the name of a file that is deep in other folders", async ($, on) => {
    const world = createWorld(on);
    const folders = "node_modules/.pnpm/".repeat(30);
    const input = { ...EDIT, file_path: `${ROOT}/${folders}total.ts` };
    await startCall($, world, "edit", input, { sends: EDITED });
    const { readRow } = await mountPane($);

    expect(await readRow("edit")).toMatch(/^✓ Edit .*\/total\.ts \+1 −1$/u);
  });

  test("names what a tool of an MCP server does before the server", async ($, on) => {
    const world = createWorld(on);
    const sends = { sends: { result: "", text: "" } };
    const teams: Input = { tool: "mcp__github__list_teams" };
    await startCall($, world, "teams", teams, sends);
    const terminal = await mountPane($);
    const vscode = await mountPane($, { surface: "vscode" });
    const button = await vscode.find({ key: "call-teams" });

    expect(await terminal.readRow("teams")).toBe("✓ list_teams");
    expect(button?.props["label"]).toBe("✓ list_teams (github)");
  });

  test("ends a call that an earlier session left running", async ($, on) => {
    const world = createWorld(on);

    world.saved = [
      { ...SAVED, id: "old", phase: { kind: "running", ms: null, since: 0 } },
    ];

    const { readRow } = await mountPane($);

    expect(await readRow("old")).toBe("■ Bash npm test");
  });
});

describe("a call that nothing waits for anymore", () => {
  test("ends with the turn", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "test", TEST, {
      runSeconds: LONG_RUN,
      sends: TESTED,
    });
    const { readRow } = await mountPane($);
    await endTurn($);

    expect(await readRow("test")).toBe("■ Bash npm test");

    await finishCalls(world);
  });

  test("ends with the turn of the subagent that made it", async ($, on) => {
    const world = createWorld(on);
    const input = { ...TEST, agentId: "a" };
    await startCall($, world, "test", input, {
      runSeconds: LONG_RUN,
      sends: TESTED,
    });
    const { readRow } = await mountPane($);
    await endTurn($);

    expect(await readRow("test")).toMatch(/^[^■] Bash npm test/u);

    await endTurn($, { agentId: "a" });

    expect(await readRow("test")).toBe("■ Bash npm test");

    await finishCalls(world);
  });
});

describe("each call", () => {
  test("reaches the tool, and its answer Claude, as they were", async ($, on) => {
    const world = createWorld(on);
    world.answers.set("test", { sends: TESTED });
    const call = { ...TEST, tool_use_id: "test" };

    expect(await $.tool.call(call)).toEqual(TESTED);
    expect(world.received).toEqual([call]);
  });

  test("is saved with the conversation", async ($, on) => {
    const world = createWorld(on);
    const lasting = new Set<string | undefined>();

    on("state.set", CALLS, async (_$, event, next) => {
      lasting.add(event.lasts);

      return await next(event);
    });

    await startCall($, world, "test", TEST, { sends: TESTED });

    expect([...lasting]).toEqual(["transcript"]);
  });
});

describe("many calls at once", () => {
  test(
    "are all listed, each with how it ended",
    { timeoutMs: 30_000 },
    async ($, on) => {
      const world = createWorld(on);
      const ids = Array.from({ length: 90 }, (_, index) => `test-${index}`);

      const calls = ids.map(async (id) => {
        world.answers.set(id, { runSeconds: 1, sends: TEST_FAILED });

        return await $.tool.call({ ...TEST, tool_use_id: id });
      });

      await world.clock.settle();
      await world.clock.advance(SECOND);
      await Promise.all(calls);
      const { readRow } = await mountPane($, { rows: 400 });
      const rows = await Promise.all(ids.map(readRow));

      expect([...new Set(rows)]).toEqual([
        "✗ Bash npm test exit 1 1.0s ▎ AssertionError: expected 90, received 110",
      ]);
    }
  );
});

describe("an expanded call", () => {
  test("shows what an edit changed, until it is pressed again", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    const { find, pressCall } = await mountPane($);
    await pressCall("edit");
    const diff = await find({ type: "Code" });

    expect(diff?.props).toMatchObject({
      format: "diff",
      path: TOTAL,
      source:
        "@@ -4,2 +4,2 @@\n const sum = 1;\n-return sum + off;\n+return sum - off;",
    });

    await pressCall("edit");

    expect(await find({ type: "Code" })).toBeUndefined();
  });

  test("shows the whole path of a file in a package of pnpm", async ($, on) => {
    const world = createWorld(on);
    const path = `node_modules/.pnpm/${"vite@8.1.0_".repeat(20)}/total.ts`;
    const input = { ...EDIT, file_path: `${ROOT}/${path}` };
    await startCall($, world, "edit", input, { sends: EDITED });
    const { findPath, pressCall } = await mountPane($, { surface: "desktop" });
    await pressCall("edit");

    expect(await findPath(path)).toMatchObject({ wrap: "wrap" });
  });

  test("gives the whole name of a tool that its line doesn't have", async ($, on) => {
    const world = createWorld(on);
    const sends = { sends: { result: "", text: "" } };
    const teams = "mcp__github__list_teams";
    const resource = "ReadMcpResourceTool";
    await startCall($, world, "teams", { tool: teams }, sends);
    await startCall(
      $,
      world,
      "resource",
      { server: "github", tool: resource, uri: "repo://shop" },
      sends
    );
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    const { pressCall, readTexts } = await mountPane($);

    const countNames = async (name: string) => {
      const texts = await readTexts();

      return texts.filter((text) => text === name).length;
    };

    expect(await countNames(teams)).toBe(0);
    expect(await countNames(resource)).toBe(1);

    await pressCall("teams");

    expect(await countNames(teams)).toBe(1);

    await pressCall("resource");

    expect(await countNames(resource)).toBe(2);
  });

  test("shows a picture, with its facts in words", async ($, on) => {
    const world = createWorld(on);

    const input: Input = {
      file_path: `${ROOT}/checkout.png`,
      tool: "Read",
    };

    await startCall($, world, "read", input, { sends: AS_PNG });
    const { find, pressCall, readTexts } = await mountPane($);
    await pressCall("read");
    const image = await find({ type: "Image" });

    expect(image?.props["alt"]).toBe("checkout.png");
    expect(await readTexts()).toContain("1280×720 · 84 KB");
  });

  test("links to a picture, drawn or not", async ($, on) => {
    const world = createWorld(on);
    const path = `${ROOT}/Screenshot at 4.22\u202FPM.png`;
    const input: Input = { file_path: path, tool: "Read" };
    await startCall($, world, "drawn", input, { sends: AS_PNG });
    await startCall($, world, "described", input, { sends: AS_JPEG });
    const { find, pressCall } = await mountPane($);
    const href = "file:///shop/Screenshot%20at%204.22%E2%80%AFPM.png";
    await pressCall("drawn");
    const belowDrawn = await find({ type: "Link" });

    expect(await find({ type: "Image" })).toBeDefined();
    expect(belowDrawn?.props["href"]).toBe(href);

    await pressCall("described");
    const belowDescribed = await find({ type: "Link" });

    expect(await find({ type: "Image" })).toBeUndefined();
    expect(belowDescribed?.props["href"]).toBe(href);
  });

  test("draws the PNG file when Claude got it as a JPEG", async ($, on) => {
    const world = createWorld(on);
    world.files.set(SCREENSHOT, atob(PICTURE));
    await startCall($, world, "read", READ_SCREENSHOT, { sends: AS_JPEG });
    const { find, pressCall, readTexts, resize } = await mountPane($);
    await pressCall("read");
    const image = await find({ type: "Image" });

    expect(image?.props["source"]).toEqual({ png: PICTURE });
    expect(await readTexts()).toContain("2736×1308 · 1 KB");

    world.files.delete(SCREENSHOT);
    await resize({ columns: 60 });

    expect(await find({ type: "Image" })).toBeDefined();
  });

  test("draws no PNG file that has changed since", async ($, on) => {
    const world = createWorld(on);
    world.files.set(SCREENSHOT, `${atob(PICTURE)}, another one`);
    await startCall($, world, "read", READ_SCREENSHOT, { sends: AS_JPEG });
    const { find, pressCall, readTexts } = await mountPane($);
    await pressCall("read");

    expect(await find({ type: "Image" })).toBeUndefined();
    expect(await readTexts()).toContain("wide.png · 2736×1308 · 1 KB");
  });

  test("describes a PNG file that is gone", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "read", READ_SCREENSHOT, { sends: AS_JPEG });
    const { pressCall, readTexts } = await mountPane($);
    await pressCall("read");

    expect(await readTexts()).toContain("wide.png · 2736×1308 · 1 KB");
  });

  test("shows what a command has printed so far", async ($, on) => {
    const world = createWorld(on);
    world.files.set(`${OUTPUTS}/earlier.output`, "from another command");
    await startCall($, world, "test", TEST, {
      runSeconds: LONG_RUN,
      sends: TESTED,
    });
    const { pressCall, readTexts } = await mountPane($);
    await pressCall("test");

    expect(await readTexts()).toContain(EXPLAINED_LATER);

    world.files.set(`${OUTPUTS}/now.output`, "");
    await world.clock.advance(SECOND);

    expect(await readTexts()).toContain("No output yet");

    world.files.set(`${OUTPUTS}/now.output`, "1 passed so far");
    await world.clock.advance(SECOND);

    expect(await readTexts()).toContain("1 passed so far");

    await finishCalls(world);
  });

  test("shows the end of what a command has printed so far", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "test", TEST, {
      runSeconds: LONG_RUN,
      sends: TESTED,
    });
    const printed = `${"earlier\n".repeat(5000)}newest`;
    world.files.set(`${OUTPUTS}/now.output`, printed);
    const { pressCall, readTexts } = await mountPane($);
    await pressCall("test");
    const texts = await readTexts();

    expect(texts.some((text) => text.endsWith("newest"))).toBe(true);

    await finishCalls(world);
  });

  test("shows what the next command prints once one is over", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "one", TEST, { sends: TESTED });
    await startCall($, world, "two", TEST, {
      runSeconds: LONG_RUN,
      sends: TESTED,
    });
    world.files.set(`${OUTPUTS}/now.output`, "from two");
    const { pressCall, readTexts } = await mountPane($);
    await pressCall("two");

    expect(await readTexts()).toContain("from two");

    await finishCalls(world);
  });

  test("shows no output when two files could have it", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "test", TEST, {
      runSeconds: LONG_RUN,
      sends: TESTED,
    });
    world.files.set(`${OUTPUTS}/one.output`, "whose is this?");
    world.files.set(`${OUTPUTS}/two.output`, "and this?");
    const { pressCall, readTexts } = await mountPane($);
    await pressCall("test");

    expect(await readTexts()).toContain(EXPLAINED_LATER);

    await finishCalls(world);
  });

  test("shows the end of a large output, which its result doesn't have", async ($, on) => {
    const world = createWorld(on);
    world.files.set("/results/b1.txt", `${"earlier\n".repeat(5000)}newest`);
    await startCall($, world, "test", TEST, {
      sends: {
        result: {
          persistedOutputPath: "/results/b1.txt",
          persistedOutputSize: 40_006,
          stderr: "",
          stdout: "earlier\n".repeat(3000),
        },
        text: PRINTED_TOO_MUCH,
      },
    });
    const { pressCall, readTexts, resize } = await mountPane($);
    await pressCall("test");
    const texts = await readTexts();

    expect(texts).toContain("… earlier output");
    expect(texts.some((text) => text.endsWith("earlier\nnewest"))).toBe(true);

    world.files.delete("/results/b1.txt");
    await resize({ columns: 60 });

    expect(await readTexts()).toContain(texts.at(-1));
  });

  test("is drawn with a control character in its input", async ($, on) => {
    const world = createWorld(on);
    const [query, path] = ["a\u0007b", `${ROOT}/a\u0007b.png`];
    const image = { file: { base64: "", originalSize: 0 }, type: "image" };
    const search = { query, mode: "standard", tool: "WebSearch" } as const;
    const picture: Input = { file_path: path, tool: "Read" };

    const edit: Input = {
      file_path: path,
      new_string: "",
      old_string: "",
      tool: "Edit",
    };

    await startCall($, world, "search", search, {
      sends: succeed({ results: [] }),
    });
    await startCall($, world, "picture", picture, { sends: succeed(image) });
    await startCall($, world, "edit", edit, { sends: EDITED });
    const { pressCall, readRow } = await mountPane($);

    await pressCall("search");

    expect(await readRow("search")).toContain("ab");

    await pressCall("picture");

    expect(await readRow("picture")).toContain("ab.png");

    await pressCall("edit");

    expect(await readRow("edit")).toContain("ab.png");
  });

  test("leaves room for the calls below it", async ($, on) => {
    const world = createWorld(on);
    const line = "word ".repeat(30_000);
    const stdout = `${line}\n`.repeat(250);

    const page: Input = {
      prompt: "Sum it up.",
      tool: "WebFetch",
      url: "https://a.b",
    };

    await startCall($, world, "output", TEST, {
      sends: succeed({ stdout, stderr: "" }),
    });
    await startCall($, world, "page", page, {
      sends: succeed({ code: 200, result: line }),
    });
    await startCall($, world, "next", EDIT, { sends: EDITED });
    const { pressCall, readRow } = await mountPane($);

    await pressCall("output");

    expect(await readRow("next")).toBe("✓ Edit src/cart/total.ts +1 −1");

    await pressCall("page");

    expect(await readRow("next")).toBe("✓ Edit src/cart/total.ts +1 −1");
  });
});

describe("a call that this session can't look up", () => {
  test("says that a compaction may have taken it", async ($, on) => {
    const world = createWorld(on);
    world.saved = [SAVED];
    const terminal = await mountPane($);
    await terminal.pressCall("saved");

    expect(await terminal.readTexts()).toContain(
      "What this call did can't be read anymore. Most likely, Claude Code has compacted the conversation since."
    );
  });

  test("says that a subagent of another session made it", async ($, on) => {
    const world = createWorld(on);
    world.saved = [{ ...SAVED, agent: { id: "a", task: "Fix the total" } }];
    const { pressCall, readTexts } = await mountPane($);
    await pressCall("saved");

    expect(await readTexts()).toContain(
      "This session can't read what this subagent did. A forked session has only the list."
    );
  });
});

type Emptied = {
  readonly input: Input;
  readonly result: SessionMessage["toolUses"][number]["result"];
  readonly text: string;
};

const expandEmptied = async (
  $: Engine,
  world: World,
  { input, result, text }: Emptied
) => {
  const { tool, ...rest } = input;
  world.saved = [{ ...SAVED, tool }];
  world.conversation = [
    { result, text, tool, input: rest, tool_use_id: "saved" },
  ];
  const pane = await mountPane($);
  await pane.pressCall("saved");

  return pane;
};

describe("an older call behind an app, where its result is saved without the text", () => {
  const LARGE = {
    input: TEST,
    result: {
      persistedOutputPath: "/results/b1.txt",
      persistedOutputSize: 40_006,
      stderr: "",
      stdout: "",
    },
    text: PRINTED_TOO_MUCH,
  };

  test("shows what a command printed", async ($, on) => {
    const { readTexts } = await expandEmptied($, createWorld(on), {
      input: TEST,
      result: { stderr: "", stdout: "" },
      text: "2 passed",
    });

    expect(await readTexts()).toContain("2 passed");
    expect(await readTexts()).not.toContain("No output");
  });

  test("shows the end of a large output", async ($, on) => {
    const world = createWorld(on);
    world.files.set("/results/b1.txt", `${"earlier\n".repeat(5000)}newest`);
    const { readTexts } = await expandEmptied($, world, LARGE);
    const texts = await readTexts();

    expect(texts.some((text) => text.endsWith("earlier\nnewest"))).toBe(true);
    expect(texts).toContain("… earlier output");
  });

  test("shows the start of a large output whose file is gone", async ($, on) => {
    const { readTexts } = await expandEmptied($, createWorld(on), LARGE);

    expect(await readTexts()).toContain("earlier\n… The rest can't be read.");
  });

  test("shows the lines of a file", async ($, on) => {
    const { find } = await expandEmptied($, createWorld(on), {
      input: { file_path: TOTAL, tool: "Read" },
      result: { file: { content: "", startLine: 7 }, type: "text" },
      text: "7\tconst sum = 1;\n8\treturn sum;",
    });

    const code = await find({ type: "Code" });

    expect(code?.props["source"]).toBe("const sum = 1;\nreturn sum;");
    expect(code?.props["startLine"]).toBe(7);
  });

  test("draws a PNG file", async ($, on) => {
    const world = createWorld(on);
    world.files.set(SCREENSHOT, atob(PICTURE));

    const { find } = await expandEmptied($, world, {
      input: READ_SCREENSHOT,
      result: {
        file: {
          base64: "",
          dimensions: { originalHeight: 720, originalWidth: 1280 },
          originalSize: atob(PICTURE).length,
          type: "image/png",
        },
        type: "image",
      },
      text: "",
    });

    const image = await find({ type: "Image" });

    expect(image?.props["source"]).toEqual({ png: PICTURE });
  });
});

describe("the calls of subagents", () => {
  const FIX = "Fix the cart total";
  const CHECK = "Check the tests";

  const startMixed = async ($: Engine, on: On) => {
    const world = createWorld(on);
    world.tasks.set("a", FIX).set("b", CHECK);
    const sends = { sends: EDITED };
    await startCall($, world, "claude-1", EDIT, sends);
    await startCall($, world, "a-1", { ...EDIT, agentId: "a" }, sends);
    await startCall($, world, "b-1", { ...EDIT, agentId: "b" }, sends);
    await startCall($, world, "b-2", { ...EDIT, agentId: "b" }, sends);
    await startCall($, world, "claude-2", EDIT, sends);

    return world;
  };

  test("come below the task, and Claude's own below its name", async ($, on) => {
    await startMixed($, on);
    const { readCallers } = await mountPane($);

    expect(await readCallers()).toEqual([`↳ ${FIX}`, `↳ ${CHECK}`, "Claude"]);
  });

  test("have the task right above them when they are expanded", async ($, on) => {
    await startMixed($, on);
    const { pressCall, readCallers } = await mountPane($);
    await pressCall("b-2");

    expect(await readCallers()).toEqual([
      `↳ ${FIX}`,
      `↳ ${CHECK}`,
      `↳ ${CHECK}`,
      "Claude",
    ]);
  });

  test("have nothing before their button in VS Code, which draws it as text then", async ($, on) => {
    await startMixed($, on);
    const vscode = await mountPane($, { surface: "vscode" });
    const collapsed = await vscode.find({ key: "entry-a-1" });
    await vscode.pressCall("b-2");
    const expanded = await vscode.find({ key: "expanded-entry-b-2" });

    expect(collapsed?.text).not.toContain(FIX);
    expect(expanded?.text).not.toContain(CHECK);
    expect(await vscode.readCallers()).toContain(`↳ ${CHECK}`);
  });

  test("keep the task after the subagent is gone", async ($, on) => {
    const world = await startMixed($, on);
    world.tasks.clear();
    const { readCallers } = await mountPane($);

    expect(await readCallers()).toContain(`↳ ${FIX}`);
  });

  test("lead to the subagent, and back", async ($, on) => {
    const world = await startMixed($, on);

    const { pressCall, pressConversation, readConversation, resize } =
      await mountPane($);

    await pressCall("a-1");

    expect(await readConversation()).toBe("Open subagent →");

    await pressConversation();

    expect(world.viewedId).toBe("a");

    await resize({ viewedId: "a" });

    expect(await readConversation()).toBe("← Back to Claude");

    await pressConversation();

    expect(world.viewedId).toBeNull();
  });

  test("lead nowhere once the subagent is gone", async ($, on) => {
    const world = await startMixed($, on);

    const { pressCall, pressConversation, readConversation, resize } =
      await mountPane($);

    await pressCall("a-1");
    world.tasks.clear();
    await pressConversation();

    expect(world.toasts).toEqual([
      "Claude Code can't open that conversation right now.",
    ]);

    await resize({});

    expect(await readConversation()).toBeUndefined();
  });

  for (const id of ["b-1", "claude-1"]) {
    test(`lead back from another subagent, as ${id} does`, async ($, on) => {
      const world = await startMixed($, on);
      world.tasks.delete("b");
      world.viewedId = "a";

      const { pressCall, pressConversation, readConversation, resize } =
        await mountPane($, { viewedId: "a" });

      await pressCall(id);

      expect(await readConversation()).toBe("← Back to Claude");

      await pressConversation();

      expect(world.viewedId).toBeNull();

      await resize({ viewedId: null });

      expect(await readConversation()).toBeUndefined();
    });
  }

  test("are told apart when Claude Code knows no task", async ($, on) => {
    const world = createWorld(on);
    await startCall(
      $,
      world,
      "a-1",
      { ...EDIT, agentId: "a" },
      { sends: EDITED }
    );
    const { readCallers } = await mountPane($);

    expect(await readCallers()).toEqual(["↳ Subagent"]);
  });
});

describe("the layout", () => {
  test("is a card for each call, colored when it needs attention", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    await startCall($, world, "test", TEST, { sends: TEST_FAILED });
    const { listEdges } = await mountPane($);
    const [_frame, ...cards] = await listEdges();

    expect(cards).toEqual(["subtle", "error"]);
  });

  test(
    "is a row for each call when the setting says so, and a card for the expanded one",
    { options: { layout: "rows" } },
    async ($, on) => {
      const world = createWorld(on);
      await startCall($, world, "edit", EDIT, { sends: EDITED });
      const { listEdges, pressCall, readRow } = await mountPane($);

      expect(await listEdges()).toHaveLength(1);
      expect(await readRow("edit")).toBe("✓ Edit src/cart/total.ts +1 −1");

      await pressCall("edit");

      expect(await listEdges()).toHaveLength(2);
    }
  );

  test("is changed in /config when the person asks /timeline for another", async ($, on) => {
    const world = createWorld(on);

    expect(await runTimeline($, "rows")).toEqual({});
    expect(world.changedSettings).toEqual([
      { key: "call-timeline.layout", value: "rows" },
    ]);
    expect(world.openings).toEqual([{ hasFocus: true }]);
  });

  test("says why when it can't be changed", async ($, on) => {
    const world = createWorld(on);
    world.isSettingLocked = true;
    const { text } = await runTimeline($, "rows");

    expect(text).toBe(
      "The layout can't be changed: Your organization manages it."
    );
  });

  test("stays as it is when there is none with that name", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    const { listEdges } = await mountPane($);
    const { text } = await runTimeline($, "nonsense");

    expect(text).toMatch(
      /^The timeline has no layout "nonsense"\. It has: .*\bcards\b/u
    );
    expect(world.openings).toEqual([]);
    expect(await listEdges()).toHaveLength(2);
  });
});

describe("a call that runs while a setting changes, which reloads the mod", () => {
  const RUNNING = { input: TEST, tool: "Bash", tool_use_id: "saved" };

  const reload = (on: On, ms: number | null = null) => {
    const world = createWorld(on);
    const earlier = `${OUTPUTS}/earlier.output`;
    world.files.set(earlier, "from another command");
    world.flights = [
      {
        agentId: null,
        earlierFiles: [earlier],
        id: "saved",
        isRunningCommand: true,
      },
    ];
    world.saved = [
      { ...SAVED, phase: { ms, kind: "running", since: 995_000 } },
    ];
    world.conversation = [RUNNING];

    return world;
  };

  test("still runs, and its time goes on", async ($, on) => {
    const world = reload(on);
    const { readRow } = await mountPane($);

    expect(await readRow("saved")).toMatch(/^. Bash npm test ━* ?5\.0s$/u);

    await world.clock.advance(2 * SECOND);

    expect(await readRow("saved")).toMatch(/^. Bash npm test ━* ?7\.0s$/u);
  });

  test("shows no output of another command once it is over", async ($, on) => {
    const world = reload(on, 5000);
    world.files.set(`${OUTPUTS}/now.output`, "from another command");
    const { pressCall, readTexts } = await mountPane($);
    await pressCall("saved");

    expect(await readTexts()).toContain(EXPLAINED_LATER);
  });

  test("still shows what it has printed so far", async ($, on) => {
    const world = reload(on);
    world.files.set(`${OUTPUTS}/now.output`, "1 passed so far");
    const { pressCall, readTexts } = await mountPane($);
    await pressCall("saved");

    expect(await readTexts()).toContain("1 passed so far");

    world.files.set(`${OUTPUTS}/now.output`, "2 passed so far");
    await world.clock.advance(SECOND);

    expect(await readTexts()).toContain("2 passed so far");
  });

  test("shows its result once the conversation has it", async ($, on) => {
    const world = reload(on);
    const { find, pressCall } = await mountPane($);
    await pressCall("saved");

    expect(await find({ text: "2 passed" })).toBeUndefined();

    world.conversation = [{ ...RUNNING, ...TESTED }];
    await world.clock.advance(SECOND);

    expect(await find({ text: "2 passed" })).toBeDefined();
  });
});

describe("a small pane", () => {
  test("drops the bar, then the fact, then the duration", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    await startCall($, world, "test", TEST, { runSeconds: 5, sends: TESTED });
    await world.clock.advance(5 * SECOND);
    const { readRow, resize } = await mountPane($, { columns: 71 });

    expect(await readRow("edit")).toBe("✓ Edit src/cart/total.ts +1 −1");
    expect(await readRow("test")).toBe("✓ Bash npm test ━━━━━━ 5.0s");

    await resize({ columns: 46 });

    expect(await readRow("edit")).toBe("✓ Edit src/cart/total.ts +1 −1");
    expect(await readRow("test")).toBe("✓ Bash npm test 5.0s");

    await resize({ columns: 39 });

    expect(await readRow("edit")).toBe("✓ Edit src/cart/total.ts");
    expect(await readRow("test")).toBe("✓ Bash npm test 5.0s");

    await resize({ columns: 32 });

    expect(await readRow("test")).toBe("✓ Bash npm test");
  });

  test("lists rows where there is no room for two cards", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    const { listEdges, resize } = await mountPane($, { rows: 13 });

    expect(await listEdges()).toEqual([FRAME, "subtle"]);

    await resize({ rows: 12 });

    expect(await listEdges()).toEqual([FRAME]);
  });

  test("counts the lines with tasks as part of the cards", async ($, on) => {
    const world = createWorld(on);
    await startCall(
      $,
      world,
      "edit",
      { ...EDIT, agentId: "a" },
      { sends: EDITED }
    );
    const { listEdges, resize } = await mountPane($, { rows: 15 });

    expect(await listEdges()).toEqual([FRAME, "subtle"]);

    await resize({ rows: 14 });

    expect(await listEdges()).toEqual([FRAME]);
  });

  test("has no frame where Claude Code draws one", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "test", TEST, { sends: TEST_FAILED });
    const inline = await mountPane($, { placement: "inline" });
    const desktop = await mountPane($, { surface: "desktop" });

    expect(await inline.listEdges()).toEqual(["error"]);
    expect(await desktop.listEdges()).toEqual(["error"]);
  });

  test("shows the whole path of an expanded call", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    const { findPath, pressCall } = await mountPane($, { columns: 32 });

    expect(await findPath("src/cart/total.ts")).toMatchObject({
      wrap: "truncate-start",
    });

    await pressCall("edit");

    expect(await findPath("src/cart/total.ts")).toMatchObject({ wrap: "wrap" });
  });
});

describe("the apps", () => {
  test("write the name of a file before its folder, which they may cut", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    const { findPath, pressCall } = await mountPane($, { surface: "desktop" });

    expect(await findPath("total.ts  src/cart/")).toMatchObject({
      wrap: "truncate-end",
    });

    await pressCall("edit");

    expect(await findPath("src/cart/total.ts")).toMatchObject({ wrap: "wrap" });
  });

  test("give a tall picture a box of its own shape", async ($, on) => {
    const world = createWorld(on);

    const phone = succeed({
      file: {
        base64: PICTURE,
        dimensions: { originalHeight: 2556, originalWidth: 1179 },
        originalSize: 86_016,
        type: "image/png",
      },
      type: "image",
    });

    await startCall($, world, "read", READ_SCREENSHOT, { sends: phone });
    const { find, pressCall } = await mountPane($, { surface: "desktop" });
    await pressCall("read");
    const image = await find({ type: "Image" });

    expect(image?.props).toMatchObject({ columns: 22, rows: 20 });
  });

  test("write a folder that a call is about as it is", async ($, on) => {
    const world = createWorld(on);
    await startCall(
      $,
      world,
      "folder",
      { file_path: `${ROOT}/src/cart/`, tool: "Read" },
      { sends: succeed({}) }
    );
    const { readTexts } = await mountPane($, { surface: "desktop" });

    expect(await readTexts()).toContain("src/cart/");
  });

  test("color the edge only of a call that needs attention", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    await startCall($, world, "test", TEST, { sends: TEST_FAILED });
    const { listEdges } = await mountPane($, { surface: "desktop" });

    expect(await listEdges()).toEqual(["promptBorder", "error"]);
  });

  test("put what a call is about on a line of its own in a narrow pane", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });

    const { readTexts, resize } = await mountPane($, {
      columns: 50,
      surface: "desktop",
    });

    const readCall = async () => {
      const texts = await readTexts();

      return texts.filter((text) =>
        /^(?:Edit|total\.ts .*|\+1 −1)$/u.test(text)
      );
    };

    expect(await readCall()).toEqual(["Edit", "total.ts  src/cart/", "+1 −1"]);

    await resize({ columns: 49 });

    expect(await readCall()).toEqual(["Edit", "+1 −1", "total.ts  src/cart/"]);
  });

  test("say whose a tool is where there is room for that", async ($, on) => {
    const world = createWorld(on);
    const sends = { sends: succeed({}) };
    const search: Input = { query: "cart", tool: "mcp__github__search_issues" };
    await startCall($, world, "search", search, sends);
    const { readTexts, resize } = await mountPane($, { surface: "desktop" });

    expect(await readTexts()).toContain("search_issues");

    await resize({ columns: 49 });

    expect(await readTexts()).toContain("search_issues (github)");
  });

  test("say below a call why it failed", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "test", TEST, { sends: TEST_FAILED });
    const { readTexts } = await mountPane($, { surface: "desktop" });

    expect(await readTexts()).toContain(
      "AssertionError: expected 90, received 110"
    );
  });

  test("line up the columns of all calls in a wide pane", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    await startCall(
      $,
      world,
      "notebook",
      {
        new_source: "",
        notebook_path: `${ROOT}/plan.ipynb`,
        tool: "NotebookEdit",
      },
      { sends: TEST_FAILED }
    );
    await startCall($, world, "test", TEST, {
      runSeconds: 4,
      sends: TEST_FAILED,
    });
    await finishCalls(world);

    const { findBox, listBars, resize } = await mountPane($, {
      columns: 80,
      surface: "desktop",
    });

    expect(await findBox("Edit")).toMatchObject({ width: 12 });
    expect(await findBox("total.ts  src/cart/")).toMatchObject({
      flexGrow: 1,
      minWidth: 0,
      width: 0,
    });
    expect(await findBox("+1 −1")).toMatchObject({ minWidth: 6 });
    expect(await listBars()).toEqual([6]);

    await resize({ columns: 79 });

    expect(await findBox("Edit")).toMatchObject({ width: 12 });
    expect(await findBox("+1 −1")).toMatchObject({ minWidth: 0 });
    expect(await listBars()).toEqual([]);
  });

  test("leave no empty line between cards in VS Code, which draws only their text", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    await startCall($, world, "test", TEST, { sends: TEST_FAILED });
    const { findList } = await mountPane($, { surface: "vscode" });

    expect(await findList()).toMatchObject({ rowGap: 0 });
  });

  test("get each call as one line of text too", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    await startCall($, world, "test", TEST, { sends: TEST_FAILED });

    const labels = await Promise.all(
      (["desktop", "vscode", "mobile"] as const).map(async (surface) => {
        const { find } = await mountPane($, { surface });
        const edited = await find({ key: "call-edit" });
        const failed = await find({ key: "call-test" });

        return [edited?.props["label"], failed?.props["label"]];
      })
    );

    const lines = [
      "✓ Edit src/cart/total.ts +1 −1",
      "✗ Bash npm test exit 1 AssertionError: expected 90, received 110",
    ];

    expect(labels).toEqual([lines, lines, lines]);
  });

  test("draw what a command printed as code that fills the card, to copy it", async ($, on) => {
    const world = createWorld(on);
    const shown = "diff --git a/a.ts b/a.ts\n@@ -1 +1 @@\n-one\n+two";
    await startCall($, world, "test", TEST, { sends: TEST_FAILED });
    await startCall(
      $,
      world,
      "diff",
      { command: "git diff", tool: "Bash" },
      {
        sends: succeed({ interrupted: false, stderr: "", stdout: shown }),
      }
    );
    const { listCode, pressCall } = await mountPane($, { surface: "desktop" });
    await pressCall("test");

    expect(await listCode()).toEqual([
      { language: "bash", source: expect.stringMatching(/^npm test {50,}$/u) },
      {
        language: "log",
        source: expect.stringMatching(/received 110 {30,}$/u),
      },
    ]);

    await pressCall("diff");

    expect(await listCode()).toEqual([
      { language: "bash", source: expect.stringMatching(/^git diff +$/u) },
      { language: "diff", source: shown },
    ]);
  });

  test("lead from an expanded call to its subagent", async ($, on) => {
    const world = createWorld(on);
    world.tasks.set("a", "Fix the cart total");
    await startCall(
      $,
      world,
      "edit",
      { ...EDIT, agentId: "a" },
      { sends: EDITED }
    );

    const { pressCall, pressConversation, readConversation } = await mountPane(
      $,
      { surface: "desktop" }
    );

    await pressCall("edit");

    expect(await readConversation()).toBe("Open subagent →");

    await pressConversation();

    expect(world.viewedId).toBe("a");
  });

  test(
    "draw an edge only around an expanded row",
    { options: { layout: "rows" } },
    async ($, on) => {
      const world = createWorld(on);
      await startCall($, world, "edit", EDIT, { sends: EDITED });
      await startCall($, world, "test", TEST, { sends: TEST_FAILED });

      const { listEdges, pressCall } = await mountPane($, {
        surface: "desktop",
      });

      expect(await listEdges()).toEqual([]);

      await pressCall("test");

      expect(await listEdges()).toEqual(["error"]);
    }
  );
});

describe("the pane", () => {
  test("counts the calls that may need the person before the others", async ($, on) => {
    const world = createWorld(on);
    const waits = { sends: TESTED, waitSeconds: LONG_RUN };
    const runs = { runSeconds: LONG_RUN, sends: TESTED };
    const refusal = { refusal: "Not on this branch.", sends: TESTED };
    await startCall($, world, "failed", TEST, { sends: TEST_FAILED });
    await startCall($, world, "denied", TEST, refusal);
    await startCall($, world, "runs", TEST, runs);
    await startCall($, world, "waits", TEST, waits);
    const terminal = await mountPane($);
    const desktop = await mountPane($, { surface: "desktop" });

    const counts =
      "0.0s\u00A0· 1\u00A0waiting\u00A0· 1\u00A0running\u00A0· 1\u00A0failed\u00A0· 1\u00A0denied";

    expect(await terminal.findPath(counts)).toMatchObject({
      wrap: "truncate-end",
    });
    expect(await desktop.findPath(counts)).toMatchObject({ wrap: "wrap" });

    await finishCalls(world);
  });

  for (const surface of ["terminal", "desktop", "vscode"] as const) {
    test(`keeps the filter whole beside long totals in ${surface}`, async ($, on) => {
      createWorld(on);
      const { listBoxes } = await mountPane($, { surface });
      const boxes = await listBoxes();

      const header = boxes.findIndex(
        ({ alignItems }) => alignItems === "center"
      );

      expect(boxes[header + 1]).toEqual({ flexShrink: 0 });
    });
  }

  test("lists only the calls that the filter lets through", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    await startCall($, world, "test", TEST, { sends: TEST_FAILED });
    const { choose, readRow } = await mountPane($);
    await choose("failed");

    expect(await readRow("edit")).toBeNull();
    expect(await readRow("test")).not.toBeNull();
  });

  test("opens by itself where it fits beside the conversation", async ($, on) => {
    const world = createWorld(on);
    await drawPrompt($, true);
    await startCall($, world, "one", EDIT, { sends: EDITED });
    await startCall($, world, "two", EDIT, { sends: EDITED });

    expect(world.openings).toEqual([{ hasFocus: false }]);
  });

  test("doesn't open by itself where it would cover the conversation", async ($, on) => {
    const world = createWorld(on);
    await drawPrompt($, false);
    await startCall($, world, "edit", EDIT, { sends: EDITED });

    expect(world.openings).toEqual([]);
  });

  test("stays closed after the person closed it, until /timeline", async ($, on) => {
    const world = createWorld(on);
    world.isDismissed = true;
    await drawPrompt($, true);
    await startCall($, world, "one", EDIT, { sends: EDITED });
    await clearConversation($);
    await startCall($, world, "two", EDIT, { sends: EDITED });

    expect(world.openings).toEqual([]);

    await runTimeline($);

    expect(world.openings).toEqual([{ hasFocus: true }]);
    expect(world.isDismissed).toBe(false);
  });

  test("says so when it can't be shown", async ($, on) => {
    const world = createWorld(on);
    world.isPlaced = false;
    const { text } = await runTimeline($);

    expect(text).toBe("The timeline can't be shown: no-surface");
  });

  test(
    "opens only on /timeline when the setting is off",
    { options: { autoOpen: false } },
    async ($, on) => {
      const world = createWorld(on);
      await drawPrompt($, true);
      await startCall($, world, "edit", EDIT, { sends: EDITED });

      expect(world.openings).toEqual([]);
    }
  );
});

test("Claude gets the result as the tool sent it", async ($, on) => {
  const { answers } = createWorld(on);
  answers.set("edit", { sends: EDITED });

  expect(await $.tool.call({ ...EDIT, tool_use_id: "edit" })).toEqual(EDITED);
});
