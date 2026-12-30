declare module "claude-code" {
  // oxlint-disable-next-line typescript/consistent-type-definitions -- Only an interface can add to Claude Code's own.
  interface PluginState {
    /** The button that says "copied" now, as `<block>:<button>`. */
    "code-card": { copied: string | null };
  }
}
