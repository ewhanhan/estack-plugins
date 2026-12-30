import { describe, expect, it } from "vite-plus/test";

import manifest from "../plugin/.claude-plugin/plugin.json" with { type: "json" };
import { readSettings } from "./settings.ts";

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
