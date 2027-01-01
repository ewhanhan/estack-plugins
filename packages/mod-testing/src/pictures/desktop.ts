import type { Page } from "@playwright/test";
import type { RenderElement } from "claude-code";
import { z } from "zod";

import type { Clients } from "../app.ts";
import type { Mode } from "../drawing.ts";
import type { Mod } from "../mod.ts";
import { openArchive } from "./archive.ts";
import { readClients } from "./clients.ts";
import { findParts } from "./desktop-parts.ts";
import type { Parts } from "./desktop-parts.ts";
import { findOutside } from "./outside.ts";
import { createPage } from "./page.ts";
import { waitForRoom } from "./room.ts";
import type { Show } from "./room.ts";

const FILES = "/Applications/Claude.app/Contents/Resources/ion-dist.asar";
const PAGE_MARGIN = 16;

const roomSchema = z.object({
  columns: z.number().default(0),
  rows: z.number().exactOptional(),
});

const WHOLE_PANE = `
  [data-engine-site="Pane"], :has(> [data-engine-site="Pane"]) { max-height: none !important; }
  [data-engine-site="Pane"] { margin: 0 !important; padding: 0 !important; }
`;

const NO_SCROLLBARS = "* { scrollbar-width: none !important; }";

/** Opens the files of the desktop app that is installed. */
export const openFiles = async () => await openArchive(FILES);

const openDesktop = async () => {
  const archive = await openFiles();
  const index = String(await archive.read("/index.html"));
  const styles = index.match(/<link[^>]+href="[^"]+\.css"[^>]*>/gu);

  if (styles === null) {
    throw new Error(
      "This version of the desktop app no longer has its style sheets where packages/mod-testing/src/pictures/desktop.ts looks for them."
    );
  }

  return { parts: await findParts(archive), archive, styles };
};

let opened: ReturnType<typeof openDesktop> | undefined;

type PageProps = {
  readonly mode: Mode;
  readonly styles: readonly string[];
  readonly width: number;
};

const writePage = ({ mode, styles, width }: PageProps) => `<!doctype html>
<html class="cds-root" data-font="anthropic" data-mode="${mode}" data-theme="claude" lang="en">
  <head>${styles.join("")}<style>${WHOLE_PANE}${NO_SCROLLBARS}</style></head>
  <body class="epitaxy-root bg-surface-1 text-primary font-sans" style="margin: 0">
    <div id="picture" style="padding: ${PAGE_MARGIN}px; width: ${width}px"></div>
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

type Question = {
  readonly props: {
    readonly bodyColumns: number;
    readonly maxRows?: number;
  };
};

type Answer = {
  readonly client_modules: Readonly<Record<string, string>>;
  readonly drawn_by: readonly string[];
  readonly hooked: boolean;
  readonly props: Question["props"];
  readonly rewritten: boolean;
  readonly tree: RenderElement;
};

type ClaudeCode = {
  readonly onOnEvent: () => () => null;
  readonly uiClientModule: () => Promise<Clients | null>;
  readonly uiRender: (
    session: string,
    question: Question
  ) => Promise<object | null>;
};

type App = {
  readonly abovePrompt: Component;
  readonly account: { readonly Provider: Component };
  readonly configuration: Component;
  readonly createRoot: (host: Element | null) => {
    readonly render: (element: ReactElement) => void;
  };
  readonly designRoot: Component;
  readonly queries: Component;
  readonly queryClient: new () => object;
  readonly readAnswer: (answer: Answer) => object | null;
  readonly site: Component;
  readonly store: { readonly setEndpoint: (claude: ClaudeCode) => void };
  readonly translations: Component;
};

type Mounted = {
  readonly clients: Clients | null;
  readonly mod: Mod;
  readonly mode: Mode;
  readonly parts: Parts;
  readonly tree: RenderElement;
};

/* oxlint-disable unicorn/consistent-function-scoping -- The page gets the function alone, without what is around it. */
const mountInPage = async ({ clients, mod, mode, parts, tree }: Mounted) => {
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
  const { body, fonts } = document;
  const { fontFamily, fontSize } = getComputedStyle(body);
  await fonts.load(`${fontSize} ${fontFamily}`);

  app.store.setEndpoint({
    onOnEvent: () => ignore,
    uiClientModule: async () => await Promise.resolve(clients),
    uiRender: async (_session, { props }) => {
      const { bodyColumns: columns, maxRows: rows } = props;
      body.dataset["room"] = JSON.stringify({ columns, rows });

      const answer = app.readAnswer({
        props,
        tree,
        client_modules: clients === null ? {} : { [mod.name]: clients.hash },
        drawn_by: [mod.name],
        hooked: true,
        rewritten: false,
      });

      if (answer === null) {
        reportError(new Error("It can't read what the mod drew"));
      }

      return await Promise.resolve(answer);
    },
  });

  const session = { sessionId: "picture" };

  const site =
    mod.site.component === "Pane"
      ? createElement(app.site, {
          ...session,
          component: "Pane",
          instanceId: mod.site.id,
          isHeld: false,
          onHeldChange: ignore,
          propsOf: (room: Question["props"]) => room,
        })
      : createElement(app.abovePrompt, { ...session, isWorking: false });

  const withQueries = createElement(app.queries, {
    children: site,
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

  app.createRoot(document.querySelector("#picture")).render(root);
};

/* oxlint-enable unicorn/consistent-function-scoping */

const readRoom = async (page: Page) =>
  roomSchema.parse(
    JSON.parse(
      (await page.evaluate(() => document.body.dataset["room"])) ?? "{}"
    )
  );

/**
 * Shows what a mod drew with the files of the desktop app that is installed, unchanged. It
 * runs only the part of the app that shows mods, so there is no conversation beside it. This
 * plays Claude Code, which the app asks for the drawing. The app measures the room for the
 * mod itself. For a pane, it doesn't say how high that is.
 *
 * It measures in zeros of its own font. So the font has to be there first, as it is in the
 * real app. For a link in a text, the app wants to know who is signed in and what it is
 * configured for. It gets an account without anything in it.
 *
 * The app shows some lines of a mod at a time. Here it shows all of them. In the end, the
 * window is as high as the page, so that nothing scrolls. While a page scrolls, Chrome draws
 * what sticks to its edge apart from the rest, such as the button that copies code. A picture
 * that goes beyond the window sometimes misses that. Beside a pane, the app leaves a little
 * room for the frame of what has the focus. Nothing has it here, so that room is left out.
 * A setting of the Mac decides whether a scrollbar takes room. So they are hidden here, and
 * the pictures are the same with each setting.
 */
export const showInDesktop: Show = async (
  browser,
  { mod, mode, tree, view }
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

  await page.evaluate(mountInPage, {
    clients: await readClients(mod, tree),
    mod,
    mode,
    parts,
    tree,
  });

  await waitForRoom(view, async () => await readRoom(page), errors);
  await waitUntilLoaded();

  await page.setViewportSize({
    height: await page.evaluate(() => document.documentElement.scrollHeight),
    width: view.window.width,
  });

  const site = page.locator("[data-engine-site]");
  errors.push(...(await site.evaluate(findOutside)));

  return {
    page,
    site,
    clip: await page.locator("#picture").evaluate((picture) => {
      const { height, width, x, y } = picture.getBoundingClientRect();

      return { height, width, x, y };
    }),
    problems: errors,
  };
};
