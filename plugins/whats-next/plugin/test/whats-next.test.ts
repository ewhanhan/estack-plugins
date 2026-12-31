import type {
  Args,
  ModelCompleteInput,
  On,
  PluginState,
  PromptOrigin,
  RenderSurface,
  TurnCompleteReason,
} from "claude-code";
import { describe, expect, mock, test } from "claude-code/testing";
import type { Engine, MockClock, Mounted } from "claude-code/testing";

import type { Suggestion } from "../types/index.d.ts";

const SECOND = 1000;
const LIST = "Make add.js handle:\n- negative numbers\n- decimals";

const RUN: Suggestion = {
  name: "Run the tests",
  prompt: "Run the tests in add.test.js.",
  kind: "run",
};

const HANDLE: Suggestion = {
  name: "Handle more numbers",
  prompt: LIST,
  kind: "add",
};

const COMMIT: Suggestion = {
  name: "Commit this",
  prompt: "Commit this",
  kind: "commit",
};

const PUSH = { name: "Push it", prompt: "Push the branch." };
const NAMES = ["Run the tests", "Handle more numbers", "Commit this"];

const FINISH = {
  name: "Finish dark mode",
  prompt:
    "Finish the dark mode switch: add the missing CSS, save the choice, and add the test and README entry. Then run the tests, and tell me what you couldn't check.",
};

const FIX_PATH = {
  name: "Fix the failing test",
  prompt:
    "Fix the failing test in src/components/settings/theme-storage.test.ts.",
};

const REMEMBER = {
  name: "Remember the choice",
  prompt: "Make the switch remember the choice after a reload.",
};

const TEST_PATH = {
  name: "Write the tests",
  prompt: "Write tests for src/components/settings/ThemeSwitch.tsx first.",
};

const FULL_PROMPTS = new Set([RUN.prompt, HANDLE.prompt, FINISH.prompt]);

const NAMES_WITH_ICONS = [
  "▶\uFE0E Run the tests",
  "✚ Handle more numbers",
  "↑ Commit this",
];

const HEADING = "Suggested next";
const LOADING = "Suggesting…";
const SMALL_BUTTONS = new Set(["Dismiss", "Less", "More"]);
const NOTHING: readonly string[] = [];
const ROW = { key: "row", plugin: "whats-next" } as const;

const SURFACES = Object.values({
  terminal: "terminal",
  desktop: "desktop",
  vscode: "vscode",
  mobile: "mobile",
} satisfies { [Surface in RenderSurface]: Surface });

const APPS = SURFACES.filter((surface) => surface !== "terminal");

const UNCLEAR = [
  "task-notification",
  "auto-continuation",
  "unclassified",
] as const;

const usage = {
  cache_creation_input_tokens: 0,
  cache_read_input_tokens: 0,
  input_tokens: 10,
  output_tokens: 5,
};

const OVERLOADED = {
  error: "overloaded",
  isAnswered: false,
  reason: "api-error",
  status: 529,
} as const;

const CUT_OFF = { isAnswered: false, reason: "aborted" } as const;

const NOTHING_TO_READ =
  "nothing to read: no request of that conversation is held (host check)";

const nothing = (value?: never) => ({ value });

const replyWith = (...suggestions: readonly Omit<Suggestion, "kind">[]) =>
  JSON.stringify({ suggestions });

type SimpleOrigin = Exclude<PromptOrigin["kind"], "channel" | "plugin">;

type World = {
  readonly commands: string[];
  draft: string;
  isBoxOpen: boolean;
  isResumed: boolean;
  isScreenReader: boolean;
  keptRow: PluginState["whats-next"]["row"] | null;
  readonly logs: Args<"ui.log">[];
  modelDelaySeconds: number;
  modelFailure: typeof CUT_OFF | typeof OVERLOADED | null;
  modelRefusal: string | null;
  modelReply: string;
  readonly modelRequests: ModelCompleteInput["from"][];
  readonly saved: Map<string, unknown>;
  storeDelaySeconds: number;
  surfaces: readonly RenderSurface[];
  readonly toasts: string[];
};

const createWorld = (on: On, options: Partial<World> = {}) => {
  const clock = mock.clock(on);

  const world: World = {
    commands: [],
    draft: "",
    isBoxOpen: true,
    isResumed: false,
    isScreenReader: false,
    keptRow: null,
    logs: [],
    modelDelaySeconds: 0,
    modelFailure: null,
    modelRefusal: null,
    modelReply: replyWith(RUN, HANDLE, COMMIT),
    modelRequests: [],
    saved: new Map(),
    storeDelaySeconds: 0,
    surfaces: ["terminal"],
    toasts: [],
    ...options,
  };

  on("prompt.submit", (_$, event) => ({ text: event.text }));
  on("turn.start", (_$, event) => ({ turnId: event.turnId }));
  on("turn.complete", (_$, event) => ({ text: event.answer }));
  on("session.start", (_$, { cwd }) => ({ cwd }));
  on("session.load", () => ({ skip: "A test can't swap the conversation." }));
  on("session.info", () => ({
    value: { isScreenReader: world.isScreenReader, transcriptPath: "" },
  }));
  on("session.surfaces", () => ({ value: world.surfaces }));
  on("command.register", (_$, { name }) => {
    world.commands.push(name);

    return { value: { command: name } };
  });
  on("state.set", ROW, async (_$, event, next) => {
    const answer = await next(event);
    world.keptRow = event.lasts === "transcript" ? event.value : null;
    world.isResumed = false;

    return answer;
  });
  on("state.get", ROW, async (_$, event, next) =>
    world.isResumed
      ? { value: { value: world.keptRow ?? undefined, version: 0 } }
      : await next(event)
  );
  on("ui.offer", () => ({ isShown: true }));
  on("ui.log", (_$, { text, to }) => {
    world.logs.push({ text, to });

    return nothing();
  });
  on("ui.toast", (_$, event) => {
    world.toasts.push(event.text);

    return nothing();
  });
  on("store.get", async (_$, event) => {
    await clock.sleep(world.storeDelaySeconds * SECOND);

    return { value: world.saved.get(event.key) };
  });
  on("store.set", (_$, event) => {
    world.saved.set(event.key, event.value);

    return nothing();
  });
  on("model.complete", async (_$, event) => {
    world.modelRequests.push(event.from);
    const { modelFailure, modelRefusal, modelReply } = world;
    await clock.sleep(world.modelDelaySeconds * SECOND);

    if (modelRefusal !== null) {
      return { deny: modelRefusal };
    }

    return {
      value:
        modelFailure === null
          ? { isAnswered: true, text: modelReply, usage }
          : { ...modelFailure, usage },
    };
  });
  on("prompt.fill", (_$, event) => {
    if (world.isBoxOpen) {
      world.draft =
        event.mode === "insert" ? world.draft + event.text : event.text;
    }

    return { isFilled: world.isBoxOpen };
  });

  return { clock, world };
};

const start = async ($: Engine, text: string, agentId?: string) => {
  await $.turn.start({
    text,
    turnId: text,
    ...(agentId !== undefined && { agentId }),
  });
};

const finish = async (
  $: Engine,
  answer: string,
  reason: Exclude<TurnCompleteReason, "refusal"> = "answer",
  agentId?: string
) => {
  await $.turn.complete({
    answer,
    reason,
    durationMs: SECOND,
    isAborted: reason === "aborted",
    turnId: answer,
    ...(agentId !== undefined && { agentId }),
  });
};

type RowProps = {
  readonly agentId?: string;
  readonly columns?: number;
  readonly hasSurvey?: boolean;
  readonly isWorking?: boolean;
  readonly rows?: number;
};

const mountRow = async <Surface extends RenderSurface>(
  $: Engine,
  surface: Surface,
  props: RowProps = {}
) => {
  const {
    agentId,
    columns = 80,
    hasSurvey = false,
    isWorking = false,
    rows = 20,
  } = props;

  return await $.ui.mount({
    component: "AbovePrompt",
    plugin: "whats-next",
    props: {
      hasSurvey,
      isWorking,
      bodyColumns: columns,
      isCollapsed: false,
      maxRows: rows,
      scroll: { bodyRows: rows, offset: 0 },
      view: agentId === undefined ? {} : { agentId },
    },
    surface,
  });
};

