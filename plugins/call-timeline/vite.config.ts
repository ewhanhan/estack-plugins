import ultraciteFmt from "ultracite/oxfmt";
import antiSlop from "ultracite/oxlint/anti-slop";
import core from "ultracite/oxlint/core";
import { selectJsPlugins } from "ultracite/oxlint/js-plugins";
import landmines from "ultracite/oxlint/landmines";
import vitest from "ultracite/oxlint/vitest";
import { defineConfig } from "vite-plus";

const generated = [
  "plugin/hooks/register.js",
  "plugin/.claude-plugin/types/**",
  "test/*/__snapshots__/**",
  "test/out/**",
];

export default defineConfig({
  pack: {
    clean: false,
    deps: { alwaysBundle: /^zod/u, neverBundle: ["claude-code"] },
    dts: false,
    entry: ["src/register.tsx"],
    outDir: "plugin/hooks",
    outExtensions: () => ({ js: ".js" }),
    platform: "neutral",
    tsconfig: "src/tsconfig.json",
  },
  test: {
    alias: { "claude-code": `${import.meta.dirname}/src/stand-in-state.ts` },
    include: ["src/**/*.test.ts"],
  },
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
