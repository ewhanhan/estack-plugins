import ultraciteFmt from "ultracite/oxfmt";
import antiSlop from "ultracite/oxlint/anti-slop";
import core from "ultracite/oxlint/core";
import { selectJsPlugins } from "ultracite/oxlint/js-plugins";
import landmines from "ultracite/oxlint/landmines";
import vitest from "ultracite/oxlint/vitest";
import { defineConfig } from "vite-plus";

const generated = [
  "packages/mod-testing/out/**",
  "packages/mod-testing/types/**",
  "plugins/*/plugin/hooks/*.js",
  "plugins/*/plugin/hooks/lib/**",
  "plugins/*/plugin/.claude-plugin/types/**",
  "plugins/*/test/*/__snapshots__/**",
  "plugins/*/test/out/**",
];

export default defineConfig({
  test: { projects: ["packages/*", "plugins/*"] },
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
        files: ["plugins/whats-next/src/suggestions.ts"],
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
        files: ["plugins/*/test/visual/cases.test.ts"],
        rules: { "sonarjs/no-empty-test-file": "off" },
      },
      {
        files: ["plugins/whats-next/evals/**"],
        rules: { "sonarjs/no-os-command-from-path": "off" },
      },
      {
        files: ["plugins/whats-next/evals/mod/**"],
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