const readRow = (
  ui: Pick<Mounted, "drawn" | "find" | "findAll" | "press">,
  surface: RenderSurface
) => {
  const readButtons = async () => await ui.findAll({ type: "Button" });

  const readNames = async () => {
    const buttons = await readButtons();

    return buttons
      .map(({ props: { label } }) => String(label))
      .filter((label) => !SMALL_BUTTONS.has(label));
  };

  const readButtonTexts = async () => {
    const buttons = await readButtons();

    return buttons.map(({ text }) => text);
  };

  const readColors = async () => {
    const texts = await ui.findAll({ type: "Text" });

    return texts.flatMap(({ props: { color }, text }) =>
      color === undefined ? [] : [[text.trim(), color]]
    );
  };

  const readDimTexts = async () => {
    const elements = await ui.findAll({});

    return elements
      .filter(({ type }) => type === "Markdown" || type === "Text")
      .filter(({ props: { dimColor } }) => dimColor === true)
      .map(({ text }) => text);
  };

  const readHovers = async () => {
    const tree = JSON.stringify(await ui.drawn());

    return tree.match(/(?<="hover":)\{[^}]*\}/gu) ?? [];
  };

  const readPrompts = async () => {
    if (surface !== "terminal") {
      const dimTexts = await readDimTexts();

      return dimTexts.filter((text) => text !== HEADING);
    }

    const blocks = await ui.findAll({ type: "Markdown" });

    return blocks.map(({ props: { text } }) => String(text));
  };

  const readTopToBottom = async () => {
    const elements = await ui.findAll({});

    return elements
      .filter(
        ({ text, type }) =>
          type === "Button" ||
          type === "Markdown" ||
          (type === "Text" && FULL_PROMPTS.has(text))
      )
      .map(({ props: { label }, text, type }) =>
        type === "Button" ? String(label) : text
      )
      .filter((text) => !SMALL_BUTTONS.has(text));
  };

  const readLayers = async () => {
    const elements = await ui.findAll({});

    return elements.filter(
      ({ props: { position } }) => position === "absolute"
    );
  };

  const readLoading = async () => {
    const spinner = await ui.find({ key: "spinner", type: "Client" });

    const line =
      spinner === undefined
        ? await ui.find({ text: LOADING })
        : await ui.find({ in: "spinner", text: LOADING });

    return line?.text;
  };

  const readPromptLimits = async () => {
    const texts = await ui.findAll({ type: "Text" });

    return texts
      .filter(({ text }) => FULL_PROMPTS.has(text))
      .map(({ props: { maxLines } }) => Number(maxLines));
  };

  const readWrap = async () => {
    const boxes = await ui.findAll({ type: "Box" });
    const labels = await readButtonTexts();

    const innermost = boxes.findLast(({ text }) =>
      labels.every((label) => text.includes(label))
    );

    return innermost?.props["flexWrap"];
  };

  const press = async (label: string) => {
    const buttons = await readButtons();
    const button = buttons.find(({ props: drawn }) => drawn["label"] === label);

    if (button?.key === undefined) {
      throw new Error(`There is no "${label}" button.`);
    }

    await ui.press({ key: button.key });
  };

  return {
    press,
    readButtons,
    readButtonTexts,
    readColors,
    readDimTexts,
    readHovers,
    readLayers,
    readLoading,
    readNames,
    readPromptLimits,
    readPrompts,
    readTopToBottom,
    readWrap,
  };
};

const show = async (
  $: Engine,
  surface: RenderSurface = "terminal",
  props: RowProps = {}
) => readRow(await mountRow($, surface, props), surface);

const CARD_SIZE = { columns: 30, rows: 6 };
const BELOW_NAME = { x: 9, y: 2 };

const showWithMouse = async (
  $: Engine,
  surface: "desktop" | "terminal",
  props: RowProps = {}
) => {
  const ui = await mountRow($, surface, props);
  const row = readRow(ui, surface);

  const click = async (
    name: string,
    {
      button = "left",
      isWindowBehind = false,
      pressAt = BELOW_NAME,
      releaseAt = pressAt,
    }: {
      readonly button?: "left" | "right";
      readonly isWindowBehind?: boolean;
      readonly pressAt?: typeof BELOW_NAME;
      readonly releaseAt?: typeof BELOW_NAME;
    } = {}
  ) => {
    const names = await row.readNames();
    const clients = await ui.findAll({ type: "Client" });
    const layers = clients.filter(({ key }) => key !== "spinner");
    const key = layers[names.indexOf(name)]?.key;

    if (key === undefined) {
      throw new Error(`Nothing over the card "${name}" takes a click.`);
    }

    await ui.setWindowFocused(!isWindowBehind);
    await ui.resize({ ...CARD_SIZE, in: key });
    await ui.pointer({ ...pressAt, button, in: key, type: "down" });
    await ui.setWindowFocused(true);
    await ui.pointer({ ...releaseAt, button, in: key, type: "up" });
  };

  return { ...row, click };
};

const answerOnce = async ($: Engine) => {
  await start($, "Write add.js");
  await finish($, "I wrote add.js.");
};

const startNext = async ($: Engine) =>
  await $.command.run({
    args: "",
    command: "whats-next",
    origin: { kind: "composer" },
    presentation: { columns: 80, isFullscreen: false },
  });

const runNext = async ($: Engine, clock: MockClock) => {
  const output = startNext($);
  await clock.settle();

  return await output;
};

const send = async ($: Engine, kind: SimpleOrigin, turnId?: string) => {
  await $.prompt.submit({
    origin: { kind },
    text: "Write add.js",
    wait: false,
    ...(turnId !== undefined && { turnId }),
  });
};

const answerTo = async ($: Engine, kind: SimpleOrigin) => {
  await send($, kind);
  await answerOnce($);
};

describe("after Claude answers", () => {
  for (const surface of SURFACES) {
    test(`the suggestions are buttons (${surface})`, async ($, on) => {
      const { clock } = createWorld(on, { surfaces: [surface] });
      await answerOnce($);
      await clock.settle();
      const { readNames } = await show($, surface);

      expect(await readNames()).toEqual(NAMES);
    });
  }

  for (const [suggestions, names] of [
    ["1", NAMES.slice(0, 1)],
    ["2", NAMES.slice(0, 2)],
  ] as const) {
    test(
      `the setting limits them to ${suggestions}`,
      { options: { suggestions } },
      async ($, on) => {
        const { clock } = createWorld(on);
        await answerOnce($);
        await clock.settle();
        const { readNames } = await show($);

        expect(await readNames()).toEqual(names);
      }
    );
  }

  test("1, 2 and 3 pick a suggestion, 4 hides the full prompts, and 0 dismisses them", async ($, on) => {
    const { clock } = createWorld(on);
    await answerOnce($);
    await clock.settle();
    const { readButtons } = await show($);
    const buttons = await readButtons();

    expect(
      Object.fromEntries(
        buttons.map(({ props }) => [props["hotkey"], props["label"]])
      )
    ).toEqual({
      0: "Dismiss",
      1: "Run the tests",
      2: "Handle more numbers",
      3: "Commit this",
      4: "Less",
    });
  });

  test("the model is asked once for each answer, at the end of the main conversation", async ($, on) => {
    const { clock, world } = createWorld(on);
    await answerOnce($);
    await clock.settle();

    expect(world.modelRequests).toEqual([{}]);

    await answerOnce($);
    await clock.settle();

    expect(world.modelRequests).toEqual([{}, {}]);
  });

  test("they appear in a row that is already on screen", async ($, on) => {
    const { clock } = createWorld(on, { modelDelaySeconds: 2 });
    const { readNames } = await show($);
    await answerOnce($);
    await clock.advance(SECOND);

    expect(await readNames()).toEqual(NOTHING);

    await clock.advance(SECOND);

    expect(await readNames()).toEqual(NAMES);
  });
});

