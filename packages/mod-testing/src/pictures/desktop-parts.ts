import type { Archive } from "./archive.ts";

const PARTS = {
  account: {
    mark: "Must call inside CurrentAccountProvider",
    pattern:
      /[\w$]\((?<name>[\w$]+)\);if\(!\w+\)throw [^;]*"Must call inside CurrentAccountProvider"/u,
    what: "the account that is signed in",
  },
  codeBlocks: {
    mark: " as EngineLeaves",
    pattern: /(?<![\w$])(?<name>[\w$]+) as EngineLeaves\b/u,
    what: "the part that draws code",
  },
  configuration: {
    mark: ".verificationPortalUrl&&",
    pattern:
      /(?<![\w$])(?<name>[\w$]+)=\w+=>\{let [^{}]*,\{config:\w+,children:\w+\}=\w+;return \w+\.verificationPortalUrl&&/u,
    what: "the provider of the configuration",
  },
  createRoot: {
    mark: ".createRoot;",
    pattern: /(?<![\w$])(?<name>[\w$]+)=[\w$]+\.createRoot;/u,
    what: "React's createRoot",
  },
  designRoot: {
    mark: "pageBackground:",
    pattern:
      /function (?<name>[\w$]+)\(\w+\)\{[^{}]*\{mode:[^{}]*fontMono:[^{}]*pageBackground:/u,
    what: "the root of the design system",
  },
  draw: {
    mark: 'setAttribute("data-engine-tree"',
    pattern:
      /function (?<name>[\w$]+)\((?:(?!function )[^])*?setAttribute\("data-engine-tree"/u,
    what: "the function that draws a pane",
  },
  queries: {
    mark: "use QueryClientProvider to set one",
    pattern:
      /use QueryClientProvider to set one"\);return \w+\},(?<name>[\w$]+)=\(\{client:/u,
    what: "the provider of what it has loaded",
  },
  queryClient: {
    mark: ".queryCache||new ",
    pattern:
      /(?<![\w$])(?<name>[\w$]+)=class\{[^{}]*constructor\(\w+=\{\}\)\{[^{}]*\.queryCache\|\|new /u,
    what: "the store of what it has loaded",
  },
  translations: {
    mark: '.displayName="IntlProvider"',
    pattern: /\.displayName="IntlProvider";var (?<name>[\w$]+)=/u,
    what: "the provider of translations",
  },
} as const;

type Script = { readonly path: string; readonly text: string };

const findExport = (text: string, local: string) =>
  [...text.matchAll(/\bexport\{(?<names>[^}]*)\}/gu)]
    .flatMap(({ groups }) => groups?.["names"]?.split(",") ?? [])
    .map((name) => name.split(" as "))
    .find(([name]) => name === local)
    ?.at(-1);

/**
 * Finds what the pictures need of the desktop app. Each build of the app gives its files
 * and functions new names, so this finds them by a text in them. It gives the file, and
 * the name that the file exports the function by.
 *
 * It throws when a new version of the app no longer has one of them. Then find out where
 * the app has it now, and change its `mark` and `pattern`.
 */
export const findParts = async (archive: Archive) => {
  const scripts: readonly Script[] = await Promise.all(
    archive.paths
      .filter((path) => path.endsWith(".js"))
      .map(async (path) => ({ path, text: String(await archive.read(path)) }))
  );

  const find = ({
    mark,
    pattern,
    what,
  }: (typeof PARTS)[keyof typeof PARTS]) => {
    for (const { path, text } of scripts) {
      const local = text.includes(mark)
        ? pattern.exec(text)?.groups?.["name"]
        : undefined;

      const name = local === undefined ? undefined : findExport(text, local);

      if (name !== undefined) {
        return { name, path };
      }
    }

    throw new Error(
      `This version of the desktop app no longer has ${what} where packages/mod-testing/src/pictures/desktop-parts.ts looks for it.`
    );
  };

  return {
    account: find(PARTS.account),
    codeBlocks: find(PARTS.codeBlocks),
    configuration: find(PARTS.configuration),
    createRoot: find(PARTS.createRoot),
    designRoot: find(PARTS.designRoot),
    draw: find(PARTS.draw),
    queries: find(PARTS.queries),
    queryClient: find(PARTS.queryClient),
    translations: find(PARTS.translations),
  };
};

export type Parts = Awaited<ReturnType<typeof findParts>>;
