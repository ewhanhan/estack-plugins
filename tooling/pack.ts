import type { UserConfig } from "vite-plus/pack";

import { splitLibrary } from "./library.ts";
import type { Library } from "./library.ts";

type Options = {
  /** The packages that go into the built files. */
  readonly bundle: readonly RegExp[];
  readonly entry?: readonly string[];
  /** For a mod whose packages are too large for one file, or that reads files of its own. */
  readonly library?: Library;
};

/**
 * How a mod is built. Its code becomes one file per entry, in the folder that people
 * install. What `@estack/mod-testing` has for `claude plugin test` becomes a file beside
 * the mod's tests, because those can only import files of their own mod. With `clean`, a
 * build would delete them.
 */
export const packMod = ({
  bundle,
  entry = ["src/register.tsx"],
  library,
}: Options) =>
  [
    {
      ...(library && splitLibrary(library)),
      clean: false,
      deps: { alwaysBundle: [...bundle], neverBundle: ["claude-code"] },
      dts: false,
      entry: [...entry],
      outDir: "plugin/hooks",
      outExtensions: () => ({ js: ".js" }),
      platform: "neutral",
      tsconfig: "src/tsconfig.json",
    },
    {
      clean: false,
      entry: { "mod-testing": "../../packages/mod-testing/src/kit.ts" },
      outDir: "plugin/test",
      platform: "neutral",
    },
  ] satisfies UserConfig[];
