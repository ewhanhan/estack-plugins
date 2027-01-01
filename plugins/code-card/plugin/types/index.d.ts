declare module "claude-code" {
  // oxlint-disable-next-line typescript/consistent-type-definitions -- Only an interface can add to Claude Code's own.
  interface PluginState {
    "code-card": {
      /** The button of each block that says "copied" now. */
      // oxlint-disable-next-line anti-slop/no-shape-in-symbol-names -- Claude Code's own name for it.
      copied: StateFamily<Shaped<string | null>>;
    };
  }
}
