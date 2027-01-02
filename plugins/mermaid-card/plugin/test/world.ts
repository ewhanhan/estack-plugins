import type {
  ConfigRow,
  ImageProps,
  On,
  RenderSurface,
  UiCopyResult,
} from "claude-code";
import { mock } from "claude-code/testing";
import type { Engine, MockClock } from "claude-code/testing";

import { FILES } from "./library.js";
import { mockClaudeCode } from "./mod-testing.js";

type World = {
  readonly copyResult: UiCopyResult;
  readonly hasFont: boolean;
  readonly hasPictures: (requestId: string) => boolean;
  readonly theme: string;
};

type Viewport = {
  readonly columns?: number;
  readonly isFullscreen?: boolean;
  readonly requestId?: string;
  readonly rows?: number;
};

const LONGEST_WAIT = 20_000;
const SHORT_WAIT = 1000;
const CELL = { height: 16, width: 8 };

/** For a test that waits for a picture, because those take seconds on a slow computer. */
export const SLOW = { timeoutMs: 60_000 };

/** A small diagram for what isn't about one of a certain kind. */
export const FLOWCHART = "flowchart LR\n  A[Start] --> B{Ready?}";

/** Writes a flowchart with one step after another. */
export const createChain = (direction: "LR" | "TD", steps: number) =>
  [
    `flowchart ${direction}`,
    ...Array.from(
      { length: steps },
      (_, index) =>
        `  N${index}[Step ${index}] --> N${index + 1}[Step ${index + 1}]`
    ),
  ].join("\n");

let isStarted = false;

/** Answers for Claude Code, and keeps what the mod asks it for. */
export const createWorld = (on: On, options: Partial<World> = {}) => {
  const { copyResult, hasFont, hasPictures, theme } = {
    copyResult: { isCopied: true } as const,
    hasFont: true,
    hasPictures: () => true,
    theme: "auto",
    ...options,
  };

  isStarted = false;

  const clock = mock.clock(on);
  const { toasts } = mockClaudeCode(on);
  const copies: string[] = [];

  const row: ConfigRow = {
    isLocked: false,
    key: "theme",
    kind: "choice",
    label: "Theme",
    provider: { plugin: "engine", tier: "core" },
    value: theme,
  };

  on("config.list", () => ({ value: [row] }));
  on("config.set", (_$, { value }) => ({ value }));
  on("fs.read", (_$, { path }) => {
    if (!hasFont) {
      throw new Error("There is no such file.");
    }

    return { value: { base64: FILES[path.split("/").at(-1) ?? ""] ?? "" } };
  });
  on("state.get", { key: "cellPixels", plugin: "engine" }, () => ({
    value: { value: CELL, version: 1 },
  }));
  on("ui.blit", (_$, { requestId }) => ({
    value: hasPictures(requestId) ? {} : { deny: "the Image draws its alt" },
  }));
  on("ui.copy", (_$, { text }) => {
    copies.push(text);

    return { value: copyResult };
  });

  return { clock, copies, toasts };
};

const startSession = async ($: Engine) => {
  if (isStarted) {
    return;
  }

  isStarted = true;

  await $.session.start({
    cwd: "/project",
    isInteractive: true,
    surface: "terminal",
  });
};

/** Draws a closed Mermaid block. */
export const drawBlock = async (
  $: Engine,
  source: string,
  {
    columns = 120,
    isClosed = true,
    isFullscreen = true,
    requestId = "block",
    rows = 50,
  }: Viewport & { readonly isClosed?: boolean } = {}
) => {
  await startSession($);

  return await $.ui.mount({
    requestId,
    component: "CodeBlock",
    plugin: "mermaid-card",
    props: { isClosed, source, language: "mermaid" },
    surface: "terminal",
    viewport: { columns, isFullscreen, rows },
  });
};

/** Draws a message of Claude's. */
export const drawMessage = async (
  $: Engine,
  text: string,
  {
    columns = 120,
    isFullscreen = true,
    requestId = "message",
    rows = 50,
    surface = "terminal",
  }: Viewport & { readonly surface?: RenderSurface } = {}
) => {
  await startSession($);

  return await $.ui.mount({
    requestId,
    surface,
    component: "AssistantMessage",
    plugin: "mermaid-card",
    props: { text, isFirstOfReply: true },
    viewport: { columns, isFullscreen, rows },
  });
};

type Mounted = Awaited<ReturnType<typeof drawBlock>>;

