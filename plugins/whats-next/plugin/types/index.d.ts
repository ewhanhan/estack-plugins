/** What kind of step a suggestion is. The model picks it, so it can be off. */
export type Kind =
  | "add"
  | "design"
  | "data"
  | "setup"
  | "fix"
  | "security"
  | "speed"
  | "test"
  | "run"
  | "look"
  | "compare"
  | "plan"
  | "search"
  | "docs"
  | "clean"
  | "undo"
  | "commit"
  | "deploy"
  | "go"
  | "other";

export type Suggestion = {
  readonly name: string;
  readonly prompt: string;
  readonly kind: Kind;
};

/**
 * What is shown above the prompt box. It is saved with the conversation, so a
 * later version of the mod can meet rows from this one: a change to this type
 * needs a new `shape` on its atom, which declines the rows saved before it.
 */
export type Row = {
  readonly isExpanded: boolean;
  readonly suggestions: readonly Suggestion[];
};

declare module "claude-code" {
  // oxlint-disable-next-line typescript/consistent-type-definitions -- Only an interface can add to Claude Code's own.
  interface PluginState {
    "whats-next": {
      /** Whether the model is being asked. It is never saved. */
      isSuggesting: boolean;
      // oxlint-disable-next-line anti-slop/no-shape-in-symbol-names -- Claude Code's own name for it.
      row: Shaped<Row>;
    };
  }
}
