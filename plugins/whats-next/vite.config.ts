import ultraciteFmt from "ultracite/oxfmt";
import antiSlop from "ultracite/oxlint/anti-slop";
import core from "ultracite/oxlint/core";
import { selectJsPlugins } from "ultracite/oxlint/js-plugins";
import landmines from "ultracite/oxlint/landmines";
import vitest from "ultracite/oxlint/vitest";
import { defineConfig } from "vite-plus";

const generated = [
  "plugin/hooks/register.js",
  "plugin/hooks/spinner.js",
  "plugin/.claude-plugin/types/**",
];

export default defineConfig({
  pack: {
    clean: false,
    deps: {
      alwaysBundle: [/^wrap-ansi$/u, /^zod/u],
      neverBundle: ["claude-code"],
    },
    dts: false,
    entry: ["src/register.tsx", "src/spinner.tsx"],
    outDir: "plugin/hooks",
    outExtensions: () => ({ js: ".js" }),
    platform: "neutral",
    tsconfig: "src/tsconfig.json",
  },
  test: { include: ["{evals,src}/**/*.test.ts"] },
  lint: {
    extends: [core, vitest, antiSlop, landmines, selectJsPlugins(["sonarjs"])],
    env: { browser: true, node: true },
    ignorePatterns: [...core.ignorePatterns, ...generated],
    options: { typeAware: true, typeCheck: true },
    categories: {
      correctness: "error",
      nursery: "error",
      pedantic: "error",
      perf: "error",
      restriction: "error",
      style: "error",
      suspicious: "error",
    },
    overrides: [
      {
        files: ["src/suggestions.ts"],
        rules: {
          "typescript/no-restricted-imports": [
            "error",
            {
              patterns: [
                {
                  allowTypeImports: true,
                  group: ["./**", "../**", "claude-code"],
                  message:
                    "`pnpm run eval --against` loads a copy of this file from evals/, in plain Node, where this import can't be found.",
                },
              ],
            },
          ],
        },
      },
      {
        files: ["evals/**"],
        rules: { "sonarjs/no-os-command-from-path": "off" },
      },
      {
        files: ["evals/mod/**"],
        rules: {
          "anti-slop/require-safety-comment-for-type-assertion": "off",
          "typescript/no-unsafe-type-assertion": "off",
        },
      },
    ],
    rules: {
      "no-undef": "off",
      "node/callback-return": "off",
      "node/no-sync": "error",
      "typescript/consistent-type-definitions": ["error", "type"],
      "unicorn/no-array-fill-with-reference-type": "off",
    },
  },
  fmt: {
    ...ultraciteFmt,
    ignorePatterns: [...ultraciteFmt.ignorePatterns, ...generated],
  },
});
