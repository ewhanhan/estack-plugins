import type {
  On,
  PluginState,
  RenderSurface,
  SessionMessage,
  ToolCallResult,
  ToolResultOf,
} from "claude-code";
import { mock } from "claude-code/testing";
import type { Engine, MockClock } from "claude-code/testing";

const PANE = "call-timeline";
export const ROOT = "/shop";
export const TOTAL = `${ROOT}/src/cart/total.ts`;
const TEMPORARY = "/temporary";
export const OUTPUTS = `${TEMPORARY}/claude-501/-shop/session-1/tasks`;
export const SECOND = 1000;

/** How many seconds a call takes that a test wants to see running. */
export const LONG_RUN = 10;

const nothing = (value?: never) => ({ value });

export type Input = Parameters<Engine["tool"]["call"]>[0];

type Flight = PluginState["call-timeline"]["flights"][number];

type SavedCall = NonNullable<
  PluginState["call-timeline"]["calls"]["value"]
>[number];

type Answer = {
  readonly refusal?: string;
  readonly runSeconds?: number;
  readonly sends: ToolCallResult;
  readonly waitSeconds?: number;
};

export const succeed = (result: ToolResultOf<string>) =>
  ({ result, text: "ok" }) satisfies ToolCallResult;

export const fail = (text: string) =>
  ({ isError: true, result: `Error: ${text}`, text }) satisfies ToolCallResult;

export const EDIT: Input = {
  file_path: TOTAL,
  new_string: "sum - off",
  old_string: "sum + off",
  tool: "Edit",
};

