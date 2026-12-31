import type { UserConfig } from "vite-plus/pack";

type Options = {
  /** The packages that go into the built files. */
  readonly bundle: readonly RegExp[];
  readonly entry?: readonly string[];
};

/** How the code of a mod is built: one file per entry, in the folder that people install. */
export const packMod = ({ bundle, entry = ["src/register.tsx"] }: Options) =>
  ({
    clean: false,
    deps: { alwaysBundle: [...bundle], neverBundle: ["claude-code"] },
    dts: false,
    entry: [...entry],
    outDir: "plugin/hooks",
    outExtensions: () => ({ js: ".js" }),
    platform: "neutral",
    tsconfig: "src/tsconfig.json",
  }) satisfies UserConfig;
