import type { EngineInterface } from "claude-code";
import { z } from "zod";

/**
 * The ways to list the calls, by the names that `/timeline` takes. To add one, add
 * it here, and in `pane.tsx` the component that shows a call in it.
 */
export const LAYOUTS = ["cards", "rows"] as const;

export type Layout = (typeof LAYOUTS)[number];

const savedLayoutSchema = z.enum(LAYOUTS).catch("cards");

/** Finds the layout with that name, or gives null when there is none. */
export const findLayout = (name: string) =>
  LAYOUTS.find((layout) => layout === name) ?? null;

/**
 * Reads the layout that the person chose last, in this session or another. It is
 * cards until they choose one.
 */
export const readLayout = async ($: EngineInterface) =>
  savedLayoutSchema.parse(await $.store.get("layout"));

/** Keeps the layout for this session and later ones. */
export const saveLayout = async ($: EngineInterface, layout: Layout) => {
  await $.store.set("layout", layout);
};
