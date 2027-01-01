import { spawn } from "node:child_process";
import { once } from "node:events";
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { createInterface } from "node:readline";

import type { PromptFillMode, RenderElement, RenderPropsOf } from "claude-code";
import { z } from "zod";

import type { View } from "./drawing.ts";
import { createLog, waitForMod } from "./mod-log.ts";
import type { Site } from "./mod.ts";
import { findPart, partSchema, readText } from "./parts.ts";
import type { Part } from "./parts.ts";
import type { Session } from "./session.ts";
import { START_TIMEOUT, waitForText } from "./wait.ts";

/** An app that shows what a mod draws in its own way. */
export type Surface = Exclude<View["app"], "terminal">;

type Room = Omit<View, "app" | "window">;

/** Such an app, and the room that it gives to the mod. */
export type AppView = Room & { readonly app: Surface };

const ENTRY_POINTS = {
  desktop: "claude-desktop",
  vscode: "claude-vscode",
} satisfies Record<Surface, string>;

const CLIENT = "session";

const answerSchema = z.discriminatedUnion("subtype", [
  z.object({
    request_id: z.string(),
    response: z.unknown(),
    subtype: z.literal("success"),
  }),
  z.object({
    error: z.string(),
    request_id: z.string(),
    subtype: z.literal("error"),
  }),
]);

const fillSchema = z.object({
  request: z.object({
    mode: z.enum(["append", "insert", "replace"]),
    subtype: z.literal("ui_prompt_fill"),
    text: z.string(),
  }),
  request_id: z.string(),
  type: z.literal("control_request"),
});

const messageSchema = z.discriminatedUnion("type", [
  fillSchema,
  z.object({ response: answerSchema, type: z.literal("control_response") }),
  z.object({ session_id: z.string(), type: z.literal("result") }),
  z.object({ shown_id: z.string().nullable(), type: z.literal("system") }),
]);

const expectedSchema = z.union([
  z.looseObject({ type: z.enum(["control_response", "result"]) }),
  z.looseObject({
    request: z.looseObject({ subtype: z.literal("ui_prompt_fill") }),
    type: z.literal("control_request"),
  }),
  z.looseObject({ subtype: z.literal("ui_panes"), type: z.literal("system") }),
]);

const kindSchema = z.looseObject({ type: z.string() });

const drawnSchema = z.object({
  tree: z.custom<RenderElement>(
    (tree) => kindSchema.safeParse(tree).success,
    "This isn't a drawing"
  ),
});

const pressedSchema = z.object({ handled: z.boolean() });

const clientsSchema = z.looseObject({ hash: z.string() });

/**
 * The code of each `Client` of a mod, as Claude Code gives it to the desktop app. Only the app
 * knows what the rest of it means.
 */
export type Clients = z.infer<typeof clientsSchema>;

const LONGEST_MESSAGE = 5000;

const parseLine = (line: string) => {
  try {
    return expectedSchema.parse(JSON.parse(line));
  } catch {
    return null;
  }
};

const readMessage = (line: string) => {
  const message = parseLine(line);

  if (message === null) {
    return null;
  }

  const { data, error } = messageSchema.safeParse(message);

  if (error !== undefined) {
    throw new Error(
      `Claude Code sent a "${message.type}" in a form that is new:\n${z.prettifyError(error)}`
    );
  }

  return data;
};

type Viewport = {
  readonly columns: number;
  readonly isFullscreen: boolean;
  readonly locale: string;
  readonly rows: number;
};

type Press =
  | { readonly subtype: "ui_press" }
  | { readonly subtype: "ui_select"; readonly value: string };

type Pressed = Press & {
  readonly client_id: string;
  readonly handle: number;
  readonly key: string;
  readonly plugin: string;
  readonly surface: Surface;
};

