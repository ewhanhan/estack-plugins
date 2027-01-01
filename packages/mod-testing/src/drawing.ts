import type { RenderElement, RenderSurface } from "claude-code";

export type Mode = "dark" | "light";

/** An app at one size, and the room that a mod gets there. */
export type View = {
  readonly app: Extract<RenderSurface, "desktop" | "terminal" | "vscode">;
  /** How wide the app says that the room is. */
  readonly columns: number;
  /** Where the app has put the pane. Left out for a mod that isn't in a pane. */
  readonly placement?: "dock" | "inline";
  /** How high the app says that the room is. */
  readonly rows: number;
  /** The size of the window in cells for a terminal, and in pixels for an app. */
  readonly window: { readonly height: number; readonly width: number };
};

/** What a mod drew for one picture of it, or for one in each mode. */
export type Drawing = {
  /** The modes to make a picture in. */
  readonly modes: readonly Mode[];
  /** The name of the case, and then what tells it from the others with that name. */
  readonly name: readonly [string, ...string[]];
  readonly tree: RenderElement;
  readonly view: View;
};
