import type {
  Args,
  ModelCompleteInput,
  On,
  PluginState,
  RenderSurface,
  TurnCompleteReason,
} from "claude-code";
import { mock } from "claude-code/testing";
import type { Engine } from "claude-code/testing";

import type { Suggestion } from "../types/index.d.ts";

const MOD = "whats-next";
export const SECOND = 1000;
export const LIST = "Make add.js handle:\n- negative numbers\n- decimals";

export const RUN: Suggestion = {
  name: "Run the tests",
  prompt: "Run the tests in add.test.js.",
  kind: "run",
};

export const HANDLE: Suggestion = {
  name: "Handle more numbers",
  prompt: LIST,
  kind: "add",
};

export const COMMIT: Suggestion = {
  name: "Commit this",
  prompt: "Commit this",
  kind: "commit",
};

export const PUSH = { name: "Push it", prompt: "Push the branch." };

export const FINISH = {
  name: "Finish dark mode",
  prompt:
    "Finish the dark mode switch: add the missing CSS, save the choice, and add the test and README entry. Then run the tests, and tell me what you couldn't check.",
};

export const FIX_PATH = {
  name: "Fix the failing test",
  prompt:
    "Fix the failing test in src/components/settings/theme-storage.test.ts.",
};

export const REMEMBER = {
  name: "Remember the choice",
  prompt: "Make the switch remember the choice after a reload.",
};

export const TEST_PATH = {
  name: "Write the tests",
  prompt: "Write tests for src/components/settings/ThemeSwitch.tsx first.",
};

const ROW = { key: "row", plugin: MOD } as const;

const usage = {
  cache_creation_input_tokens: 0,
  cache_read_input_tokens: 0,
  input_tokens: 10,
  output_tokens: 5,
};

export const OVERLOADED = {
  error: "overloaded",
  isAnswered: false,
  reason: "api-error",
  status: 529,
} as const;

export const CUT_OFF = { isAnswered: false, reason: "aborted" } as const;

const nothing = (value?: never) => ({ value });

export const replyWith = (
  ...suggestions: readonly Omit<Suggestion, "kind">[]
) => JSON.stringify({ suggestions });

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

/**
 * Stands in for Claude Code, its clock and the model. The `world` says what they do, and
 * keeps what the mod did. Claude Code's own test kit has nothing behind a mod.
 */
export const createWorld = (on: On, options: Partial<World> = {}) => {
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

export const start = async ($: Engine, text: string, agentId?: string) => {
  await $.turn.start({
    text,
    turnId: text,
    ...(agentId !== undefined && { agentId }),
  });
};

export const finish = async (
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

export type RowProps = {
  readonly agentId?: string;
  readonly columns?: number;
  readonly hasSurvey?: boolean;
  readonly isWorking?: boolean;
  readonly rows?: number;
};

/** Shows what the mod draws above the prompt box, in an app with that much room. */
export const mountRow = async <Surface extends RenderSurface>(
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
    plugin: MOD,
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

/** Lets Claude answer, after which the mod asks for suggestions. */
export const answerOnce = async ($: Engine) => {
  await start($, "Write add.js");
  await finish($, "I wrote add.js.");
};

/** Runs `/whats-next`. It's done once the mod has its answer. */
export const startNext = async ($: Engine) =>
  await $.command.run({
    args: "",
    command: MOD,
    origin: { kind: "composer" },
    presentation: { columns: 80, isFullscreen: false },
  });