type PaneProps = {
  readonly bodyColumns: number;
  readonly bodyRows: number;
  readonly columns: number;
  readonly focused: boolean;
  readonly isFocused: boolean;
  readonly placement: View["placement"];
  readonly rows: number;
  readonly scroll: {
    readonly bodyRows: number;
    readonly contentRows: number;
    readonly offset: number;
  };
  readonly title: string;
  readonly view: Readonly<Record<string, never>>;
};

type DescribedSite =
  | {
      readonly component: "AbovePrompt";
      readonly instance_id: "above-prompt";
      readonly props: RenderPropsOf["AbovePrompt"];
    }
  | {
      readonly component: "Pane";
      readonly instance_id: string;
      readonly props: PaneProps;
    };

type Request =
  | Pressed
  | { readonly subtype: "initialize" }
  | { readonly plugin: string; readonly subtype: "ui_client_module" }
  | {
      readonly answers: readonly string[];
      readonly client_id: string;
      readonly subtype: "ui_attach";
      readonly surface: Surface;
      readonly viewport: Viewport;
    }
  | (DescribedSite & {
      readonly client_id: string;
      readonly subtype: "ui_render";
      readonly surface: Surface;
      readonly viewport: Viewport;
    });

type Message =
  | {
      readonly message: { readonly content: string; readonly role: "user" };
      readonly parent_tool_use_id: null;
      readonly session_id: string;
      readonly type: "user";
    }
  | {
      readonly request: Request;
      readonly request_id: string;
      readonly type: "control_request";
    }
  | {
      readonly response: {
        readonly request_id: string;
        readonly response: { readonly filled: true };
        readonly subtype: "success";
      };
      readonly type: "control_response";
    };

const createViewport = ({ columns, rows }: Room) =>
  ({ columns, rows, isFullscreen: true, locale: "en" }) satisfies Viewport;

const describeSite = (
  site: Site,
  { columns, placement, rows }: Room,
  isWorking: boolean
) => {
  if (site.component === "AbovePrompt") {
    return {
      component: "AbovePrompt",
      instance_id: "above-prompt",
      props: {
        isWorking,
        bodyColumns: columns,
        hasSurvey: false,
        isCollapsed: false,
        isFocused: false,
        maxRows: rows,
        scroll: { bodyRows: rows, offset: 0 },
        view: {},
      },
    } satisfies DescribedSite;
  }

  return {
    component: "Pane",
    instance_id: site.id,
    props: {
      columns,
      placement,
      rows,
      bodyColumns: columns,
      bodyRows: rows,
      focused: false,
      isFocused: false,
      scroll: { bodyRows: rows, contentRows: rows, offset: 0 },
      title: site.title,
      view: {},
    },
  } satisfies DescribedSite;
};

type AppOptions = {
  /** More arguments for the command `claude`. */
  readonly args?: readonly string[];
  /**
   * How the path of each file begins that helps to find out why something went wrong, such as
   * `out/claude-1`. Each start needs its own.
   */
  readonly results: string;
  readonly session: Session;
  readonly view: AppView;
};

type Fill = { readonly mode: PromptFillMode; readonly text: string };

/** A Claude Code that an app talks to, with the mod in it. */
export type App = {
  /** Chooses a value in the part of the mod that has a key, such as a filter. */
  readonly choose: (key: string, value: string) => Promise<void>;
  /** Ends Claude Code. The session stays, and can go on in another app. */
  readonly close: () => Promise<void>;
  /** Asks for what the mod draws here, or would draw at another size. */
  readonly draw: (view?: Room) => Promise<RenderElement>;
  /**
   * What the mod has put in the prompt box of the app so far, in order. After a press, the
   * text is there as soon as `press` is done. This is only what reached the app. How an app
   * joins it with a draft is the app's own code, which doesn't run here.
   */
  readonly fills: readonly Fill[];
  /**
   * Presses the part of the mod that has a key. The old drawing can stay for a moment after
   * that, so wait for the change that you expect.
   */
  readonly press: (key: string) => Promise<void>;
  /**
   * Reads what the mod shows here. Empty when it shows nothing. Each text begins on a line of
   * its own, also when the app draws it beside another one. Markdown is as the mod wrote it.
   * What a `Client` draws is missing, because only the app itself runs that.
   */
  readonly read: () => Promise<string>;
  /** Asks for the code of each `Client` of the mod. It fails when the mod has none. */
  readonly readClients: () => Promise<Clients>;
  /**
   * Asks for what the mod draws here, in a form in which `findPart` finds its parts. Claude
   * Code draws a pane also while it's closed.
   */
  readonly readParts: () => Promise<Part>;
  /**
   * Sends a prompt or a command, and waits until its turn is over. It gives the ID of the
   * session. Say one at a time.
   */
  readonly say: (words: string) => Promise<string>;
  /** Waits until the mod shows a text. */
  readonly waitFor: (text: string) => Promise<void>;
};

