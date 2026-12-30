import { describe, expect, it } from "vite-plus/test";

import manifest from "../plugin/.claude-plugin/plugin.json" with { type: "json" };
import { readSettings } from "./settings.ts";
import { countSchema } from "./suggestions.ts";

describe(readSettings, () => {
  it("reads exactly the settings that /config offers", () => {
    const defaults = Object.fromEntries(
      Object.entries(manifest.userConfig).map(([key, field]) => [
        key,
        field.default,
      ])
    );

    expect(readSettings(defaults)).toStrictEqual(defaults);
  });
});

describe("the suggestions setting", () => {
  it("accepts exactly the choices that /config offers", () => {
    const { options } = manifest.userConfig.suggestions;

    expect(countSchema.options).toStrictEqual(options);
  });
});
