import type { EngineInterface } from "claude-code";
import { z } from "zod";

/**
 * The ways to list the calls, by the names that `/timeline` takes. To add one, add
 * it here, and in `pane.tsx` the component that shows a call in it.
 */
export const LAYOUTS = ["cards", "rows"] as const;

export type Layout = (typeof LAYOUTS)[number];

const MIN_CARDS = 2;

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

/**
 * Gives the layout for a list of that height. Where not even two cards fit, it is
 * rows, because one card at a time is no list.
 */
export const fitLayout = (
  chosen: Layout,
  {
    cardRows,
    listRows,
  }: { readonly cardRows: number; readonly listRows: number }
) => (listRows < MIN_CARDS * cardRows ? "rows" : chosen);

/** Keeps the layout for this session and later ones. */
export const saveLayout = async ($: EngineInterface, layout: Layout) => {
  await $.store.set("layout", layout);
};