export const EDITED = succeed({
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

export const TEST: Input = { command: "npm test", tool: "Bash" };
export const TESTED = succeed({ stderr: "", stdout: "2 passed" });

export const TEST_FAILED = fail(
  "Exit code 1\n\n> shop@1.0.0 test\n> vitest\n\nAssertionError: expected 90, received 110\n"
);

export const SCREENSHOT = `${ROOT}/wide.png`;

export const READ_SCREENSHOT: Input = { file_path: SCREENSHOT, tool: "Read" };

export const EXPLAINED_LATER = "The output appears when the command finishes.";

export const SAVED: SavedCall = {
  agent: null,
  id: "saved",
  phase: { kind: "done", ms: 5, note: "", problem: "" },
  subject: { kind: "text", text: "npm test" },
  tool: "Bash",
};

export type World = {
  /** What the tools got, after the mod passed it on. */
  readonly received: Input[];
  readonly answers: Map<string, Answer>;
  /** What the mod changed in `/config`. */
  readonly changedSettings: { readonly key: string; readonly value: unknown }[];
  readonly clock: MockClock;
  /** What the conversation has of Claude's own calls. */
  conversation: SessionMessage["toolUses"];
  readonly files: Map<string, string>;
  /** The calls that a reload of the mod left running. */
  flights: readonly Flight[] | null;
  isDismissed: boolean;
  isPlaced: boolean;
  isSettingLocked: boolean;
  readonly openings: { readonly hasFocus: boolean }[];
  readonly panes: Set<string>;
  saved: readonly SavedCall[] | null;
  /** What each subagent works on, by its id. */
  readonly tasks: Map<string, string>;
  readonly toasts: string[];
  /** The subagent whose conversation is on screen. Null for the main one. */
  viewedId: string | null;
};

const answerSession = (on: On, world: World) => {
  mock.env(on, { CLAUDE_CODE_TMPDIR: TEMPORARY });
  on("session.start", (_$, { cwd }) => ({ cwd }));
  on("session.load", () => {
    world.isDismissed = false;

    return { skip: "The test kit has no other conversation to load." };
  });
  on("session.id", () => ({ value: "session-1" }));
  on("session.root", () => ({ value: ROOT }));
  on("session.messages", (_$, { agentId }) => ({
    value:
      agentId === undefined
        ? [{ role: "assistant", text: "", toolUses: world.conversation }]
        : { deny: "Not one of this session's." },
  }));
  on("agent.list", () => ({
    value: [...world.tasks].map(([id, description]) => ({
      description,
      id,
      cwd: ROOT,
      hasRow: true,
      kind: "local_agent",
      label: description,
      startTime: 0,
      status: "running",
      taskStatus: "running",
      tokenCount: 0,
      tokenSamples: [],
      type: "general-purpose",
    })),
  }));
  on("turn.complete", (_$, { answer }) => ({ text: answer }));
  on("command.register", (_$, { name }) => ({ value: { command: name } }));
  on("state.get", { key: "calls", plugin: PANE }, async (_$, event, next) =>
    world.saved === null
      ? await next(event)
      : {
          value: {
            // oxlint-disable-next-line anti-slop/no-shape-in-symbol-names -- Claude Code's own name for it.
            value: { shape: "calls-3", value: world.saved },
            version: 1,
          },
        }
  );
  on("state.get", { key: "flights", plugin: PANE }, async (_$, event, next) =>
    world.flights === null
      ? await next(event)
      : { value: { value: world.flights, version: 1 } }
  );
  on("config.set", (_$, { key, value }) => {
    if (world.isSettingLocked) {
      return { deny: "Your organization manages it." };
    }

    world.changedSettings.push({ key, value });

    return { value };
  });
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
  on("ui.view", (_$, { agentId = null }) => {
    if (agentId !== null && !world.tasks.has(agentId)) {
      return { value: { deny: "no agent under that id" } };
    }

    world.viewedId = agentId;

    return { value: {} };
  });
  on("ui.toast", (_$, { text }) => {
    world.toasts.push(text);

    return nothing();
  });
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
  on("fs.stat", (_$, { path }) => {
    const text = files.get(path);

    if (text === undefined) {
      throw new Error("ENOENT");
    }

    return {
      value: {
        isLink: false,
        kind: "file",
        mtimeMs: 0,
        size: text.length,
        version: 1,
      },
    };
  });
  on("fs.read", (_$, { as, length, offset = 0, path }) => {
    const text = files.get(path);

    if (text === undefined) {
      throw new Error("ENOENT");
    }

    const end = length === undefined ? text.length : offset + length;
    const part = text.slice(offset, end);

    return { value: as === "bytes" ? { base64: btoa(part) } : part };
  });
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

export const createWorld = (on: On) => {
  const world: World = {
    answers: new Map(),
    changedSettings: [],
    clock: mock.clock(on, { now: 1_000_000 }),
    conversation: [],
    files: new Map(),
    flights: null,
    isDismissed: false,
    isPlaced: true,
    isSettingLocked: false,
    openings: [],
    panes: new Set(),
    received: [],
    saved: null,
    tasks: new Map(),
    toasts: [],
    viewedId: null,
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
    world.received.push(event);
    const { runSeconds = 0, sends } = readAnswer(world, event);

    if (runSeconds > 0) {
      await world.clock.sleep(runSeconds * SECOND);
    }

    return sends;
  });

  return world;
};

/**
 * Starts a call, and waits until nothing more happens before the clock moves on. A test
 * that ends while the call runs has to `finishCalls`. The test kit cuts off the others
 * after some seconds, and then they change what the test of that moment sees.
 */
export const startCall = async (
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

export const finishCalls = async ({ clock }: World) => {
  await clock.advance(LONG_RUN * SECOND);
};

/** Ends a turn: Claude's own, or a subagent's. */
export const endTurn = async (
  $: Engine,
  agent: { readonly agentId?: string } = {}
) => {
  await $.turn.complete({
    ...agent,
    answer: "",
    durationMs: 0,
    isAborted: false,
    reason: "answer",
    turnId: "turn-1",
  });
};

type Room = {
  readonly columns: number;
  readonly placement: "dock" | "inline";
  readonly rows: number;
  /** The subagent whose conversation is on screen. */
  readonly viewedId: string | null;
};

const describePane = ({
  columns = 80,
  placement = "dock",
  rows = 30,
  viewedId = null,
}: Partial<Room>) => ({
  placement,
  bodyColumns: columns,
  isFocused: true,
  scroll: { bodyRows: rows, offset: 0 },
  title: "Timeline",
  view: viewedId === null ? {} : { agentId: viewedId },
});

/** Draws the pane. */
export const mountPane = async (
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
    drawn: pane.drawn,
    find: pane.find,
    unmount: pane.unmount,
    findBox: async (text: string) => {
      const boxes = await pane.findAll({ type: "Box" });

      return boxes.find((box) => box.text === text)?.props;
    },
    findList: async () => {
      const lists = await pane.findAll({ text: /Edit.*Bash/su, type: "Box" });

      return lists.at(-1)?.props;
    },
    findPath: async (path: string) => {
      const texts = await pane.findAll({ type: "Text" });

      return texts.find(({ text }) => text === path)?.props;
    },
    listBars: async () => {
      const boxes = await pane.findAll({ type: "Box" });

      return boxes.flatMap(({ props }) =>
        props["backgroundColor"] === undefined ? [] : [props["width"]]
      );
    },
    listBoxes: async () => {
      const boxes = await pane.findAll({ type: "Box" });

      return boxes.map(({ props }) => props);
    },
    listCode: async () => {
      const blocks = await pane.findAll({ type: "Code" });

      return blocks.map(({ props }) => props);
    },
    listEdges: async () => {
      const boxes = await pane.findAll({ type: "Box" });

      return boxes
        .filter(({ key }) => key !== "conversation-edge")
        .flatMap(({ props }) => props["borderColor"] ?? []);
    },
    pressCall: async (id: string) => {
      await pane.press({ key: await findKey(id) });
    },
    pressConversation: async () => {
      await pane.press({ key: "conversation" });
    },
    readRow: async (id: string) => {
      const row = await pane.find({ key: await findKey(id) });

      return row?.text ?? null;
    },
    resize: async (resized: Partial<Room>) => {
      await pane.redraw(describePane(resized));
    },
    readCallers: async () => {
      const texts = await pane.findAll({ type: "Text" });

      return texts.flatMap(({ text }) =>
        text === "Claude" || text.startsWith("↳") ? text : []
      );
    },
    readConversation: async () => {
      const button = await pane.find({ key: "conversation" });

      return button?.text;
    },
    readTexts: async () => {
      const texts = await pane.findAll({ type: "Text" });

      return texts.map(({ text }) => text);
    },
  };
};

export const drawPrompt = async ($: Engine, isFullscreen: boolean) => {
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

/** Starts another conversation in the same session, as `/clear` does. */
export const clearConversation = async ($: Engine) => {
  await $.session.load({ messages: [] });
};

export const runTimeline = async ($: Engine, args = "") =>
  await $.command.run({
    args,
    command: "timeline",
    origin: { kind: "composer" },
    presentation: { columns: 160, isFullscreen: true },
  });
