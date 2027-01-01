import { readFile, readdir } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";

import { expect } from "@playwright/test";
import type { Page } from "@playwright/test";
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

const FONTS = {
  chatFontFamily:
    "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
  chatFontSize: 13,
  editorFontFamily: "monospace",
  editorFontSize: 12,
  editorFontWeight: "normal",
  isEditorFontSizeSet: false,
  transcriptWidth: 1280,
};

const WHOLE_PANE = `
  [data-engine-surface], [data-engine-panes] { max-height: none !important; }
  [data-engine-pane] { flex: none !important; max-height: 1200px !important; }
`;

const ABOVE_PROMPT = `
  [data-clawd] { display: none !important; }
  [data-engine-surface]:not(:has([data-engine-site])) { animation: none !important; }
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
    "editor-font-family": "Menlo, Monaco, 'Courier New', monospace",
    "editor-font-size": "12px",
    "font-family": "-apple-system, BlinkMacSystemFont, sans-serif",
    "font-size": "13px",
  }).map(([name, value]) => `--vscode-${name.replaceAll(".", "-")}: ${value};`);

  return `<!doctype html>
<html style="${variables.join(" ")}">
  <head><style>${styles}</style><link rel="stylesheet" href="/newLook.css"><style id="claude-font-configuration">:root {}</style></head>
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

const findContent = (part: Element) => {
  const { height, width, x, y } = part.getBoundingClientRect();
  const { clientWidth: room } = part.parentElement ?? part;

  const bottoms = [...part.children].map(
    (child) => child.getBoundingClientRect().bottom - y
  );

  const end = Math.min(height, Math.max(...bottoms) + 8);

  return { height: Math.floor(end), width: Math.min(width, room), x, y };
};

const requestSchema = z.object({
  request: z.looseObject({ type: z.string() }),
  requestId: z.string(),
  type: z.literal("request"),
});

const renderSchema = z.object({
  props: z.object({
    bodyColumns: z.number(),
    placement: z.enum(["dock", "inline"]).optional(),
    scroll: z.object({ bodyRows: z.number() }),
  }),
});

type Message =
  | {
      readonly channelId: string;
      readonly request: {
        readonly fontConfig: typeof FONTS;
        readonly type: "font_configuration_changed";
      };
      readonly requestId: string;
      readonly type: "request";
    }
  | {
      readonly requestId: string;
      readonly response: { readonly type: string };
      readonly type: "response";
    };

const tellPage = async (page: Page, message: Message) => {
  await page.evaluate(
    (told) => {
      window.postMessage(told, "*");
    },
    { message, type: "from-extension" }
  );
};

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
 * Shows what a mod drew with the page of the VS Code extension that is installed, unchanged.
 * This plays the extension, with which the page exchanges messages: it says where the mod
 * draws, and gives its drawing when the page asks for it. It answers the page's other
 * questions as far as the page needs that to start.
 *
 * Before the page has the drawing, a pane says so. So the drawing is there once the pane has
 * another text. Above the prompt box, there is nothing before that.
 *
 * VS Code shows some lines of a mod at a time. In a pane it shows more of them here, so that
 * nobody has to scroll in a picture. The page then asks again, for a pane as high as that. So
 * the room is the one in its first question. Above the prompt box, the picture ends where the app
 * does, because VS Code also draws the buttons flatter when a mod is too high.
 *
 * The page measures the columns of a mod with the fonts that the extension tells it, so it gets
 * the same ones here.
 *
 * VS Code keeps 8 pixels for a scrollbar that it draws itself, so a mod gets less room. The
 * tests start their browser so that it shows scrollbars, because it hides them otherwise.
 * Above the prompt box, another 8 pixels beside the frame are for all mods together. They
 * aren't in the picture.
 *
 * The page is at its start, where a small figure stands on the mod. It's hidden here, because
 * it isn't there once the person has talked to Claude. The top edge of the place above the
 * prompt box fades until the page finds out that nothing in it scrolls. It looks when the
 * fading starts, and can miss that while it loads itself. So the fading starts with the mod.
 */
export const showInVsCode: Show = async (
  browser,
  { mod, mode, tree, view }
) => {
  opened ??= openVsCode();
  const { colors, folder, styles } = await opened;

  const isPane = mod.site.component === "Pane";

  const { errors, page, waitUntilLoaded } = await createPage(browser, {
    html: writePage({
      mode,
      colors: colors[mode],
      styles: isPane ? styles : `${styles}${ABOVE_PROMPT}`,
    }),
    read: async (file) =>
      await readFile(path.join(folder, file)).catch(() => null),
    mode,
    view,
  });

  const site = page.locator(
    isPane ? "[data-engine-pane]" : "[data-engine-site]"
  );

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
      before ??= isPane ? site.textContent() : Promise.resolve(null);
      await before;
    }

    const answer = isDrawn
      ? { drawnBy: [mod.name], hooked: true, tree }
      : answers.get(request.type);

    if (request.type === "init") {
      await tellPage(page, {
        channelId: "",
        request: { fontConfig: FONTS, type: "font_configuration_changed" },
        requestId: "",
        type: "request",
      });
    }

    await tellPage(page, {
      requestId,
      response: { type: `${request.type}_response`, ...answer },
      type: "response",
    });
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

  if (isPane) {
    await page.addStyleTag({ content: WHOLE_PANE });
  }

  await waitUntilLoaded();
  errors.push(...(await site.evaluate(findOutside)));

  const part = isPane ? site : page.locator("[data-engine-surface]");

  return {
    page,
    site,
    clip: await part.evaluate(findContent),
    problems: errors,
  };
};
