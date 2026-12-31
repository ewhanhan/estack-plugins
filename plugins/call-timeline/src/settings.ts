import type { EngineInterface, PluginOptions } from "claude-code";
import { z } from "zod";

import { LAYOUTS } from "./layout.ts";

const settingsSchema = z.object({
  autoOpen: z.boolean(),
  layout: z.enum(LAYOUTS),
});

type Settings = Readonly<z.infer<typeof settingsSchema>>;

/**
 * Reads what people set in `/config`. The keys match `userConfig` in
 * `plugin.json`, whose defaults Claude Code has already filled in.
 */
export const readSettings = (options: PluginOptions) =>
  settingsSchema.parse(options);

/**
 * Changes a setting, as the person can in `/config`, and gives a `deny` when it can't
 * be changed. Claude Code then loads the mod again with the new settings.
 */
export const saveSetting = async <Name extends keyof Settings>(
  $: EngineInterface,
  name: Name,
  value: Settings[Name]
) => await $.config.set({ key: `call-timeline.${name}`, value });