describe("while the model is asked", () => {
  for (const surface of SURFACES) {
    test(`a line says so until the suggestions are there (${surface})`, async ($, on) => {
      const { clock } = createWorld(on, {
        modelDelaySeconds: 5,
        surfaces: [surface],
      });

      const { readButtonTexts, readLoading, readNames } = await show(
        $,
        surface
      );

      expect(await readLoading()).toBeUndefined();

      await answerOnce($);
      await clock.advance(SECOND);

      expect(await readLoading()).toContain(LOADING);
      expect(await readButtonTexts()).toHaveLength(1);

      await clock.advance(5 * SECOND);

      expect(await readLoading()).toBeUndefined();
      expect(await readNames()).toEqual(NAMES);
    });

    test(`Dismiss stops the request (${surface})`, async ($, on) => {
      const { clock, world } = createWorld(on, {
        modelDelaySeconds: 5,
        surfaces: [surface],
      });

      await answerOnce($);
      await clock.advance(SECOND);
      const { press, readButtons, readLoading } = await show($, surface);
      await press("Dismiss");

      expect(await readLoading()).toBeUndefined();

      await clock.advance(10 * SECOND);

      expect(await readButtons()).toEqual([]);
      expect(world.logs).toEqual([
        { text: "No suggestions: you dismissed them", to: "debug" },
      ]);
    });

    test(`/whats-next leaves the row as it is while Claude Code shows its own line (${surface})`, async ($, on) => {
      const { clock, world } = createWorld(on, { surfaces: [surface] });
      await answerOnce($);
      await clock.settle();
      world.modelDelaySeconds = 5;
      const output = startNext($);
      await clock.advance(SECOND);

      const { readLoading, readNames } = await show($, surface, {
        isWorking: true,
      });

      expect(await readLoading()).toBeUndefined();
      expect(await readNames()).toEqual(NAMES);

      await clock.advance(5 * SECOND);

      expect(await output).toEqual({});
    });

    test(`/whats-next adds the line to the suggestions anywhere else (${surface})`, async ($, on) => {
      const { clock, world } = createWorld(on, { surfaces: [surface] });
      await answerOnce($);
      await clock.settle();
      const { press, readLoading, readNames } = await show($, surface);
      world.modelDelaySeconds = 5;
      world.modelReply = replyWith(PUSH);
      const output = startNext($);
      await clock.advance(SECOND);

      expect(await readLoading()).toContain(LOADING);
      expect(await readNames()).toEqual(NAMES);

      await press("Less");

      expect(await readLoading()).toContain(LOADING);
      expect(await readNames()).toEqual(NAMES);

      await clock.advance(5 * SECOND);

      expect(await output).toEqual({});
      expect(await readLoading()).toBeUndefined();
      expect(await readNames()).toEqual(["Push it"]);
    });
  }

  for (const surface of ["terminal", "desktop"] as const) {
    test(`a light runs through the line, except with less motion (${surface})`, async ($, on) => {
      const { clock } = createWorld(on, {
        modelDelaySeconds: 5,
        surfaces: [surface],
      });

      await answerOnce($);
      await clock.advance(SECOND);

      const ui = await mountRow($, surface);

      const readLight = async () => {
        const texts = await ui.findAll({ in: "spinner", type: "Text" });

        return texts
          .filter(({ props: { color } }) => color === "claudeShimmer")
          .map(({ text }) => text)
          .join("");
      };

      const lookAfter = async (milliseconds: number) => {
        await ui.advance(milliseconds);
        const line = await ui.find({ in: "spinner", text: LOADING });

        return { light: await readLight(), mark: line?.text.charAt(0) };
      };

      expect(await lookAfter(SECOND - 10)).toEqual({ light: "ing", mark: "✻" });
      expect(await lookAfter(10)).toEqual({ light: "tin", mark: "✽" });
      expect(await lookAfter(SECOND - 10)).toEqual({ light: "gge", mark: "✢" });
      expect(await lookAfter(10)).toEqual({ light: "ugg", mark: "·" });
      expect(await lookAfter(6.2 * SECOND - 10)).toEqual({
        light: "gge",
        mark: "·",
      });
      expect(await lookAfter(10)).toEqual({ light: "ugg", mark: "·" });

      await ui.setMotionReduced(true);
      const still = await ui.find({ in: "spinner", text: LOADING });
      const drawn = await ui.drawn({ in: "spinner" });
      await ui.advance(SECOND);

      expect(still?.text).toBe(`✻ ${LOADING}`);
      expect(await readLight()).toBe("");
      expect(await ui.drawn({ in: "spinner" })).toEqual(drawn);
    });
  }

  test("the line stands still for a screen reader", async ($, on) => {
    const { clock } = createWorld(on, {
      isScreenReader: true,
      modelDelaySeconds: 5,
    });

    await answerOnce($);
    await clock.advance(SECOND);
    const ui = await mountRow($, "terminal");

    expect(await ui.find({ type: "Client" })).toBeUndefined();

    expect(await ui.find({ text: LOADING, type: "Text" })).toMatchObject({
      text: `✻ ${LOADING}`,
    });
  });

  for (const { name, options } of [
    { name: "fails", options: { modelFailure: OVERLOADED } },
    { name: "is refused", options: { modelRefusal: NOTHING_TO_READ } },
    { name: "has no suggestions", options: { modelReply: replyWith() } },
    { name: "isn't JSON", options: { modelReply: "Run the tests next!" } },
  ]) {
    test(`the line goes away when the reply ${name}`, async ($, on) => {
      const { clock } = createWorld(on, { modelDelaySeconds: 5, ...options });
      await answerOnce($);
      await clock.advance(SECOND);
      const { readButtons, readLoading } = await show($);

      expect(await readLoading()).toContain(LOADING);

      await clock.advance(5 * SECOND);

      expect(await readLoading()).toBeUndefined();
      expect(await readButtons()).toEqual([]);
    });
  }

  for (const { name, moveOn } of [
    {
      name: "the next turn starts",
      moveOn: async ($: Engine) => {
        await start($, "Something else");
      },
    },
    {
      name: "the conversation is cleared",
      moveOn: async ($: Engine) => {
        await $.session.load({ messages: [] });
      },
    },
    {
      name: "the mod is loaded again",
      moveOn: async ($: Engine) => {
        await $.session.start({
          cwd: "/work",
          isInteractive: true,
          surface: "terminal",
        });
      },
    },
  ]) {
    test(`the line goes away when ${name}`, async ($, on) => {
      const { clock } = createWorld(on, { modelDelaySeconds: 5 });
      await answerOnce($);
      await clock.advance(SECOND);
      const { readLoading } = await show($);

      expect(await readLoading()).toContain(LOADING);

      await moveOn($);

      expect(await readLoading()).toBeUndefined();
    });
  }

  test("the line stays for the next request when the one before it ends", async ($, on) => {
    const { clock } = createWorld(on, { modelDelaySeconds: 5 });
    await answerOnce($);
    await clock.advance(3 * SECOND);
    await answerOnce($);
    await clock.advance(3 * SECOND);
    const { readLoading, readNames } = await show($);

    expect(await readLoading()).toContain(LOADING);
    expect(await readNames()).toEqual(NOTHING);

    await clock.advance(3 * SECOND);

    expect(await readLoading()).toBeUndefined();
    expect(await readNames()).toEqual(NAMES);
  });

  for (const { name, props } of [
    { name: "a survey has the space", props: { hasSurvey: true } },
    { name: "Claude Code shows its own", props: { isWorking: true } },
    {
      name: "a subagent's conversation is open",
      props: { agentId: "agent-1" },
    },
  ]) {
    test(`there is no line while ${name}`, async ($, on) => {
      const { clock } = createWorld(on, { modelDelaySeconds: 5 });
      await answerOnce($);
      await clock.advance(SECOND);
      const { readLoading } = await show($, "terminal", props);

      expect(await readLoading()).toBeUndefined();
    });
  }
});

