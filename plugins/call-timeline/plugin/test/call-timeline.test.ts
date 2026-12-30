import type {
  On,
  PluginState,
  RenderSurface,
  ToolCallResult,
  ToolResultOf,
} from "claude-code";
import { describe, expect, mock, test } from "claude-code/testing";
import type { Engine, MockClock } from "claude-code/testing";

const PANE = "call-timeline";
const ROOT = "/shop";
const TOTAL = `${ROOT}/src/cart/total.ts`;
const TEMPORARY = "/temporary";
const OUTPUTS = `${TEMPORARY}/claude-501/-shop/session-1/tasks`;
const SECOND = 1000;

const PICTURE =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";

const FRAME = "subtle";

const nothing = (value?: never) => ({ value });

type Input = Parameters<Engine["tool"]["call"]>[0];

type Answer = {
  readonly refusal?: string;
  readonly runSeconds?: number;
  readonly sends: ToolCallResult;
  readonly waitSeconds?: number;
};

const succeed = (result: ToolResultOf<string>) =>
  ({ result, text: "ok" }) satisfies ToolCallResult;

const fail = (text: string) =>
  ({ isError: true, result: `Error: ${text}`, text }) satisfies ToolCallResult;

const EDIT: Input = {
  file_path: TOTAL,
  new_string: "sum - off",
  old_string: "sum + off",
  tool: "Edit",
};

const EDITED = succeed({
  structuredPatch: [
    {
      lines: [" const sum = 1;", "-return sum + off;", "+return sum - off;"],
      newLines: 2,
      newStart: 4,
      oldLines: 2,
      oldStart: 4,
    },
  ],
});

const TEST: Input = { command: "npm test", tool: "Bash" };
const TESTED = succeed({ stderr: "", stdout: "2 passed" });

const TEST_FAILED = fail(
  "Exit code 1\n\n> shop@1.0.0 test\n> vitest\n\nAssertionError: expected 90, received 110\n"
);

type World = {
  readonly answers: Map<string, Answer>;
  readonly clock: MockClock;
  readonly files: Map<string, string>;
  isDismissed: boolean;
  isPlaced: boolean;
  readonly openings: { readonly hasFocus: boolean }[];
  readonly panes: Set<string>;
  saved: PluginState["call-timeline"]["calls"] | null;
};

const answerSession = (on: On, world: World) => {
  mock.env(on, { CLAUDE_CODE_TMPDIR: TEMPORARY });
  mock.store(on);
  on("session.start", (_$, { cwd }) => ({ cwd }));
  on("session.id", () => ({ value: "session-1" }));
  on("session.root", () => ({ value: ROOT }));
  on("session.messages", () => ({ value: [] }));
  on("command.register", (_$, { name }) => ({ value: { command: name } }));
  on("state.get", { key: "calls", plugin: PANE }, async (_$, event, next) =>
    world.saved === null
      ? await next(event)
      : { value: { value: world.saved, version: 1 } }
  );
  on("state.get", { key: "isDismissed", plugin: PANE }, () => ({
    value: { value: world.isDismissed, version: 1 },
  }));
  on("state.set", { key: "isDismissed", plugin: PANE }, (_$, { value }) => {
    world.isDismissed = value;

    return { value: { isSet: true, version: 1 } };
  });
};

const answerPane = (on: On, world: World) => {
  on("ui.open", (_$, { focus = false, id }) => {
    world.openings.push({ hasFocus: focus });
    world.panes.add(id);

    return {
      value: world.isPlaced
        ? { isPlaced: true }
        : { isPlaced: false, reason: "no-surface" },
    };
  });
  on("ui.panes", () => ({
    value: [...world.panes].map((id) => ({
      id,
      isFocused: false,
      isPlaced: true,
      isShown: true,
      title: "Timeline",
    })),
  }));
  on("ui.toast", () => nothing());
};

