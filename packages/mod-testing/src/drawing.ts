import type { RenderSurface } from "claude-code";

export type Mode = "dark" | "light";

/** An app at one size, and the room that a mod gets there. */
export type View = {
  readonly app: Extract<RenderSurface, "desktop" | "terminal" | "vscode">;
  /** How wide the app says that the room is. */
  readonly columns: number;
  /** Where the app has put the pane. Null for a mod that isn't in a pane. */
  readonly placement: "dock" | "inline" | null;
  /** How high the app says that the room is. */
  readonly rows: number;
  /** The size of the window in cells for a terminal, and in pixels for an app. */
  readonly window: { readonly height: number; readonly width: number };
};