describe("the full prompts", () => {
  for (const surface of SURFACES) {
    test(`are shown at first, except one that is the same as its name (${surface})`, async ($, on) => {
      const { clock } = createWorld(on, { surfaces: [surface] });
      await answerOnce($);
      await clock.settle();
      const { readPrompts } = await show($, surface);

      expect(await readPrompts()).toEqual([
        "Run the tests in add.test.js.",
        "Make add.js handle:\n- negative numbers\n- decimals",
      ]);
    });
  }

  for (const surface of SURFACES) {
    test(`each stand right under their own name (${surface})`, async ($, on) => {
      const { clock } = createWorld(on, { surfaces: [surface] });
      await answerOnce($);
      await clock.settle();
      const { readTopToBottom } = await show($, surface);

      expect(await readTopToBottom()).toEqual([
        "Run the tests",
        "Run the tests in add.test.js.",
        "Handle more numbers",
        "Make add.js handle:\n- negative numbers\n- decimals",
        "Commit this",
      ]);
    });
  }

  for (const surface of APPS) {
    test(`stay under their names when the app is narrow (${surface})`, async ($, on) => {
      const { clock } = createWorld(on, { surfaces: [surface] });
      await answerOnce($);
      await clock.settle();
      const { readTopToBottom } = await show($, surface, { columns: 40 });
      const lines = await readTopToBottom();

      expect(lines.slice(0, 3)).toEqual([
        "Run the tests",
        "Run the tests in add.test.js.",
        "Handle more numbers",
      ]);
    });
  }

  test("stand under their own names in a narrow terminal too", async ($, on) => {
    const { clock } = createWorld(on);
    await answerOnce($);
    await clock.settle();
    const { readTopToBottom } = await show($, "terminal", { columns: 55 });

    expect(await readTopToBottom()).toEqual([
      "Run the tests",
      RUN.prompt,
      "Handle more numbers",
      LIST,
      "Commit this",
    ]);
  });

  for (const { limits, rows } of [
    { limits: [5, 7], rows: 20 },
    { limits: [1, 2], rows: 7 },
    { limits: [], rows: 5 },
  ]) {
    test(`are cut to fit a narrow terminal with room for ${rows} rows, so that every number key works`, async ($, on) => {
      const { clock } = createWorld(on);
      await answerOnce($);
      await clock.settle();

      const { readNames, readPromptLimits, readPrompts } = await show(
        $,
        "terminal",
        { columns: 55, rows }
      );

      expect(await readNames()).toEqual(NAMES);
      expect(await readPromptLimits()).toEqual(limits);
      expect(await readPrompts()).toEqual(NOTHING);
    });
  }

  test("are cut to fit a short terminal too, also when it is wide", async ($, on) => {
    const { clock } = createWorld(on);
    await answerOnce($);
    await clock.settle();

    const { readNames, readPromptLimits, readPrompts } = await show(
      $,
      "terminal",
      { columns: 120, rows: 6 }
    );

    expect(await readNames()).toEqual(NAMES);
    expect(await readPromptLimits()).toEqual([1, 1]);
    expect(await readPrompts()).toEqual(NOTHING);
  });

  test("are in cards as soon as a wide terminal has room for the tallest card", async ($, on) => {
    const { clock } = createWorld(on);
    await answerOnce($);
    await clock.settle();

    const { readPrompts } = await show($, "terminal", {
      columns: 120,
      rows: 7,
    });

    expect(await readPrompts()).toEqual([RUN.prompt, LIST]);
  });

  test("are in a list when one is too long for its card, and the long one gets the lines that the others don't need", async ($, on) => {
    const { clock } = createWorld(on, {
      modelReply: replyWith(FINISH, RUN, PUSH),
    });

    await answerOnce($);
    await clock.settle();

    const { readPromptLimits, readPrompts } = await show($, "terminal", {
      columns: 75,
      rows: 9,
    });

    expect(await readPrompts()).toEqual(NOTHING);
    expect(await readPromptLimits()).toEqual([3, 1]);
  });

  test("are in cards again once the terminal has room for the long one", async ($, on) => {
    const { clock } = createWorld(on, {
      modelReply: replyWith(FINISH, RUN, PUSH),
    });

    await answerOnce($);
    await clock.settle();

    const { readPrompts } = await show($, "terminal", {
      columns: 75,
      rows: 20,
    });

    expect(await readPrompts()).toEqual([
      FINISH.prompt,
      RUN.prompt,
      PUSH.prompt,
    ]);
  });

  for (const { cards, columns, layout, rows } of [
    {
      cards: [FIX_PATH.prompt, REMEMBER.prompt, TEST_PATH.prompt],
      columns: 99,
      layout: "cards when their lines end at a slash",
      rows: 8,
    },
    {
      cards: [],
      columns: 99,
      layout: "a list when a card would be a line too tall",
      rows: 7,
    },
    {
      cards: [],
      columns: 85,
      layout: "a list when a card would split a word",
      rows: 20,
    },
    {
      cards: [],
      columns: 103,
      layout: "a list when only the wider cards would split a word",
      rows: 20,
    },
    {
      cards: [],
      columns: 135,
      layout: "a list as soon as it has room for every prompt",
      rows: 7,
    },
    {
      cards: [FIX_PATH.prompt, REMEMBER.prompt, TEST_PATH.prompt],
      columns: 135,
      layout: "cards that split a word when a list would hide the prompts",
      rows: 6,
    },
  ]) {
    test(`with long paths are in ${layout}`, async ($, on) => {
      const { clock } = createWorld(on, {
        modelReply: replyWith(FIX_PATH, REMEMBER, TEST_PATH),
      });

      await answerOnce($);
      await clock.settle();
      const { readPrompts } = await show($, "terminal", { columns, rows });

      expect(await readPrompts()).toEqual(cards);
    });
  }

  for (const { cards, layout, rows } of [
    { cards: [], layout: "a list when that shows every line", rows: 9 },
    {
      cards: [LIST, REMEMBER.prompt, TEST_PATH.prompt],
      layout: "cards that split a word when a list would cut the longest",
      rows: 8,
    },
  ]) {
    test(`with several lines are in ${layout}`, async ($, on) => {
      const { clock } = createWorld(on, {
        modelReply: replyWith(HANDLE, REMEMBER, TEST_PATH),
      });

      await answerOnce($);
      await clock.settle();
      const { readPrompts } = await show($, "terminal", { columns: 103, rows });

      expect(await readPrompts()).toEqual(cards);
    });
  }

  for (const { cards, columns, layout, name, rows } of [
    {
      cards: [REMEMBER.prompt, RUN.prompt, PUSH.prompt],
      columns: 99,
      layout: "cards when it fits on one line",
      name: "Remember the choice",
      rows: 7,
    },
    {
      cards: [],
      columns: 99,
      layout: "a list when its second line makes the card too tall",
      name: "Remember the choice after a reload",
      rows: 7,
    },
    {
      cards: [REMEMBER.prompt, RUN.prompt, PUSH.prompt],
      columns: 99,
      layout: "cards when there is room for its second line",
      name: "Remember the choice after a reload",
      rows: 8,
    },
    {
      cards: [],
      columns: 99,
      layout: "a list when a card would split a word of it",
      name: "Test useSuspenseInfiniteQuery",
      rows: 20,
    },
    {
      cards: [REMEMBER.prompt, RUN.prompt, PUSH.prompt],
      columns: 120,
      layout: "cards when they are wide enough for its longest word",
      name: "Test useSuspenseInfiniteQuery",
      rows: 20,
    },
  ]) {
    test(`under a long name are in ${layout}`, async ($, on) => {
      const { clock } = createWorld(on, {
        modelReply: replyWith({ name, prompt: REMEMBER.prompt }, RUN, PUSH),
      });

      await answerOnce($);
      await clock.settle();
      const { readPrompts } = await show($, "terminal", { columns, rows });

      expect(await readPrompts()).toEqual(cards);
    });
  }

  for (const { cards, columns, suggestions } of [
    { cards: [RUN.prompt], columns: 25, suggestions: [RUN] },
    {
      cards: [RUN.prompt, LIST],
      columns: 50,
      suggestions: [RUN, HANDLE],
    },
    {
      cards: [RUN.prompt, LIST],
      columns: 75,
      suggestions: [RUN, HANDLE, COMMIT],
    },
  ]) {
    test(`of ${suggestions.length} are in cards from ${columns} columns on, and in a list in a narrower terminal`, async ($, on) => {
      const { clock } = createWorld(on, {
        modelReply: replyWith(...suggestions),
      });

      await answerOnce($);
      await clock.settle();
      const wide = await show($, "terminal", { columns });
      const narrow = await show($, "terminal", { columns: columns - 1 });

      expect(await wide.readPrompts()).toEqual(cards);
      expect(await wide.readPromptLimits()).toEqual([]);
      expect(await narrow.readPrompts()).toEqual(NOTHING);
      expect(await narrow.readPromptLimits()).toHaveLength(cards.length);
    });
  }

  for (const { limits, suggestions } of [
    { limits: [4], suggestions: [FINISH] },
    { limits: [1, 2], suggestions: [RUN, HANDLE] },
  ]) {
    test(`of ${suggestions.length} are in a list when the terminal is a line too short for cards`, async ($, on) => {
      const { clock } = createWorld(on, {
        modelReply: replyWith(...suggestions),
      });

      await answerOnce($);
      await clock.settle();
      const tall = await show($, "terminal", { rows: 7 });
      const short = await show($, "terminal", { rows: 6 });

      expect(await tall.readPrompts()).toEqual(
        suggestions.map(({ prompt }) => prompt)
      );
      expect(await short.readPrompts()).toEqual(NOTHING);
      expect(await short.readPromptLimits()).toEqual(limits);
    });
  }

  test("of only two suggestions stand under their names in that terminal too", async ($, on) => {
    const { clock } = createWorld(on, { modelReply: replyWith(RUN, HANDLE) });
    await answerOnce($);
    await clock.settle();
    const { readTopToBottom } = await show($, "terminal", { columns: 55 });

    expect(await readTopToBottom()).toEqual([
      "Run the tests",
      "Run the tests in add.test.js.",
      "Handle more numbers",
      "Make add.js handle:\n- negative numbers\n- decimals",
    ]);
  });

  for (const surface of ["terminal", "desktop"] as const) {
    test(`are hidden by Less and shown again by More, while the names stay (${surface})`, async ($, on) => {
      const { clock } = createWorld(on, { surfaces: [surface] });
      await answerOnce($);
      await clock.settle();
      const { press, readNames, readPrompts } = await show($, surface);
      await press("Less");

      expect(await readPrompts()).toEqual(NOTHING);
      expect(await readNames()).toEqual(NAMES);

      await press("More");

      expect(await readPrompts()).toHaveLength(2);
      expect(await readNames()).toEqual(NAMES);
    });
  }

  test("stay hidden for the next answer, also after the conversation is cleared", async ($, on) => {
    const { clock } = createWorld(on);
    await answerOnce($);
    await clock.settle();
    const { press, readNames, readPrompts } = await show($);
    await press("Less");
    await answerOnce($);
    await clock.settle();

    expect(await readNames()).toEqual(NAMES);
    expect(await readPrompts()).toEqual(NOTHING);

    await $.session.load({ messages: [] });
    await answerOnce($);
    await clock.settle();

    expect(await readNames()).toEqual(NAMES);
    expect(await readPrompts()).toEqual(NOTHING);
  });

  test("are shown for the next answer once More was pressed", async ($, on) => {
    const { clock } = createWorld(on);
    await answerOnce($);
    await clock.settle();
    const { press, readPrompts } = await show($);
    await press("Less");
    await press("More");
    await answerOnce($);
    await clock.settle();

    expect(await readPrompts()).toHaveLength(2);
  });

  for (const surface of ["terminal", "desktop"] as const) {
    test(`have no Less button when every prompt is the same as its name (${surface})`, async ($, on) => {
      const { clock } = createWorld(on, {
        surfaces: [surface],
        modelReply: replyWith(COMMIT, { name: "Push it", prompt: "Push it" }),
      });

      await answerOnce($);
      await clock.settle();
      const { readButtons, readPrompts } = await show($, surface);
      const buttons = await readButtons();

      expect(buttons.map(({ props }) => props["label"])).toEqual([
        "Commit this",
        "Push it",
        "Dismiss",
      ]);
      expect(await readPrompts()).toEqual(NOTHING);
    });
  }
});

