import { readFile, readdir } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";

import { expect } from "@playwright/test";
import { z } from "zod";

import type { Mode } from "../drawing.ts";
import type { Mod } from "../mod.ts";
import { findOutside } from "./outside.ts";
import { createPage } from "./page.ts";
import { checkRoom } from "./room.ts";
import type { Show } from "./room.ts";

const EXTENSIONS = path.join(homedir(), ".vscode/extensions");

const APP = "/Applications/Visual Studio Code.app/Contents/Resources/app";
const THEMES = `${APP}/extensions/theme-defaults/themes`;
const FRAME = `${APP}/out/vs/workbench/contrib/webview/browser/pre/index.html`;
const FRAME_STYLES = /defaultStyles\.textContent = `(?<styles>[^`]*)`/u;

const TIMEOUT = 10_000;
const FONTS = "-apple-system, BlinkMacSystemFont, sans-serif";

const WHOLE_LIST = `
  [data-engine-surface], [data-engine-panes] { max-height: none !important; }
  [data-engine-pane] { flex: none !important; max-height: 1200px !important; }
`;

const themeSchema = z.object({
  colors: z.record(z.string(), z.string().nullable()).default({}),
  include: z.string().optional(),
});

type Colors = Readonly<Record<string, string | null>>;

const COMMA_AT_END = /,\s*(?<end>[\]}])/gu;

const readColors: (file: string) => Promise<Colors> = async (file) => {
  const text = await readFile(file, "utf-8");

  const lines = text
    .split("\n")
    .filter((line) => !line.trim().startsWith("//"));

  const { colors, include } = themeSchema.parse(
    JSON.parse(lines.join("").replaceAll(COMMA_AT_END, "$<end>"))
  );

  return include === undefined
    ? colors
    : {
        ...(await readColors(path.join(path.dirname(file), include))),
        ...colors,
      };
};

const { compare: compareVersions } = new Intl.Collator("en", { numeric: true });

/** Finds the folder of the newest Claude Code extension that is installed. */
export const findExtension = async () => {
  const names = await readdir(EXTENSIONS);

  const newest = names
    .filter((name) => name.startsWith("anthropic.claude-code-"))
    .toSorted(compareVersions)
    .at(-1);

  if (newest === undefined) {
    throw new Error(`There is no Claude Code extension in ${EXTENSIONS}.`);
  }

  return path.join(EXTENSIONS, newest);
};

const openVsCode = async () => {
  const extension = await findExtension();

  return {
    colors: {
      dark: await readColors(path.join(THEMES, "dark_modern.json")),
      light: await readColors(path.join(THEMES, "light_modern.json")),
    },
    folder: path.join(extension, "webview"),
    styles: await readStyles(),
  };
};

const readStyles = async () => {
  const frame = await readFile(FRAME, "utf-8");
  const styles = FRAME_STYLES.exec(frame)?.groups?.["styles"];

  if (styles === undefined) {
    throw new Error(
      `This version of VS Code no longer has the styles of a page where packages/mod-testing/src/pictures/vscode.ts looks for them: ${FRAME}`
    );
  }

  return styles;
};

let opened: ReturnType<typeof openVsCode> | undefined;

type PageProps = {
  readonly colors: Colors;
  readonly mode: Mode;
  readonly styles: string;
};

const writePage = ({ colors, mode, styles }: PageProps) => {
  const variables = Object.entries({
    ...colors,
    "chat-font-family": FONTS,
    "chat-font-size": "13px",
    "editor-font-family": "Menlo, Monaco, 'Courier New', monospace",
    "editor-font-size": "12px",
    "font-family": FONTS,
    "font-size": "13px",
  }).map(([name, value]) => `--vscode-${name.replaceAll(".", "-")}: ${value};`);

  return `<!doctype html>
<html style="${variables.join(" ")}">
  <head><style>${styles}</style><link rel="stylesheet" href="/newLook.css"></head>
  <body class="vscode-${mode}" data-look="new" data-vscode-theme-kind="vscode-${mode}">
    <pre id="claude-error"></pre>
    <div id="root"></div>
    <script>
      window.IS_SIDEBAR = true;
      window.IS_FULL_EDITOR = false;
      window.IS_SESSION_LIST_ONLY = false;
      window.acquireVsCodeApi = () => ({
        getState() {},
        postMessage(message) { window.tellHost(JSON.stringify(message)); },
        setState() {},
      });
    </script>
    <script src="/index.js" type="module"></script>
  </body>
