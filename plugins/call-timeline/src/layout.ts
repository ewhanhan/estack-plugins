/**
 * The ways to list the calls, by the names that `/config` and `/timeline` take. To add
 * one, add it here and in `plugin.json`, in `terminal-pane.tsx` the component that shows
 * a call in it in a terminal, and in `app-call.tsx` how it looks in the apps.
 */
export const LAYOUTS = ["cards", "rows"] as const;

export type Layout = (typeof LAYOUTS)[number];

const MIN_CARDS = 2;

/** Finds the layout with that name, or gives null when there is none. */
export const findLayout = (name: string) =>
  LAYOUTS.find((layout) => layout === name) ?? null;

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