describe("the look", () => {
  test("each name has the icon of its kind in the terminal, also without the full prompts, and the label is the name alone", async ($, on) => {
    const { clock } = createWorld(on);
    await answerOnce($);
    await clock.settle();
    const { press, readButtonTexts, readNames } = await show($);

    expect(await readButtonTexts()).toEqual(
      expect.arrayContaining(NAMES_WITH_ICONS)
    );
    expect(await readNames()).toEqual(NAMES);

    await press("Less");

    expect(await readButtonTexts()).toEqual(
      expect.arrayContaining(NAMES_WITH_ICONS)
    );
    expect(await readNames()).toEqual(NAMES);
  });

  test("only the mark of the heading and the icons have a color in the terminal", async ($, on) => {
    const { clock } = createWorld(on);
    await answerOnce($);
    await clock.settle();
    const { readColors } = await show($);

    expect(await readColors()).toEqual([
      ["✻", "claude"],
      ["▶\uFE0E", "success"],
      ["✚", "suggestion"],
      ["↑", "merged"],
    ]);
  });

  for (const surface of APPS) {
    test(`only the mark of the heading has a color in the apps (${surface})`, async ($, on) => {
      const { clock } = createWorld(on, { surfaces: [surface] });
      await answerOnce($);
      await clock.settle();
      const { readColors } = await show($, surface);

      expect(await readColors()).toEqual([["✻", "claude"]]);
    });
  }

  for (const { hovers, name, surface } of [
    {
      hovers: [
        '{"borderColor":"suggestion","borderDimColor":false}',
        '{"underline":true}',
      ],
      name: "lights up its card and underlines its name",
      surface: "terminal",
    },
    {
      hovers: ['{"backgroundColor":"#80808020"}'],
      name: "turns its whole row gray",
      surface: "desktop",
    },
    {
      hovers: ['{"underline":true}'],
      name: "underlines only its name, where only that can be clicked",
      surface: "vscode",
    },
    {
      hovers: ['{"underline":true}'],
      name: "underlines only its name, where only that can be clicked",
      surface: "mobile",
    },
  ] as const) {
    test(`the mouse over a suggestion ${name} (${surface})`, async ($, on) => {
      const { clock } = createWorld(on, {
        modelReply: replyWith(RUN),
        surfaces: [surface],
      });

      await answerOnce($);
      await clock.settle();
      const { readHovers } = await show($, surface);

      expect(await readHovers()).toEqual(hovers);
    });
  }

  test("the keys come before the names in the desktop app, which puts them there on plain buttons", async ($, on) => {
    const { clock } = createWorld(on, { surfaces: ["desktop"] });
    await answerOnce($);
    await clock.settle();
    const { press, readButtons } = await show($, "desktop");

    const readPlain = async () => {
      const buttons = await readButtons();

      return buttons.flatMap(({ props: { label, plain } }) =>
        plain === true ? [label] : []
      );
    };

    expect(await readPlain()).toEqual(["Less", ...NAMES]);

    await press("Less");

    expect(await readPlain()).toEqual([...NAMES, "More"]);
  });

  test("the buttons are plain and without a key in VS Code, which draws only those as quiet text, except for names alone", async ($, on) => {
    const { clock } = createWorld(on, { surfaces: ["vscode"] });
    await answerOnce($);
    await clock.settle();
    const { press, readButtons } = await show($, "vscode");

    const readQuiet = async () => {
      const buttons = await readButtons();

      return buttons.flatMap(({ props: { hotkey, label, plain } }) =>
        plain === true && hotkey === undefined ? [label] : []
      );
    };

    expect(await readQuiet()).toEqual(["Less", "Dismiss", ...NAMES]);

    await press("Less");

    expect(await readQuiet()).toEqual(["More", "Dismiss"]);
  });

  test("a suggestion without a known kind has a dot", async ($, on) => {
    const { clock } = createWorld(on, { modelReply: replyWith(PUSH) });
    await answerOnce($);
    await clock.settle();
    const { readButtonTexts } = await show($);

    expect(await readButtonTexts()).toContain("• Push it");
  });

  test("the small buttons have marks in the terminal, and are dim there with the heading and the prompts", async ($, on) => {
    const { clock } = createWorld(on);
    await answerOnce($);
    await clock.settle();
    const { press, readDimTexts } = await show($);

    expect(await readDimTexts()).toEqual([
      HEADING,
      "▴ Less",
      "✕ Dismiss",
      RUN.prompt,
      LIST,
    ]);

    await press("Less");

    expect(await readDimTexts()).toEqual(["▾ More", "✕ Dismiss"]);
  });

  test("without the full prompts, the buttons go on to the next line in a narrow terminal, so that none is cut off", async ($, on) => {
    const { clock } = createWorld(on);
    await answerOnce($);
    await clock.settle();

    const { press, readNames, readWrap } = await show($, "terminal", {
      columns: 40,
    });

    await press("Less");

    expect(await readNames()).toEqual(NAMES);
    expect(await readWrap()).toBe("wrap");
  });

  for (const { buttons, surface } of [
    { buttons: ["Less", ...NAMES, "Dismiss"], surface: "desktop" },
    { buttons: ["Less", "Dismiss", ...NAMES], surface: "vscode" },
    { buttons: ["Less", ...NAMES, "Dismiss"], surface: "mobile" },
  ] as const) {
    test(`the buttons have no marks or icons in the apps, and the heading and the prompts are dim (${surface})`, async ($, on) => {
      const { clock } = createWorld(on, { surfaces: [surface] });
      await answerOnce($);
      await clock.settle();

      const { press, readButtonTexts, readDimTexts } = await show($, surface);

      expect(await readButtonTexts()).toEqual(buttons);
      expect(await readDimTexts()).toEqual([HEADING, RUN.prompt, LIST]);

      await press("Less");

      expect(await readButtonTexts()).toEqual([...NAMES, "More", "Dismiss"]);
    });
  }
});