/**
 * Starts the Claude Code that is installed, the way the desktop app and VS Code do: as a
 * program that exchanges messages with the app. The app asks it for what the mod draws,
 * tells it what the person presses, and takes what the mod puts in the prompt box. None of
 * these messages is documented. It waits until the mod is ready.
 *
 * Claude Code draws a pane for whoever asks, also while it's closed. But it tells the app
 * which pane to show, and `read` goes by that.
 *
 * When Claude Code ends by itself, or sends a message in another form, everything that waits
 * for an answer fails at once, and says so. If it doesn't answer at its start, it's ended.
 */
export const openApp = async ({
  args = [],
  results,
  session,
  view: opened,
}: AppOptions) => {
  const { home, mod } = session;
  const { env, project } = home;
  const { app: surface, placement } = opened;

  if (mod.site.component === "Pane" && placement === undefined) {
    throw new Error(
      `${mod.name} draws in a pane. Say with placement where the app has put it.`
    );
  }

  const log = await createLog(results);

  const claude = spawn(
    // oxlint-disable-next-line sonarjs/no-os-command-from-path -- It runs the Claude Code that the person has.
    "claude",
    [
      "--print",
      "--verbose",
      "--input-format",
      "stream-json",
      "--output-format",
      "stream-json",
      "--plugin-dir",
      path.join(mod.root, "plugin"),
      "--permission-mode",
      "default",
      "--debug-file",
      log,
      ...session.args,
      ...args,
    ],
    {
      cwd: project,
      env: { ...env, CLAUDE_CODE_ENTRYPOINT: ENTRY_POINTS[surface] },
      stdio: ["pipe", "pipe", "inherit"],
    }
  );

  const logs = `What it said is in ${results}-messages.log and ${log}.`;

  const waitForEnd = async () => {
    await once(claude, "exit");

    throw new Error(
      `Claude Code has ended with ${claude.exitCode ?? claude.signalCode}. ${logs}`
    );
  };

  const fills: Fill[] = [];
  const messages: string[] = [];
  const questions = new Map<string, PromiseWithResolvers<unknown>>();
  let turn: PromiseWithResolvers<string> | null = null;
  let lastDrawing = "";
  let shownPane: string | null = null;

  const record = (sender: "app" | "claude", text: string) => {
    const shortened =
      text.length > LONGEST_MESSAGE
        ? `${text.slice(0, LONGEST_MESSAGE)}…`
        : text;

    messages.push(`${sender}: ${shortened}\n`);
  };

  const recordError = ({ message }: Error) => {
    record("app", message);
  };

  const end = waitForEnd();
  end.catch(recordError);

  const mistake = Promise.withResolvers<never>();
  mistake.promise.catch(recordError);

  const answer = (response: z.infer<typeof answerSchema>) => {
    const question = questions.get(response.request_id);

    if (response.subtype === "success") {
      question?.resolve(response.response);
    } else {
      question?.reject(new Error(response.error));
    }
  };

  const waitFor = async <Value>(promise: Promise<Value>) =>
    await Promise.race([promise, end, mistake.promise]);

  const send = (message: Message) => {
    const text = JSON.stringify(message);
    record("app", text);
    claude.stdin.write(`${text}\n`);
  };

  const fill = ({ request, request_id: id }: z.infer<typeof fillSchema>) => {
    const { mode, text } = request;
    fills.push({ mode, text });

    send({
      response: {
        request_id: id,
        response: { filled: true },
        subtype: "success",
      },
      type: "control_response",
    });
  };

  claude.stdin.on("error", recordError);

  createInterface({ input: claude.stdout }).on("line", (line) => {
    record("claude", line);
    lastDrawing = line.includes('"tree":') ? line : lastDrawing;

    try {
      const message = readMessage(line);

      if (message?.type === "result") {
        turn?.resolve(message.session_id);
        turn = null;
      } else if (message?.type === "control_request") {
        fill(message);
      } else if (message?.type === "system") {
        shownPane = message.shown_id;
      } else if (message !== null) {
        answer(message.response);
      }
    } catch (error) {
      mistake.reject(error);
    }
  });

  const ask = async (request: Request) => {
    const id = `question-${questions.size + 1}`;
    const question = Promise.withResolvers<unknown>();
    questions.set(id, question);
    send({ request, request_id: id, type: "control_request" });

    return await waitFor(question.promise);
  };

  const draw = async (view: Room = opened) => {
    const { tree } = drawnSchema.parse(
      await ask({
        surface,
        client_id: CLIENT,
        ...describeSite(mod.site, { ...opened, ...view }, turn !== null),
        subtype: "ui_render",
        viewport: createViewport(view),
      })
    );

    return tree;
  };

  const readParts = async () => partSchema.parse(await draw());

  const read = async () => {
    const part = await readParts();

    const isShown =
      mod.site.component === "AbovePrompt" || mod.site.id === shownPane;

    return isShown ? readText(part, surface) : "";
  };

  const press = async (key: string, how: Press) => {
    const { press: handler = null } = findPart(await readParts(), key) ?? {};

    if (handler === null) {
      throw new Error(`${mod.name} has nothing to press with the key ${key}.`);
    }

    const { handled } = pressedSchema.parse(
      await ask({ key, surface, client_id: CLIENT, ...handler, ...how })
    );

    if (!handled) {
      throw new Error(`${mod.name} didn't get the press of ${key}.`);
    }
  };

  const close = async () => {
    claude.kill();
    await Promise.allSettled([end]);

    await writeFile(`${results}-messages.log`, messages);
    await writeFile(`${results}-last-drawing.json`, lastDrawing);
  };

  const attach = async () => {
    const limit = setTimeout(() => {
      mistake.reject(
        new Error(`Claude Code didn't answer at its start. ${logs}`)
      );
    }, START_TIMEOUT);

    try {
      await ask({ subtype: "initialize" });

      await ask({
        surface,
        answers: ["ui_prompt_fill"],
        client_id: CLIENT,
        subtype: "ui_attach",
        viewport: createViewport(opened),
      });
    } finally {
      clearTimeout(limit);
    }
  };

  try {
    await attach();
    await waitFor(waitForMod(log, mod.name));
  } catch (error) {
    await close();
    throw error;
  }

  const app: App = {
    close,
    draw,
    fills,
    read,
    readParts,
    choose: async (key, value) => {
      await press(key, { subtype: "ui_select", value });
    },
    press: async (key) => {
      await press(key, { subtype: "ui_press" });
    },
    readClients: async () =>
      clientsSchema.parse(
        await ask({ plugin: mod.name, subtype: "ui_client_module" })
      ),
    say: async (words) => {
      if (turn !== null) {
        throw new Error(
          `Claude is still at its last turn. Say one at a time, and wait for each.`
        );
      }

      turn = Promise.withResolvers();

      send({
        message: { content: words, role: "user" },
        parent_tool_use_id: null,
        session_id: "",
        type: "user",
      });

      return await waitFor(turn.promise);
    },
    waitFor: async (text) => {
      await waitForText(mod.name, text, read);
    },
  };

  return app;
};