const answerFiles = (on: On, { files }: World) => {
  on("fs.list", (_$, { path }) => {
    const names = [...files.keys()].flatMap((file) =>
      file.startsWith(`${path}/`)
        ? (file.slice(path.length + 1).split("/")[0] ?? [])
        : []
    );

    return {
      value: [...new Set(names)].map((name) => {
        const text = files.get(`${path}/${name}`);

        return {
          name,
          isLink: false,
          kind: text === undefined ? "dir" : "file",
          mtimeMs: 0,
          size: text?.length ?? 0,
        };
      }),
    };
  });
  on("fs.read", (_$, { path }) => ({ value: files.get(path) ?? "" }));
};

const readAnswer = (
  { answers }: World,
  { tool_use_id: id = "" }: { readonly tool_use_id?: string }
) => {
  const answer = answers.get(id);

  if (answer === undefined) {
    throw new Error(`The test gives no answer for the call ${id}.`);
  }

  return answer;
};

const createWorld = (on: On) => {
  const world: World = {
    answers: new Map(),
    clock: mock.clock(on, { now: 1_000_000 }),
    files: new Map(),
    isDismissed: false,
    isPlaced: true,
    openings: [],
    panes: new Set(),
    saved: null,
  };

  answerSession(on, world);
  answerPane(on, world);
  answerFiles(on, world);

  on("tool.check", async (_$, event) => {
    const { refusal, waitSeconds = 0 } = readAnswer(world, event);

    if (waitSeconds > 0) {
      await world.clock.sleep(waitSeconds * SECOND);
    }

    return refusal === undefined
      ? { decision: "allow" }
      : { decision: "deny", reason: refusal };
  });
  on("tool.call", async (_$, event) => {
    const { runSeconds = 0, sends } = readAnswer(world, event);

    if (runSeconds > 0) {
      await world.clock.sleep(runSeconds * SECOND);
    }

    return sends;
  });

  return world;
};

const startCall = async (
  $: Engine,
  { answers, clock }: World,
  id: string,
  input: Input,
  answer: Answer
) => {
  answers.set(id, answer);
  void $.tool.call({ ...input, tool_use_id: id });
  await clock.settle();
};

type Room = {
  readonly columns: number;
  readonly placement: "dock" | "inline";
  readonly rows: number;
};

const describePane = ({
  columns = 80,
  placement = "dock",
  rows = 30,
}: Partial<Room>) => ({
  placement,
  bodyColumns: columns,
  isFocused: true,
  scroll: { bodyRows: rows, offset: 0 },
  title: "Timeline",
  view: {},
});

const mountPane = async (
  $: Engine,
  {
    surface = "terminal",
    ...room
  }: Partial<Room & { surface: RenderSurface }> = {}
) => {
  const pane = await $.ui.mount({
    component: "Pane",
    plugin: PANE,
    props: describePane(room),
    requestId: PANE,
    surface,
  });

  const findKey = async (id: string) => {
    const expanded = await pane.find({ key: `expanded-${id}` });

    return expanded === undefined ? `call-${id}` : `expanded-${id}`;
  };

  return {
    choose: async (value: string) => {
      await pane.select({ key: "filter", value });
    },
    find: pane.find,
    findPath: async (path: string) => {
      const texts = await pane.findAll({ type: "Text" });

      return texts.find(({ text }) => text === path)?.props;
    },
    listEdges: async () => {
      const boxes = await pane.findAll({ type: "Box" });

      return boxes.flatMap(({ props }) => props["borderColor"] ?? []);
    },
    pressCall: async (id: string) => {
      await pane.press({ key: await findKey(id) });
    },
    readRow: async (id: string) => {
      const row = await pane.find({ key: await findKey(id) });

      return row?.text ?? null;
    },
    resize: async (resized: Partial<Room>) => {
      await pane.redraw(describePane(resized));
    },
    readTexts: async () => {
      const texts = await pane.findAll({ type: "Text" });

      return texts.map(({ text }) => text);
    },
  };
};

const drawPrompt = async ($: Engine, isFullscreen: boolean) => {
  await $.ui.mount({
    component: "AbovePrompt",
    plugin: PANE,
    props: {
      bodyColumns: 160,
      hasSurvey: false,
      isCollapsed: false,
      isWorking: false,
      maxRows: 20,
      scroll: { bodyRows: 20, offset: 0 },
      view: {},
    },
    surface: "terminal",
    viewport: { isFullscreen, columns: 160, rows: 40 },
  });
};

