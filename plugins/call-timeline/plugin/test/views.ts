import type { RenderElement, RenderSurface } from "claude-code";

/** An app at one size, and the room that the pane gets there. */
export type View = {
  readonly app: Extract<RenderSurface, "desktop" | "terminal" | "vscode">;
  /** How wide the app says that the pane is. */
  readonly columns: number;
  readonly placement: "dock" | "inline";
  /** How high the app says that the pane is. */
  readonly rows: number;
  /** The size of the window in cells for a terminal, and in pixels for an app. */
  readonly window: { readonly height: number; readonly width: number };
};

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
    columns: 20,
    placement: "inline",
    rows: 12,
    window: { height: 1600, width: 240 },
  },
  {
    app: "vscode",
    columns: 33,
    placement: "inline",
    rows: 12,
    window: { height: 1600, width: 480 },
  },
  {
    app: "vscode",
    columns: 20,
    placement: "dock",
    rows: 83,
    window: { height: 1600, width: 800 },
  },
  {
    app: "vscode",
    columns: 31,
    placement: "dock",
    rows: 83,
    window: { height: 1600, width: 1400 },
  },
];

export type Mode = "dark" | "light";

/** What the pane shows in one case and view, as the mod drew it. */
export type Drawing = {
  readonly layout: string;
  /** The modes to make a picture in. */
  readonly modes: readonly Mode[];
  /** The name of the case. */
  readonly name: string;
  readonly tree: RenderElement;
  readonly view: View;
};
