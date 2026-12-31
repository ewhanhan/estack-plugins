/** Where Claude Code lets a mod draw: above the prompt box, or in a pane of its own. */
export type Site =
  | { readonly component: "AbovePrompt" }
  | { readonly component: "Pane"; readonly id: string; readonly title: string };

/** What a terminal shows, row by row, and cell by cell. A wide letter takes two cells. */
export type Screen = readonly (readonly string[])[];

/** A part of that screen. */
export type Region = {
  readonly height: number;
  readonly left: number;
  readonly top: number;
  readonly width: number;
};

/** What the drivers have to know about a mod. */
export type Mod = {
  /** Finds what the mod has drawn in a terminal. Null when it shows nothing there. */
  readonly findInTerminal: (screen: Screen) => Region | null;
  /** Its name in `plugin.json`. */
  readonly name: string;
  /** Its folder, which has `plugin` and `test` in it. */
  readonly root: string;
  readonly site: Site;
};
