import type { Browser } from "@playwright/test";
import type { RenderElement } from "claude-code";

import type { Drawing, Mode } from "../../../plugin/test/views.ts";
import { openArchive } from "./archive.ts";
import { findParts } from "./desktop-parts.ts";
import type { Parts } from "./desktop-parts.ts";
import { findOutside } from "./outside.ts";
import { createPage } from "./page.ts";
import { checkRoom } from "./room.ts";
import type { Draw, Opened } from "./room.ts";

const FILES = "/Applications/Claude.app/Contents/Resources/ion-dist.asar";
const PAGE_MARGIN = 16;

/** Opens the files of the desktop app that is installed. */
export const openFiles = async () => await openArchive(FILES);

const openDesktop = async () => {
  const archive = await openFiles();
  const index = String(await archive.read("/index.html"));
  const styles = index.match(/<link[^>]+href="[^"]+\.css"[^>]*>/gu);

  if (styles === null) {
    throw new Error(
      "This version of the desktop app no longer has its style sheets where test/helpers/apps/desktop.ts looks for them."
    );
  }

  return { parts: await findParts(archive), archive, styles };
};

let opened: ReturnType<typeof openDesktop> | undefined;

type Page = {
  readonly mode: Mode;
  readonly styles: readonly string[];
  readonly width: number;
};

const writePage = ({ mode, styles, width }: Page) => `<!doctype html>
<html class="cds-root" data-font="anthropic" data-mode="${mode}" data-theme="claude" lang="en">
  <head>${styles.join("")}</head>
  <body class="epitaxy-root bg-surface-1 text-primary font-sans" style="margin: 0">
    <div id="picture" style="padding: ${PAGE_MARGIN}px; width: ${width}px">
      <div class="min-h-0 min-w-0 text-body text-primary"><div id="pane"></div></div>
    </div>
    <div id="code"></div>
  </body>
</html>`;

type Component = { readonly isComponent: true };

type ReactElement = {
  readonly $$typeof: symbol;
  readonly key: null;
  readonly props: object;
  readonly ref: null;
  readonly type: Component;
};

type App = {
  readonly account: { readonly Provider: Component };
  readonly codeBlocks: Component;
  readonly configuration: Component;
  readonly createRoot: (host: Element | null) => {
    readonly render: (element: ReactElement) => void;
  };
  readonly designRoot: Component;
  readonly draw: (
    pane: Element | null,
    tree: RenderElement,
    options: { readonly handlers: Readonly<Record<string, never>> }
  ) => readonly unknown[];
  readonly queries: Component;
  readonly queryClient: new () => object;
  readonly translations: Component;
};

type Mounted = {
  readonly mode: Mode;
  readonly parts: Parts;
  readonly tree: RenderElement;
};

/* oxlint-disable unicorn/consistent-function-scoping -- The page gets the function alone, without what is around it. */
const mountInPage = async ({ mode, parts, tree }: Mounted) => {
  const found = await Promise.all(
    Object.entries(parts).map(async ([part, { name, path }]) => {
      // SAFETY: Of what the file exports, only the part is read below.
      // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- See above.
      const script = (await import(path)) as Record<string, App[keyof App]>;

      return [part, script[name]] as const;
    })
  );

  // SAFETY: `findParts` found each function by what it does. The app has no types.
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- See above.
  const app = Object.fromEntries(found) as App;

  const createElement = (type: Component, props: ReactElement["props"]) => ({
    $$typeof: Symbol.for("react.transitional.element"),
    key: null,
    ref: null,
    props,
    type,
  });

  const ignore = () => null;
  const pane = document.querySelector("#pane");
  const leaves = app.draw(pane, tree, { handlers: {} });

  const codeBlocks = createElement(app.codeBlocks, { leaves, onPress: ignore });

  const withQueries = createElement(app.queries, {
    children: codeBlocks,
    client: new app.queryClient(),
  });

  const withAccount = createElement(app.account.Provider, {
    children: withQueries,
    value: {},
  });

  const configured = createElement(app.configuration, {
    children: withAccount,
    config: { applicationType: "claude-dot" },
  });

  const translated = createElement(app.translations, {
    children: configured,
    locale: "en",
    messages: {},
    onError: ignore,
  });

  const root = createElement(app.designRoot, {
    children: translated,
    platform: "desktop",
    mode,
  });

  app.createRoot(document.querySelector("#code")).render(root);
  await document.fonts.ready;

  const cell = document.createElement("span");
  cell.style.cssText = "position: absolute; width: 1ch";
  pane?.after(cell);
  const { width } = cell.getBoundingClientRect();
  cell.remove();

  return Math.floor((pane?.clientWidth ?? 0) / width);
};

/* oxlint-enable unicorn/consistent-function-scoping */

/**
 * Opens the pane with the files of the desktop app that is installed, unchanged. It runs
 * only the part of the app that draws panes, so there is no conversation beside it. The
 * app reads how wide a pane is in columns: as many as zeros fit in it.
 *
 * For a link in a text, the app wants to know who is signed in and what it is configured
 * for. It gets an account without anything in it.
 *
 * In the end, the window is as high as the page, so that nothing scrolls. While a page
 * scrolls, Chrome draws what sticks to its edge apart from the rest, such as the button
 * that copies code. A picture that goes beyond the window sometimes misses that.
 */
export const openInDesktop = async (
  browser: Browser,
  { tree, view }: Pick<Drawing, "tree" | "view">,
  mode: Mode
) => {
  opened ??= openDesktop();
  const { archive, parts, styles } = await opened;

  const { errors, page, waitUntilLoaded } = await createPage(browser, {
    html: writePage({ mode, styles, width: view.window.width }),
    read: archive.read,
    mode,
    view,
  });

  await page.goto("/");

  const columns = await page.evaluate(mountInPage, { mode, parts, tree });
  checkRoom(view, { columns }, errors);
  await waitUntilLoaded();

  const height = await page.evaluate(
    () => document.documentElement.scrollHeight
  );

  await page.setViewportSize({ height, width: view.window.width });

  return { errors, page, pane: page.locator("#pane") } satisfies Opened;
};

/** Draws the pane as the desktop app does. */
export const drawInDesktop: Draw = async (browser, drawing, { mode }) => {
  const { errors, page, pane } = await openInDesktop(browser, drawing, mode);
  errors.push(...(await pane.evaluate(findOutside)));

  return {
    page,
    clip: await page.locator("#picture").evaluate((picture) => {
      const { height, width, x, y } = picture.getBoundingClientRect();

      return { height, width, x, y };
    }),
    problems: errors,
  };
};