describe("picking a suggestion", () => {
  test("puts the full prompt in the box, with its line breaks, and hides the row", async ($, on) => {
    const { clock, world } = createWorld(on);
    await answerOnce($);
    await clock.settle();
    const { press, readNames } = await show($);
    await press("Handle more numbers");

    expect(world.draft).toBe(
      "Make add.js handle:\n- negative numbers\n- decimals"
    );
    expect(await readNames()).toEqual(NOTHING);
  });

  test("keeps what was already typed", async ($, on) => {
    const { clock, world } = createWorld(on, { draft: "First, " });
    await answerOnce($);
    await clock.settle();
    const { press } = await show($);
    await press("Run the tests");

    expect(world.draft).toBe("First, Run the tests in add.test.js.");
  });

  test("puts all of a very long one in the box", async ($, on) => {
    const long = `Add tests for ${"zero, ".repeat(60)}and one`;

    const { clock, world } = createWorld(on, {
      modelReply: replyWith({ name: "Add tests", prompt: long }),
    });

    await answerOnce($);
    await clock.settle();
    const { press } = await show($);
    await press("Add tests");

    expect(world.draft).toBe(long);
  });

  test("says so when the box is not available, and can be tried again", async ($, on) => {
    const { clock, world } = createWorld(on, { isBoxOpen: false });
    await answerOnce($);
    await clock.settle();
    const { press, readNames } = await show($);
    await press("Run the tests");

    expect(world.toasts).toHaveLength(1);
    expect(await readNames()).toEqual(NAMES);

    world.isBoxOpen = true;
    await press("Run the tests");

    expect(world.draft).toBe("Run the tests in add.test.js.");
    expect(world.toasts).toHaveLength(1);
  });
});

describe("a click on a card", () => {
  for (const { layout, props, surface } of [
    { layout: "rows", props: {}, surface: "desktop" },
    { layout: "cards", props: {}, surface: "terminal" },
    { layout: "a list", props: { columns: 55 }, surface: "terminal" },
  ] as const) {
    test(`puts its full prompt in the box and hides the row, also away from its name (${surface}, ${layout})`, async ($, on) => {
      const { clock, world } = createWorld(on, { surfaces: [surface] });
      await answerOnce($);
      await clock.settle();
      const { click, readNames } = await showWithMouse($, surface, props);
      await click("Handle more numbers");

      expect(world.draft).toBe(LIST);
      expect(await readNames()).toEqual(NOTHING);
    });
  }

  for (const { name, options } of [
    { name: "with the right button", options: { button: "right" } },
    {
      name: "that is let go left of it",
      options: { releaseAt: { ...BELOW_NAME, x: -1 } },
    },
    {
      name: "that is let go right of it",
      options: { releaseAt: { ...BELOW_NAME, x: CARD_SIZE.columns } },
    },
    {
      name: "that is let go above it",
      options: { releaseAt: { ...BELOW_NAME, y: -1 } },
    },
    {
      name: "that is let go below it",
      options: { releaseAt: { ...BELOW_NAME, y: CARD_SIZE.rows } },
    },
  ] as const) {
    test(`picks nothing ${name}, and the next one still can`, async ($, on) => {
      const { clock, world } = createWorld(on);
      await answerOnce($);
      await clock.settle();
      const { click, readNames } = await showWithMouse($, "terminal");
      await click("Handle more numbers", options);

      expect(world.draft).toBe("");
      expect(await readNames()).toEqual(NAMES);

      await click("Handle more numbers");

      expect(world.draft).toBe(LIST);
    });
  }

  for (const { edge, pressAt } of [
    { edge: "right", pressAt: { ...BELOW_NAME, x: CARD_SIZE.columns } },
    { edge: "bottom", pressAt: { ...BELOW_NAME, y: CARD_SIZE.rows } },
  ]) {
    test(`counts at the ${edge} edge, where a cell that is only partly there is not in the size`, async ($, on) => {
      const { clock, world } = createWorld(on, { surfaces: ["desktop"] });
      await answerOnce($);
      await clock.settle();
      const { click } = await showWithMouse($, "desktop");
      await click("Handle more numbers", { pressAt });

      expect(world.draft).toBe(LIST);
    });
  }

  test("counts also when it brings the window to the front", async ($, on) => {
    const { clock, world } = createWorld(on);
    await answerOnce($);
    await clock.settle();
    const { click } = await showWithMouse($, "terminal");
    await click("Handle more numbers", { isWindowBehind: true });

    expect(world.draft).toBe(LIST);
  });

  test("picks an old suggestion while new ones are asked for", async ($, on) => {
    const { clock, world } = createWorld(on);
    await answerOnce($);
    await clock.settle();
    world.modelDelaySeconds = 5;
    void startNext($);
    await clock.settle();
    const { click, readLoading } = await showWithMouse($, "terminal");

    expect(await readLoading()).toContain(LOADING);

    await click("Handle more numbers");

    expect(world.draft).toBe(LIST);
  });

  for (const surface of ["terminal", "desktop"] as const) {
    test(`lands on a layer over each card, but on none once only the names are left (${surface})`, async ($, on) => {
      const { clock } = createWorld(on, { surfaces: [surface] });
      await answerOnce($);
      await clock.settle();
      const { press, readLayers } = await show($, surface);

      expect(await readLayers()).toHaveLength(NAMES.length);

      await press("Less");

      expect(await readLayers()).toEqual([]);
    });
  }

  for (const surface of ["vscode", "mobile"] as const) {
    test(`has no layer to land on where Claude Code can't run one (${surface})`, async ($, on) => {
      const { clock } = createWorld(on, { surfaces: [surface] });
      await answerOnce($);
      await clock.settle();
      const { readLayers, readPrompts } = await show($, surface);

      expect(await readPrompts()).toHaveLength(2);
      expect(await readLayers()).toEqual([]);
    });
  }

  test("says so once when the box is not available, and the cards stay", async ($, on) => {
    const { clock, world } = createWorld(on, {
      isBoxOpen: false,
      surfaces: ["desktop"],
    });

    await answerOnce($);
    await clock.settle();
    const { click, readNames, readPrompts } = await showWithMouse($, "desktop");
    await click("Handle more numbers");

    expect(world.toasts).toHaveLength(1);
    expect(await readNames()).toEqual(NAMES);
    expect(await readPrompts()).toEqual([RUN.prompt, LIST]);
  });

  test("picks the suggestion that is shown now, after new ones replaced the old ones", async ($, on) => {
    const { clock, world } = createWorld(on, { surfaces: ["desktop"] });
    await answerOnce($);
    await clock.settle();
    const { click, readNames } = await showWithMouse($, "desktop");
    world.modelReply = replyWith(RUN, PUSH);
    await runNext($, clock);

    expect(await readNames()).toEqual(["Run the tests", "Push it"]);

    await click("Push it");

    expect(world.draft).toBe("Push the branch.");
  });
});

describe("the suggestions go away", () => {
  for (const surface of SURFACES) {
    test(`when they are dismissed, without touching the box (${surface})`, async ($, on) => {
      const { clock, world } = createWorld(on, {
        draft: "Half a thou",
        surfaces: [surface],
      });

      await answerOnce($);
      await clock.settle();
      const { press, readNames } = await show($, surface);
      await press("Dismiss");

      expect(await readNames()).toEqual(NOTHING);
      expect(world.draft).toBe("Half a thou");
    });
  }

  test("when the next turn starts", async ($, on) => {
    const { clock } = createWorld(on);
    await answerOnce($);
    await clock.settle();
    const { readNames } = await show($);
    await start($, "Something else");

    expect(await readNames()).toEqual(NOTHING);
  });
});

