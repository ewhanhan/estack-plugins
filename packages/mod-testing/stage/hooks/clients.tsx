import type { ClientProps, Elements, RenderElement } from "claude-code";

type DrawClient = (
  Client: Elements["terminal"]["Client"],
  props: Omit<ClientProps, "module">
) => RenderElement;

/**
 * Draws each `Client` of the mod, by the path of its module. Claude Code finds a module only
 * when its path is written out in the code of the mod that draws it. So
 * `src/pictures/clients.ts` makes a copy of this mod, and writes this file there with the
 * paths.
 */
export const CLIENTS: Readonly<Partial<Record<string, DrawClient>>> = {};