type Drawn = Pick<Mounted, "drawn" | "findAll">;

/** Lists the pictures of diagrams in a drawing. One without a text isn't for people. */
export const listPictures = async (ui: Drawn) => {
  const images = await ui.findAll({ type: "Image" });

  return images.flatMap(({ props }) => {
    // SAFETY: Claude Code has checked the props of each Image that it draws.
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- The test kit has no types for props.
    const picture = props as ImageProps;

    return picture.alt.trim() === "" ? [] : [picture];
  });
};

/** Whether the block, or a part of the message, is as Claude Code draws it. */
export const isLeftAlone = async (ui: Drawn) =>
  JSON.stringify(await ui.drawn()).includes('"type":"engine"');

/** Waits for a number of pictures. Mermaid and resvg take real time, not that of the clock. */
export const waitForPictures = async (
  clock: MockClock,
  ui: Drawn,
  { count = 1, longest = LONGEST_WAIT } = {}
) => {
  const latest = performance.now() + longest;
  let pictures = await listPictures(ui);

  // oxlint-disable-next-line landmines/no-unsignaled-poll -- Nothing says when the mod is done.
  while (pictures.length < count && performance.now() < latest) {
    // oxlint-disable-next-line no-await-in-loop -- The next step comes after the work of this one.
    await clock.advance(20);
    // oxlint-disable-next-line no-await-in-loop -- The next step comes after the work of this one.
    pictures = await listPictures(ui);
  }

  return pictures;
};

/** Gives a picture that must not come the time in which it would. */
export const watchForPictures = async (clock: MockClock, ui: Drawn) =>
  await waitForPictures(clock, ui, { longest: SHORT_WAIT });

/**
 * Waits until the mod is done with each diagram that was drawn. It draws them in turn, so
 * this adds one more and waits for that.
 */
export const finishPictures = async ($: Engine, clock: MockClock) => {
  const last = await drawBlock($, "flowchart LR\n  Last", {
    requestId: "last",
  });

  const pictures = await waitForPictures(clock, last);

  if (pictures.length === 0) {
    throw new Error("The last diagram has no picture.");
  }
};

const readBytes = ({ source }: ImageProps) => {
  if ("rgba" in source) {
    return Uint8Array.fromBase64(source.rgba);
  }

  if ("png" in source) {
    return Uint8Array.fromBase64(source.png);
  }

  throw new Error("The picture has no bytes.");
};

/** The bytes of a picture, which Claude Code limits. */
export const countBytes = (picture: ImageProps) => readBytes(picture).length;

/** The pixels in a row of a picture. A PNG says it after its signature and a name. */
export const readWidth = (picture: ImageProps) => {
  const { source } = picture;

  return "rgba" in source
    ? source.width
    : new DataView(readBytes(picture).buffer).getUint32(16);
};

/** Whether nothing is in a picture. One color makes a PNG of a few bytes for each row. */
export const isBlank = (picture: ImageProps) => {
  const bytes = readBytes(picture);

  return "rgba" in picture.source
    ? bytes.every((byte, place) => byte === bytes[place % 4])
    : bytes.length < 8 * 1024;
};

/** Lists the colors of raw pixels, each as its red, green, blue and alpha. */
export const readPixels = (picture: ImageProps) => {
  const bytes = readBytes(picture);
  const colors = new Map<string, readonly number[]>();

  for (let place = 0; place < bytes.length; place += 4) {
    const color = [...bytes.subarray(place, place + 4)];
    colors.set(color.join(" "), color);
  }

  return [...colors.values()];
};

/** Chooses another theme, as a person does in `/config`. */
export const setTheme = async ($: Engine, previous: string, value: string) => {
  await $.config.set({
    previous,
    value,
    key: "theme",
    origin: { kind: "composer" },
    provider: { plugin: "engine", tier: "core" },
  });
};

/** How the innermost Text with some letters looks. */
export const readLook = async (ui: Drawn, text: string) => {
  const found = await ui.findAll({ text, type: "Text" });
  const { children: _, key: __, ...look } = found.at(-1)?.props ?? {};

  return look;
};

/** Clicks a copy button, the first one unless `index` says another. */
export const pressCopy = async (
  ui: Pick<Mounted, "findAll" | "press">,
  index = 0
) => {
  const buttons = await ui.findAll({ type: "Button" });
  const key = buttons[index]?.key;

  if (key === undefined) {
    throw new Error("There is no such button.");
  }

  await ui.press({ key });
};
