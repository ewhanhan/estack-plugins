import type { UserConfig } from "vite-plus";

type Tasks = NonNullable<UserConfig["run"]>["tasks"];

/**
 * What can be run in every plugin.
 *
 * `test:plugin` starts in `plugin`, because Claude Code refuses to test a plugin from a
 * folder that has another one with the name `test` in it.
 */
export const pluginTasks = {
  build: "vp pack",
  icon: "resvg --width 1024 --height 1024 src/icon.svg plugin/.claude-plugin/icon.png",
  "test:plugin": {
    cache: false,
    command: "claude plugin test .",
    cwd: "plugin",
    dependsOn: ["build"],
  },
  types: {
    cache: false,
    command:
      "curl -fsSL --create-dirs -o plugin/.claude-plugin/types/claude-code/index.d.ts https://raw.githubusercontent.com/anthropics/claude-code/v$(claude --version | cut -d' ' -f1)/mods/types/claude-code.d.ts",
  },
  validate: {
    cache: false,
    command: "claude plugin validate plugin",
    dependsOn: ["build"],
  },
} satisfies Tasks;
