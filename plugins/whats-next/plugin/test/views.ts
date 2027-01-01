import type { View } from "@estack/mod-testing/drawing";

/**
 * Where `pnpm run test:visual` draws the cases. The room is what the app gives the mod in such
 * a window. When an app gives another one, `pnpm run test:visual` says which.
 */
export const VIEWS: readonly View[] = [
  {
    app: "terminal",
    columns: 55,
    rows: 15,
    window: { height: 40, width: 60 },
  },
  {
    app: "terminal",
    columns: 75,
    rows: 7,
    window: { height: 24, width: 80 },
  },
  {
    app: "terminal",
    columns: 115,
    rows: 15,
    window: { height: 40, width: 120 },
  },
  {
    app: "terminal",
    columns: 195,
    rows: 20,
    window: { height: 50, width: 200 },
  },
  {
    app: "desktop",
    columns: 46,
    rows: 12,
    window: { height: 900, width: 480 },
  },
  {
    app: "desktop",
    columns: 84,
    rows: 12,
    window: { height: 900, width: 800 },
  },
  {
    app: "vscode",
    columns: 23,
    rows: 12,
    window: { height: 900, width: 240 },
  },
  {
    app: "vscode",
    columns: 31,
    rows: 12,
    window: { height: 900, width: 300 },
  },
  {
    app: "vscode",
    columns: 92,
    rows: 12,
    window: { height: 900, width: 800 },
  },
];
