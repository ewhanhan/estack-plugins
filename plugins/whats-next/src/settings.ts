import type { PluginOptions } from "claude-code";
import * as z from "zod/mini";

import { countSchema } from "./suggestions.ts";

const settingsSchema = z.object({
  suggestions: countSchema,
  automatic: z.boolean(),
});

/**
 * Reads what people set in `/config`. The keys match `userConfig` in
 * `plugin.json`, whose defaults Claude Code has already filled in.
 */
export const readSettings = (options: PluginOptions) =>
  settingsSchema.parse(options);