describe("when the conversation is resumed", () => {
  test("the suggestions come back", async ($, on) => {
    const { clock, world } = createWorld(on);
    await answerOnce($);
    await clock.settle();
    world.isResumed = true;
    const { readNames, readPrompts } = await show($);

    expect(await readNames()).toEqual(NAMES);
    expect(await readPrompts()).toHaveLength(2);
  });

  test("those that an older version saved, without kinds, stay away until the next answer", async ($, on) => {
    const { clock, world } = createWorld(on);
    // @ts-expect-error -- The version before kinds saved a row like this.
    world.keptRow = { isExpanded: true, suggestions: [PUSH] };
    world.isResumed = true;
    const before = await show($);

    expect(await before.readButtons()).toEqual([]);

    await answerOnce($);
    await clock.settle();
    const after = await show($);

    expect(await after.readNames()).toEqual(NAMES);
  });

  test("they come back after the person left it for another conversation", async ($, on) => {
    const { clock, world } = createWorld(on);
    await answerOnce($);
    await clock.settle();
    await $.session.load({ messages: [] });
    world.isResumed = true;
    const { readNames } = await show($);

    expect(await readNames()).toEqual(NAMES);
  });

  test("they come back without the full prompts after Less", async ($, on) => {
    const { clock, world } = createWorld(on);
    await answerOnce($);
    await clock.settle();
    const { press } = await show($);
    await press("Less");
    world.isResumed = true;
    const { readNames, readPrompts } = await show($);

    expect(await readNames()).toEqual(NAMES);
    expect(await readPrompts()).toEqual(NOTHING);
  });

  for (const { label, name } of [
    { label: "Dismiss", name: "they were dismissed" },
    { label: "Run the tests", name: "one of them was picked" },
  ]) {
    test(`they stay away once ${name}`, async ($, on) => {
      const { clock, world } = createWorld(on);
      await answerOnce($);
      await clock.settle();
      const { press } = await show($);
      await press(label);
      world.isResumed = true;
      const { readNames } = await show($);

      expect(await readNames()).toEqual(NOTHING);
    });
  }

  test("they stay away once the next turn started", async ($, on) => {
    const { clock, world } = createWorld(on);
    await answerOnce($);
    await clock.settle();
    await start($, "Something else");
    world.isResumed = true;
    const { readNames } = await show($);

    expect(await readNames()).toEqual(NOTHING);
  });
});

describe("/whats-next", () => {
  test("is there once the session starts", async ($, on) => {
    const { world } = createWorld(on);
    await $.session.start({
      cwd: "/work",
      isInteractive: true,
      surface: "terminal",
    });

    expect(world.commands).toEqual(["whats-next"]);
  });

  test("shows suggestions after a turn that the person didn't start, and prints nothing", async ($, on) => {
    const { clock } = createWorld(on);
    await answerTo($, "scheduled-trigger");
    await clock.settle();
    const { readNames } = await show($);

    expect(await readNames()).toEqual(NOTHING);
    expect(await runNext($, clock)).toEqual({});
    expect(await readNames()).toEqual(NAMES);
  });

  test("shows suggestions after an interrupted turn, and prints nothing", async ($, on) => {
    const { clock } = createWorld(on);
    await start($, "Write add.js");
    await finish($, "I was about to", "aborted");
    await clock.settle();
    const { readNames } = await show($);

    expect(await readNames()).toEqual(NOTHING);
    expect(await runNext($, clock)).toEqual({});
    expect(await readNames()).toEqual(NAMES);
  });

  test("shows suggestions after they were dismissed, and prints nothing", async ($, on) => {
    const { clock } = createWorld(on);
    await answerOnce($);
    await clock.settle();
    const { press, readNames } = await show($);
    await press("Dismiss");

    expect(await readNames()).toEqual(NOTHING);
    expect(await runNext($, clock)).toEqual({});
    expect(await readNames()).toEqual(NAMES);
  });

  for (const { name, options, reason } of [
    {
      name: "the model has none",
      options: { modelReply: replyWith() },
      reason: "the model had none",
    },
    {
      name: "the request fails",
      options: { modelFailure: OVERLOADED },
      reason: "api-error (overloaded, status 529)",
    },
    {
      name: "Claude hasn't answered here yet",
      options: { modelRefusal: NOTHING_TO_READ },
      reason:
        "in a new, cleared or resumed conversation, Claude has to answer a prompt first",
    },
  ]) {
    test(`says why there are no new suggestions when ${name}, to the person alone`, async ($, on) => {
      const { clock } = createWorld(on, options);

      expect(await runNext($, clock)).toEqual({
        isTextDisplayOnly: true,
        text: `No new suggestions: ${reason}`,
      });
    });
  }

  test("says why in the words of Claude Code when the request is refused for another reason", async ($, on) => {
    const { clock } = createWorld(on, {
      modelRefusal: "the session is moving",
    });

    const { text } = await runNext($, clock);

    expect(text).toMatch(/^No new suggestions: .*the session is moving/u);
  });

  test("keeps the suggestions that are there when the request fails", async ($, on) => {
    const { clock, world } = createWorld(on);
    await answerOnce($);
    await clock.settle();
    const { readNames } = await show($);
    world.modelFailure = OVERLOADED;
    await runNext($, clock);

    expect(await readNames()).toEqual(NAMES);
  });

  test("takes away the suggestions that are there when the model has none", async ($, on) => {
    const { clock, world } = createWorld(on);
    await answerOnce($);
    await clock.settle();
    const { readNames } = await show($);
    world.modelReply = replyWith();
    await runNext($, clock);

    expect(await readNames()).toEqual(NOTHING);
  });

  test("prints nothing when the next turn starts before the reply comes", async ($, on) => {
    const { clock } = createWorld(on, { modelDelaySeconds: 5 });
    const output = startNext($);
    await clock.advance(SECOND);
    await start($, "Something else");
    await clock.advance(10 * SECOND);
    const { readNames } = await show($);

    expect(await output).toEqual({});
    expect(await readNames()).toEqual(NOTHING);
  });

  test("replaces a request that is still under way", async ($, on) => {
    const { clock, world } = createWorld(on, { modelDelaySeconds: 5 });
    await answerOnce($);
    await clock.advance(SECOND);
    world.modelDelaySeconds = 0;
    world.modelReply = replyWith(PUSH);
    await runNext($, clock);
    await clock.advance(10 * SECOND);
    const { readNames } = await show($);

    expect(await readNames()).toEqual(["Push it"]);
  });
});

describe("a reply that comes too late", () => {
  test("is not shown in the next turn", async ($, on) => {
    const { clock, world } = createWorld(on, { modelDelaySeconds: 5 });
    await answerOnce($);
    await clock.advance(SECOND);
    await start($, "Something else");
    await clock.advance(10 * SECOND);
    const { readNames } = await show($);

    expect(await readNames()).toEqual(NOTHING);

    world.modelReply = replyWith(PUSH);
    await finish($, "Done.");
    await clock.advance(10 * SECOND);

    expect(await readNames()).toEqual(["Push it"]);
  });

  test("is not shown in a cleared conversation", async ($, on) => {
    const { clock } = createWorld(on, { modelDelaySeconds: 5 });
    await answerOnce($);
    await clock.advance(SECOND);
    await $.session.load({ messages: [] });
    await clock.advance(10 * SECOND);
    const { readNames } = await show($);

    expect(await readNames()).toEqual(NOTHING);
  });
});

describe("a subagent", () => {
  test("neither asks for suggestions nor clears them", async ($, on) => {
    const { clock, world } = createWorld(on);
    await answerOnce($);
    await clock.settle();
    const { readNames } = await show($);
    await start($, "Search the code", "agent-1");
    await finish($, "Found it.", "answer", "agent-1");
    await clock.settle();

    expect(await readNames()).toEqual(NAMES);
    expect(world.modelRequests).toHaveLength(1);
  });
});

describe("the model is not asked", () => {
  for (const reason of ["aborted", "error"] as const) {
    test(`after a turn that ended early (${reason})`, async ($, on) => {
      const { clock, world } = createWorld(on);
      await start($, "Write add.js");
      await finish($, "I was about to", reason);
      await clock.settle();

      expect(world.modelRequests).toEqual(NOTHING);
    });
  }

  for (const kind of [
    "scheduled-trigger",
    "peer",
    "peer-send-message",
    "coordinator",
    "observer",
    "observer-activity",
    "projects-relay",
    "slack-ping",
  ] as const) {
    test(`after a turn that nobody at the screen started (${kind})`, async ($, on) => {
      const { clock, world } = createWorld(on);
      await answerTo($, kind);
      await clock.settle();

      expect(world.modelRequests).toEqual(NOTHING);
    });
  }

  for (const kind of UNCLEAR) {
    test(`after a turn that doesn't tell who is there, when a schedule started the one before (${kind})`, async ($, on) => {
      const { clock, world } = createWorld(on);
      await answerTo($, "scheduled-trigger");
      await answerTo($, kind);
      await clock.settle();

      expect(world.modelRequests).toEqual(NOTHING);
    });
  }

  test("where there is no screen to show them on", async ($, on) => {
    const { clock, world } = createWorld(on, { surfaces: [] });
    await answerOnce($);
    await clock.settle();

    expect(world.modelRequests).toEqual(NOTHING);
  });
});

