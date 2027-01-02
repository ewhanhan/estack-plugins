declare module "claude-code" {
  // oxlint-disable-next-line typescript/consistent-type-definitions -- Only an interface can add to Claude Code's own.
  interface PluginState {
    "mermaid-card": {
      /** Whether Claude Code has dark or light colors, or `null` when that isn't known. */
      colorMode: "dark" | "light" | null;
      /** The button of each place that says "copied" now. */
      // oxlint-disable-next-line anti-slop/no-shape-in-symbol-names -- Claude Code's own name for it.
      copied: StateFamily<Shaped<string | null>>;
      /** Whether a test picture was drawn. */
      // oxlint-disable-next-line anti-slop/no-shape-in-symbol-names -- Claude Code's own name for it.
      pictureSupport: Shaped<boolean>;
      /** How often each place in the conversation had to be drawn again. */
      // oxlint-disable-next-line anti-slop/no-shape-in-symbol-names -- Claude Code's own name for it.
      redraws: StateFamily<Shaped<number>>;
    };
  }
}
