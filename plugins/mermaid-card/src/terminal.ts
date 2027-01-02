import { atom, update } from "claude-code";
import type { ConfigValue, EngineInterface } from "claude-code";

import type { Mode } from "./colors.ts";
import type { Size } from "./picture-size.ts";

const USUAL_CELL: Size = { height: 16, width: 8 };

/** Whether Claude Code has dark or light colors. */
export const colorMode = atom(
  { key: "colorMode", plugin: "mermaid-card" },
  null
);

/** The size of a cell. Not every terminal says it, and then most have this one. */
export const readCell = async ($: EngineInterface) => {
  const { value } = await $.state.get({ key: "cellPixels", plugin: "engine" });

  return value ?? USUAL_CELL;
};

/** Keeps whether a theme is dark. The name of `auto` and of a person's own doesn't say it. */
export const setColorMode = async (
  $: EngineInterface,
  theme: ConfigValue | undefined
) => {
  const [name] = String(theme).split("-");
  const mode: Mode = name === "dark" || name === "light" ? name : null;
  await update($, colorMode, () => mode);
};

/** Reads the theme that Claude Code has when it starts. */
export const readColorMode = async ($: EngineInterface) => {
  const rows = await $.config.list();
  await setColorMode($, rows.find(({ key }) => key === "theme")?.value);
};