describe("the model is asked", () => {
  for (const kind of ["composer", "bridge", "sdk"] as const) {
    test(`once the person writes again after a scheduled turn (${kind})`, async ($, on) => {
      const { clock, world } = createWorld(on);
      await answerTo($, "scheduled-trigger");
      await answerTo($, kind);
      await clock.settle();

      expect(world.modelRequests).toHaveLength(1);
    });
  }

  for (const kind of UNCLEAR) {
    test(`after a turn that doesn't tell who is there, when the person started the one before (${kind})`, async ($, on) => {
      const { clock, world } = createWorld(on);
      await answerTo($, "composer");
      await clock.settle();
      await answerTo($, kind);
      await clock.settle();

      expect(world.modelRequests).toHaveLength(2);
    });
  }

  test("after the person's turn, also when another agent wrote during it", async ($, on) => {
    const { clock, world } = createWorld(on);
    await send($, "composer");
    await start($, "Write add.js");
    await send($, "peer", "Write add.js");
    await finish($, "I wrote add.js.");
    await clock.settle();

    expect(world.modelRequests).toHaveLength(1);
  });

  test("after a scheduled turn that the person wrote during", async ($, on) => {
    const { clock, world } = createWorld(on);
    await send($, "scheduled-trigger");
    await start($, "Check the build");
    await send($, "composer", "Check the build");
    await finish($, "The build passes.");
    await clock.settle();

    expect(world.modelRequests).toHaveLength(1);
  });
});

describe("the debug log", () => {
  for (const { name, options, reason } of [
    {
      name: "nothing can show them",
      options: { surfaces: [] },
      reason: "nothing here can show them",
    },
    {
      name: "the model has none",
      options: { modelReply: replyWith() },
      reason: "the model had none",
    },
    {
      name: "the API fails",
      options: { modelFailure: OVERLOADED },
      reason: "api-error (overloaded, status 529)",
    },
    {
      name: "the request is cut off",
      options: { modelFailure: CUT_OFF },
      reason: "the request timed out or was stopped",
    },
    {
      name: "none can be used",
      options: { modelReply: '{"suggestions":[{"name":"Run"}]}' },
      reason: "Error: Nothing in the reply has a name and a prompt.",
    },
  ]) {
    test(`says why there are no suggestions when ${name}`, async ($, on) => {
      const { clock, world } = createWorld(on, options);
      await answerOnce($);
      await clock.settle();

      expect(world.logs).toEqual([
        { text: `No suggestions: ${reason}`, to: "debug" },
      ]);
    });
  }

  test("keeps the reason on one line when the reply has another shape", async ($, on) => {
    const { clock, world } = createWorld(on, { modelReply: '{"prompts":[]}' });
    await answerOnce($);
    await clock.settle();

    expect(world.logs).toHaveLength(1);
    expect(world.logs[0]?.text).toMatch(/^No suggestions: .*"suggestions".*$/u);
  });

  test("says that the person didn't start the turn", async ($, on) => {
    const { clock, world } = createWorld(on);
    await answerTo($, "scheduled-trigger");
    await clock.settle();

    expect(world.logs).toEqual([
      { text: "No suggestions: you didn't start this turn", to: "debug" },
    ]);
  });

  test("says that the turn ended early", async ($, on) => {
    const { clock, world } = createWorld(on);
    await start($, "Write add.js");
    await finish($, "I was about to", "aborted");
    await clock.settle();

    expect(world.logs).toEqual([
      { text: "No suggestions: the turn ended early (aborted)", to: "debug" },
    ]);
  });

  for (const { name, options } of [
    { name: "the reply came", options: { modelDelaySeconds: 5 } },
    { name: "the reply was shown", options: { storeDelaySeconds: 5 } },
  ]) {
    test(`says that the conversation moved on before ${name}`, async ($, on) => {
      const { clock, world } = createWorld(on, options);
      await answerOnce($);
      await clock.advance(SECOND);
      await start($, "Something else");
      await clock.advance(10 * SECOND);

      expect(world.logs).toEqual([
        { text: "No suggestions: the conversation moved on", to: "debug" },
      ]);
    });
  }

  test("has nothing about an answer with suggestions, or about a subagent", async ($, on) => {
    const { clock, world } = createWorld(on);
    await answerOnce($);
    await start($, "Search the code", "agent-1");
    await finish($, "I was about to", "aborted", "agent-1");
    await clock.settle();

    expect(world.logs).toEqual([]);
  });
});

describe("Claude Code's own offers", () => {
  test("of a next prompt are turned down, and others still show", async ($, on) => {
    createWorld(on);

    expect(
      await $.ui.offer({
        id: "prompt-suggestion",
        kind: "suggestion",
        place: "prompt",
      })
    ).toEqual({ isShown: false });

    expect(
      await $.ui.offer({ id: "stash-hint", kind: "hint", place: "toast" })
    ).toEqual({ isShown: true });
  });
});

describe("when suggestions after each answer are turned off", () => {
  const log = {
    text: 'No suggestions: "Suggest after each answer" is off in /config',
    to: "debug",
  };

  test(
    "the model isn't asked after an answer, and the debug log says why",
    { options: { automatic: false } },
    async ($, on) => {
      const { clock, world } = createWorld(on);
      await answerOnce($);
      await clock.settle();

      expect(world.modelRequests).toEqual(NOTHING);
      expect(world.logs).toEqual([log]);
    }
  );

  test(
    "the debug log gives that reason also for a scheduled turn that ended early",
    { options: { automatic: false } },
    async ($, on) => {
      const { clock, world } = createWorld(on);
      await send($, "scheduled-trigger");
      await start($, "Write add.js");
      await finish($, "I was about to", "aborted");
      await clock.settle();

      expect(world.logs).toEqual([log]);
    }
  );

  test(
    "/whats-next still shows as many as the other setting allows",
    { options: { automatic: false, suggestions: "2" } },
    async ($, on) => {
      const { clock } = createWorld(on);
      await answerOnce($);
      await clock.settle();
      const { readNames } = await show($);

      expect(await readNames()).toEqual(NOTHING);
      expect(await runNext($, clock)).toEqual({});
      expect(await readNames()).toEqual(NAMES.slice(0, 2));
    }
  );

  test(
    "Claude Code's own offer of a next prompt still shows",
    { options: { automatic: false } },
    async ($, on) => {
      createWorld(on);

      expect(
        await $.ui.offer({
          id: "prompt-suggestion",
          kind: "suggestion",
          place: "prompt",
        })
      ).toEqual({ isShown: true });
    }
  );
});

describe("the row stays empty", () => {
  const replies = [
    { name: "the model call fails", options: { modelFailure: OVERLOADED } },
    {
      name: "the reply isn't JSON",
      options: { modelReply: "Run the tests next!" },
    },
    {
      name: "the model has no suggestions",
      options: { modelReply: replyWith() },
    },
  ];

  for (const { name, options } of replies) {
    test(`when ${name}`, async ($, on) => {
      const { clock, world } = createWorld(on, options);
      await answerOnce($);
      await clock.settle();
      const { readButtons } = await show($);

      expect(world.modelRequests).toHaveLength(1);
      expect(await readButtons()).toEqual([]);
      expect(world.toasts).toEqual(NOTHING);
    });
  }

  test("while a survey has the space", async ($, on) => {
    const { clock } = createWorld(on);
    await answerOnce($);
    await clock.settle();
    const { readButtons } = await show($, "terminal", { hasSurvey: true });

    expect(await readButtons()).toEqual([]);
  });

  test("while a subagent's conversation is open", async ($, on) => {
    const { clock } = createWorld(on);
    await answerOnce($);
    await clock.settle();
    const { readButtons } = await show($, "terminal", { agentId: "agent-1" });

    expect(await readButtons()).toEqual([]);
  });
});
