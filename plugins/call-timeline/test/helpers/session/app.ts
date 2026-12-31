import { spawn } from "node:child_process";
import { once } from "node:events";
import { writeFile } from "node:fs/promises";
import { createInterface } from "node:readline";

import type { RenderElement } from "claude-code";
import { z } from "zod";

import type { View } from "../../../plugin/test/views.ts";
import { PANE } from "../../../src/pane-keys.ts";
import { findPart, partSchema } from "./parts.ts";
import { PLUGIN } from "./session.ts";
import type { Session } from "./session.ts";

/** An app that shows panes in its own way. */
export type Surface = Exclude<View["app"], "terminal">;

const ENTRY_POINTS = {
  desktop: "claude-desktop",
  vscode: "claude-vscode",
} satisfies Record<Surface, string>;

const CLIENT = "session";

const lineSchema = z.discriminatedUnion("type", [
  z.object({
    response: z.object({
      error: z.string().optional(),
      request_id: z.string(),
      response: z.unknown(),
    }),
    type: z.literal("control_response"),
  }),
  z.object({ session_id: z.string(), type: z.literal("result") }),
]);

const drawnSchema = z.object({ tree: z.custom<RenderElement>() });

const LONGEST_MESSAGE = 5000;

const parseLine = (line: string) => {
  try {
    return lineSchema.safeParse(JSON.parse(line)).data ?? null;
  } catch {
    return null;
  }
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

type Request =
  | Pressed
  | { readonly subtype: "initialize" }
  | {
      readonly answers: readonly string[];
      readonly client_id: string;
      readonly subtype: "ui_attach";
      readonly surface: Surface;
      readonly viewport: Viewport;
    }
  | {
      readonly client_id: string;
      readonly component: "Pane";
      readonly instance_id: string;
      readonly props: PaneProps;
      readonly subtype: "ui_render";
      readonly surface: Surface;
      readonly viewport: Viewport;
    };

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
    };

const createViewport = ({ columns, rows }: View) =>
  ({ columns, rows, isFullscreen: true, locale: "en" }) satisfies Viewport;

type AppOptions = {
  /** More arguments for the command `claude`. */
  readonly args: readonly string[];
  /** Where to store what helps to find out why something went wrong. */
  readonly results: string;
  readonly session: Session;
  readonly surface: Surface;
};

/**
 * Starts the Claude Code that is installed, the way the desktop app and VS Code do: as a
 * program that exchanges messages with the app. The app asks it for the drawing of the
 * pane, and tells it what the person presses. None of these messages is documented.
 *
 * When Claude Code ends by itself, everything that waits for an answer fails at once, and
 * says so.
 */
export const openApp = ({ args, results, session, surface }: AppOptions) => {
  const { env, project } = session.home;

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
      PLUGIN,
      "--permission-mode",
      "default",
      "--debug-file",
      `${results}-debug.log`,
      ...session.args,
      ...args,
    ],
    {
      cwd: project,
      env: { ...env, CLAUDE_CODE_ENTRYPOINT: ENTRY_POINTS[surface] },
      stdio: ["pipe", "pipe", "inherit"],
    }
  );

  const waitForEnd = async () => {
    await once(claude, "exit");

    throw new Error(
      `Claude Code has ended with ${claude.exitCode ?? claude.signalCode}. What it said is in ${results}-messages.log and ${results}-debug.log.`
    );
  };

  const end = waitForEnd();
  end.catch(() => null);

  const messages: string[] = [];
  const questions = new Map<string, PromiseWithResolvers<unknown>>();
  let turn = Promise.withResolvers<string>();
  let lastDrawing = "";

  const record = (sender: "app" | "claude", text: string) => {
    const shortened =
      text.length > LONGEST_MESSAGE
        ? `${text.slice(0, LONGEST_MESSAGE)}…`
        : text;

    messages.push(`${sender}: ${shortened}\n`);
  };

  claude.stdin.on("error", ({ message }) => {
    record("app", message);
  });

  createInterface({ input: claude.stdout }).on("line", (line) => {
    record("claude", line);
    lastDrawing = line.includes('"tree":') ? line : lastDrawing;
    const data = parseLine(line);

    if (data?.type === "result") {
      turn.resolve(data.session_id);
    } else if (data !== null) {
      const { error, request_id: id, response } = data.response;
      const question = questions.get(id);

      if (error === undefined) {
        question?.resolve(response);
      } else {
        question?.reject(new Error(error));
      }
    }
  });

  const send = (message: Message) => {
    const text = JSON.stringify(message);
    record("app", text);
    claude.stdin.write(`${text}\n`);
  };

  const ask = async (request: Request) => {
    const id = `question-${questions.size + 1}`;
    const question = Promise.withResolvers<unknown>();
    questions.set(id, question);
    send({ request, request_id: id, type: "control_request" });

    return await Promise.race([question.promise, end]);
  };

  const draw = async (view: View) => {
    const { columns, placement, rows } = view;

    const { tree } = drawnSchema.parse(
      await ask({
        surface,
        client_id: CLIENT,
        component: "Pane",
        instance_id: PANE,
        props: {
          columns,
          placement,
          rows,
          bodyColumns: columns,
          bodyRows: rows,
          focused: false,
          isFocused: false,
          scroll: { bodyRows: rows, contentRows: rows, offset: 0 },
          title: "Timeline",
          view: {},
        },
        subtype: "ui_render",
        viewport: createViewport(view),
      })
    );

    return tree;
  };

  const read = async (view: View) => partSchema.parse(await draw(view));

  const press = async (view: View, key: string, how: Press) => {
    const { press: handler = null } = findPart(await read(view), key) ?? {};

    if (handler === null) {
      throw new Error(`The pane has nothing to press with the key ${key}.`);
    }

    await ask({ key, surface, client_id: CLIENT, ...handler, ...how });
  };

  return {
    draw,
    read,
    attach: async (view: View) => {
      await ask({ subtype: "initialize" });

      await ask({
        surface,
        answers: ["ui_copy"],
        client_id: CLIENT,
        subtype: "ui_attach",
        viewport: createViewport(view),
      });
    },
    choose: async (view: View, key: string, value: string) => {
      await press(view, key, { subtype: "ui_select", value });
    },
    close: async () => {
      claude.kill();
      await Promise.allSettled([end]);

      await writeFile(`${results}-messages.log`, messages);
      await writeFile(`${results}-last-drawing.json`, lastDrawing);
    },
    press: async (view: View, key: string) => {
      await press(view, key, { subtype: "ui_press" });
    },
    say: async (words: string) => {
      turn = Promise.withResolvers();

      send({
        message: { content: words, role: "user" },
        parent_tool_use_id: null,
        session_id: "",
        type: "user",
      });

      return await Promise.race([turn.promise, end]);
    },
  };
};

/** A Claude Code that an app talks to. */
export type App = ReturnType<typeof openApp>;
