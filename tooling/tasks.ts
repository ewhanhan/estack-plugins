import type { UserConfig } from "vite-plus";

type Tasks = NonNullable<NonNullable<UserConfig["run"]>["tasks"]>;

/** Downloads the types of the mod API, for the Claude Code that is installed. */
export const downloadTypes = (folder: string) =>
  ({
    cache: false,
    command: `curl -fsSL --create-dirs -o ${folder}/claude-code/index.d.ts https://raw.githubusercontent.com/anthropics/claude-code/v$(claude --version | cut -d' ' -f1)/mods/types/claude-code.d.ts`,
  }) satisfies Tasks[string];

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
  types: downloadTypes("plugin/.claude-plugin/types"),
  validate: {
    cache: false,
    command: "claude plugin validate plugin",
    dependsOn: ["build"],
  },
} satisfies Tasks;
