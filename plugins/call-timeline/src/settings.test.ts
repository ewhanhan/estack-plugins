import { describe, expect, it } from "vite-plus/test";

import manifest from "../plugin/.claude-plugin/plugin.json" with { type: "json" };
import { LAYOUTS } from "./layout.ts";
import { readSettings } from "./settings.ts";

const FIELDS = Object.entries(manifest.userConfig);

const DEFAULTS = Object.fromEntries(
  FIELDS.map(([name, field]) => [name, field.default])
);

const CHOICES = FIELDS.flatMap(([name, field]) =>
  "options" in field ? field.options.map((choice) => ({ choice, name })) : []
);

describe(readSettings, () => {
  it("reads exactly the settings that /config offers", () => {
    expect(readSettings(DEFAULTS)).toStrictEqual(DEFAULTS);
  });

  it.each(CHOICES)("accepts $choice for $name", ({ choice, name }) => {
    const chosen = { ...DEFAULTS, [name]: choice };

    expect(readSettings(chosen)).toStrictEqual(chosen);
  });
});

describe("the layout setting", () => {
  it("accepts exactly the choices that /config offers", () => {
    expect(LAYOUTS).toStrictEqual(manifest.userConfig.layout.options);
  });
});
