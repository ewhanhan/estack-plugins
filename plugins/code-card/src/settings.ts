import type { PluginOptions } from "claude-code";

/** What people set in `/config`, from the `userConfig` of `plugin.json`. */
export type Settings = {
  readonly isEnabled: boolean;
  readonly showLabels: boolean;
};

export const readSettings = (options: PluginOptions) =>
  ({
    isEnabled: options["enabled"] === true,
    showLabels: options["showLabels"] === true,
  }) satisfies Settings;
