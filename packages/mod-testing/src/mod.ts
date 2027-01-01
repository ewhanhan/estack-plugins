/** Where Claude Code lets a mod draw: above the prompt box, or in a pane of its own. */
export type Site =
  | { readonly component: "AbovePrompt" }
  | { readonly component: "Pane"; readonly id: string; readonly title: string };

/** What the drivers have to know about a mod. */
export type Mod = {
  /** Its name in `plugin.json`. */
  readonly name: string;
  /** Its folder, which has `plugin` and `test` in it. */
  readonly root: string;
  readonly site: Site;
};