const runTimeline = async ($: Engine, args = "") =>
  await $.command.run({
    args,
    command: "timeline",
    origin: { kind: "composer" },
    presentation: { columns: 160, isFullscreen: true },
  });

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

  test("ends a call that an earlier session left running", async ($, on) => {
    const world = createWorld(on);

    world.saved = {
      // oxlint-disable-next-line anti-slop/no-shape-in-symbol-names -- Claude Code's own name for it.
      shape: "calls-1",
      value: [
        {
          agentId: null,
          id: "old",
          phase: { kind: "running", since: 0 },
          subject: { kind: "text", text: "npm test" },
          tool: "Bash",
        },
      ],
    };

    const { readRow } = await mountPane($);

    expect(await readRow("old")).toBe("■ Bash npm test");
  });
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

  test("shows a picture, with its facts in words", async ($, on) => {
    const world = createWorld(on);

    const input: Input = {
      file_path: `${ROOT}/checkout.png`,
      tool: "Read",
    };

    const sends = succeed({
      file: {
        base64: PICTURE,
        dimensions: { originalHeight: 720, originalWidth: 1280 },
        originalSize: 86_016,
        type: "image/png",
      },
      type: "image",
    });

    await startCall($, world, "read", input, { sends });
    const { find, pressCall } = await mountPane($);
    await pressCall("read");
    const image = await find({ type: "Image" });

    expect(image?.props["alt"]).toBe("checkout.png · 1280×720 · 84 KB");
  });

  test("shows what a command has printed so far", async ($, on) => {
    const world = createWorld(on);
    world.files.set(`${OUTPUTS}/earlier.output`, "from another command");
    await startCall($, world, "test", TEST, { runSeconds: 60, sends: TESTED });
    const { pressCall, readTexts } = await mountPane($);
    await pressCall("test");

    expect(await readTexts()).toContain(
      "The output appears when the command finishes."
    );

    world.files.set(`${OUTPUTS}/now.output`, "1 passed so far");
    await world.clock.advance(SECOND);

    expect(await readTexts()).toContain("1 passed so far");
  });

  test("shows no output that could be another command's", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "one", TEST, { runSeconds: 60, sends: TESTED });
    await startCall($, world, "two", TEST, { runSeconds: 60, sends: TESTED });
    world.files.set(`${OUTPUTS}/now.output`, "whose is this?");
    const { pressCall, readTexts } = await mountPane($);
    await pressCall("one");

    expect(await readTexts()).not.toContain("whose is this?");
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

  test("is rows once the person asks for them, until they ask for cards", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    const { listEdges, pressCall, readRow } = await mountPane($);
    await runTimeline($, "rows");

    expect(await listEdges()).toHaveLength(1);
    expect(await readRow("edit")).toBe("✓ Edit src/cart/total.ts +1 −1");

    await pressCall("edit");

    expect(await listEdges()).toHaveLength(2);

    await pressCall("edit");
    await runTimeline($, "cards");

    expect(await listEdges()).toHaveLength(2);
  });

  test("stays as it is when there is none with that name", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    const { listEdges } = await mountPane($);
    const { text } = await runTimeline($, "grid");

    expect(text).toBe(
      'The timeline has no layout "grid". It has: cards, rows.'
    );
    expect(world.openings).toEqual([]);
    expect(await listEdges()).toHaveLength(2);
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

    expect(await findPath("src/cart/total.ts")).not.toHaveProperty("wrap");
  });
});

describe("the pane", () => {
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
    await startCall($, world, "edit", EDIT, { sends: EDITED });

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

  test("draws in the apps too", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });

    const rows = await Promise.all(
      (["desktop", "vscode", "mobile"] as const).map(async (surface) => {
        const { readRow } = await mountPane($, { surface });

        return await readRow("edit");
      })
    );

    expect(rows).not.toContain(null);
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
