export type Suggestion = {
  readonly name: string;
  readonly prompt: string;
};

/**
 * What is shown above the prompt box. It is saved with the conversation, so a
 * later version of the mod can meet rows from this one: a change to this type
 * needs a `shape` on its atom.
 */
export type Row = {
  readonly isExpanded: boolean;
  readonly suggestions: readonly Suggestion[];
};

declare module "claude-code" {
  // oxlint-disable-next-line typescript/consistent-type-definitions -- Only an interface can add to Claude Code's own.
  interface PluginState {
    "next-prompts": { row: Row };
  }
}