</html>`;
};

const findContent = (pane: Element) => {
  const { height, width, x, y } = pane.getBoundingClientRect();

  const bottoms = [...pane.children].map(
    (child) => child.getBoundingClientRect().bottom - y
  );

  const end = Math.min(height, Math.max(...bottoms) + 8);

  return { height: Math.floor(end), width, x, y };
};

const requestSchema = z.object({
  request: z.looseObject({ type: z.string() }),
  requestId: z.string(),
  type: z.literal("request"),
});

const renderSchema = z.object({
  props: z.object({
    bodyColumns: z.number(),
    placement: z.enum(["dock", "inline"]),
    scroll: z.object({ bodyRows: z.number() }),
  }),
});

const NOTHING_CONNECTED = { status: "disconnected" };

const ANSWERS = {
  get_claude_state: { config: { agents: [], commands: [], models: [] } },
  get_code_colors: { boldKeywords: false, colors: {}, ownColors: {} },
  init: {
    state: {
      authStatus: { authMethod: "claudeai", email: null },
      chromeMcpState: NOTHING_CONNECTED,
      claudeSettings: { applied: {}, effective: {}, errors: [], sources: [] },
      defaultCwd: "/shop",
      experimentGates: {},
      initialPermissionMode: "default",
      modelSetting: "default",
      openNewInTab: false,
      platform: "macos",
      remoteControlState: NOTHING_CONNECTED,
      settings: {},
      thinkingLevel: "none",
    },
  },
  list_sessions_request: { sessions: [] },
};

const listAnswers = ({ name, site }: Mod) => {
  const open = site.component === "Pane" ? [site] : [];

  const panes = {
    focusRequestedId: null,
    focusedId: null,
    panes: open.map(({ id, title }) => ({ id, title, plugin: name })),
    shownId: open[0]?.id ?? null,
  };

  return new Map<string, object>(
    Object.entries({
      ...ANSWERS,
      engine_ui_attach: { snapshot: { panes, statuses: [], toasts: [] } },
      engine_ui_panes: { roster: panes },
      engine_ui_state: { available: true, hooked: [site.component] },
    })
  );
};

/**
 * Shows a pane with the page of the VS Code extension that is installed, unchanged. This
 * plays the extension, with which the page exchanges messages: it says that one pane is
 * open, and gives its drawing when the page asks for it. It answers the page's other
 * questions as far as the page needs that to start.
 *
 * Before the page has the drawing, the pane says so. So the drawing is there once the pane
 * has another text.
 *
 * VS Code shows some lines of a pane at a time. Here it shows more of them, so that
 * nobody has to scroll in a picture.
 */
export const showInVsCode: Show = async (
  browser,
  { mod, mode, tree, view }
) => {
  opened ??= openVsCode();
  const { colors, folder, styles } = await opened;

  const { errors, page, waitUntilLoaded } = await createPage(browser, {
    html: writePage({ colors: colors[mode], mode, styles }),
    read: async (file) =>
      await readFile(path.join(folder, file)).catch(() => null),
    mode,
    view,
  });

  const site = page.locator("[data-engine-pane]");
  const answers = listAnswers(mod);
  const questions = new Set<string>();
  const asked = Promise.withResolvers<z.infer<typeof renderSchema>["props"]>();
  let before: Promise<string | null> | undefined;

  await page.exposeFunction("tellHost", async (text: string) => {
    const { data } = requestSchema.safeParse(JSON.parse(text));

    if (data === undefined) {
      return;
    }

    const { request, requestId } = data;
    questions.add(request.type);
    const isDrawn = request.type === "engine_ui_render";

    if (isDrawn) {
      asked.resolve(renderSchema.parse(request).props);
      before ??= site.textContent();
      await before;
    }

    const answer = isDrawn
      ? { drawnBy: [mod.name], hooked: true, tree }
      : answers.get(request.type);

    await page.evaluate(
      (reply) => {
        window.postMessage(reply, "*");
      },
      {
        message: {
          requestId,
          response: { type: `${request.type}_response`, ...answer },
          type: "response",
        },
        type: "from-extension",
      }
    );
  });
  await page.goto("/");

  const hasNewText = async () =>
    before !== undefined && (await site.textContent()) !== (await before);

  try {
    await expect.poll(hasNewText, { timeout: TIMEOUT }).toBe(true);
  } catch (error) {
    throw new Error(
      [
        ...errors,
        `This version of the VS Code extension no longer shows what a mod draws, with the answers in packages/mod-testing/src/pictures/vscode.ts. Its page asked for: ${[...questions].join(", ")}.`,
      ].join("\n"),
      { cause: error }
    );
  }

  const { bodyColumns: columns, placement, scroll } = await asked.promise;
  checkRoom(view, { columns, placement, rows: scroll.bodyRows }, errors);
  await page.addStyleTag({ content: WHOLE_LIST });
  await waitUntilLoaded();
  errors.push(...(await site.evaluate(findOutside)));

  return {
    page,
    site,
    clip: await site.evaluate(findContent),
    problems: errors,
  };
};
