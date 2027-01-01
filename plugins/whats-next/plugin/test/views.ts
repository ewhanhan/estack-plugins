import type { View } from "@estack/mod-testing/drawing";

/**
 * Where `pnpm run test:visual` draws the cases. The room is what the app gives the mod in such
 * a window. When an app gives another one, `pnpm run test:visual` says which.
 */
export const VIEWS: readonly View[] = [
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
    columns: 20,
    rows: 12,
    window: { height: 900, width: 240 },
  },
  {
    app: "vscode",
    columns: 20,
    rows: 12,
    window: { height: 900, width: 300 },
  },
  {
    app: "vscode",
    columns: 57,
    rows: 12,
    window: { height: 900, width: 800 },
  },
];
