import type { PluginOptions } from "claude-code";
import * as z from "zod/mini";

const settingsSchema = z.object({
  enabled: z.boolean(),
  showLabels: z.boolean(),
  useNerdFont: z.boolean(),
});

export type Settings = z.infer<typeof settingsSchema>;

/**
 * Reads what people set in `/config`. The keys match `userConfig` in
 * `plugin.json`, whose defaults Claude Code has already filled in.
 */
export const readSettings = (options: PluginOptions) =>
  settingsSchema.parse(options);
