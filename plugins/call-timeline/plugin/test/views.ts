import type { View as AnyView } from "@estack/mod-testing/drawing";

/** An app at one size, and the room that the timeline gets there. It's always in a pane. */
export type View = AnyView & { readonly placement: "dock" | "inline" };

/**
 * Where `pnpm run test:visual` draws the cases. The room is what the app gives the pane in
 * such a window. When an app gives another one, `pnpm run test:visual` says which.
 */
export const VIEWS: readonly View[] = [
  {
    app: "terminal",
    columns: 96,
    placement: "inline",
    rows: 8,
    window: { height: 30, width: 100 },
  },
  {
    app: "terminal",
    columns: 49,
    placement: "dock",
    rows: 34,
    window: { height: 40, width: 120 },
  },
  {
    app: "terminal",
    columns: 71,
    placement: "dock",
    rows: 38,
    window: { height: 44, width: 160 },
  },
  {
    app: "terminal",
    columns: 89,
    placement: "dock",
    rows: 54,
    window: { height: 60, width: 240 },
  },
  {
    app: "desktop",
    columns: 34,
    placement: "dock",
    rows: 40,
    window: { height: 800, width: 320 },
  },
  {
    app: "desktop",
    columns: 53,
    placement: "dock",
    rows: 40,
    window: { height: 800, width: 480 },
  },
  {
    app: "desktop",
    columns: 91,
    placement: "dock",
    rows: 40,
    window: { height: 800, width: 800 },
  },
  {
    app: "vscode",
    columns: 22,
    placement: "inline",
    rows: 12,
    window: { height: 1600, width: 240 },
  },
  {
    app: "vscode",
    columns: 51,
    placement: "inline",
    rows: 12,
    window: { height: 1600, width: 480 },
  },
  {
    app: "vscode",
    columns: 26,
    placement: "dock",
    rows: 83,
    window: { height: 1600, width: 800 },
  },
  {
    app: "vscode",
    columns: 48,
    placement: "dock",
    rows: 83,
    window: { height: 1600, width: 1400 },
  },
];
