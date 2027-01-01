import type { On } from "claude-code";

import type { Drawing } from "./drawing.ts";

declare const console: { readonly log: (line: string) => void };

/** Begins each line that has a drawing in what a test printed. */
export const MARK = "DRAWING ";

/** What a mod gets for a call that has no result. */
export const nothing = (value?: never) => ({ value });

/**
 * Answers what most mods ask of Claude Code in a test of `claude plugin test`, and keeps
 * the commands that they registered and the toasts that they showed. To answer one of
 * these events in another way, call `on` with a matcher, such as `{}`, before this.
 */
export const mockClaudeCode = (on: On) => {
  const commands: string[] = [];
  const toasts: string[] = [];

  on("session.start", (_$, { cwd }) => ({ cwd }));
  on("turn.complete", (_$, { answer }) => ({ text: answer }));
  on("command.register", (_$, { name }) => {
    commands.push(name);

    return { value: { command: name } };
  });
  on("ui.toast", (_$, { text }) => {
    toasts.push(text);

    return nothing();
  });

  return { commands, toasts };
};

/** Gives `drawCases` what a mod drew. A test can't write a file, so this prints it. */
export const storeDrawing = (drawing: Drawing) => {
  console.log(`${MARK}${JSON.stringify(drawing)}`);
};
