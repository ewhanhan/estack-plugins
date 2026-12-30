/**
 * What a call is about. When it is cut, a path keeps the name of the file, and a text
 * its start.
 */
export type Subject = {
  readonly kind: "path" | "text";
  readonly text: string;
};

export type Ending = "denied" | "done" | "failed" | "stopped";

/**
 * How far a call has come. It waits until it is allowed, by a rule, by auto mode
 * or by the person, and only then runs. A call that is refused never runs.
 */
export type Phase =
  | {
      readonly kind: "running";
      /** How long it ran. Null until the run is over. Then hooks can still follow. */
      readonly ms: number | null;
      readonly since: number;
    }
  | { readonly kind: "waiting"; readonly since: number }
  | {
      readonly kind: Ending;
      /** How long it ran, without the wait. Null when it never ran. */
      readonly ms: number | null;
      /** One fact about the result, such as `+3 −1`. Empty when there is none. */
      readonly note: string;
      /** The line that says what went wrong. Empty when nothing did. */
      readonly problem: string;
    };

/** A subagent, which works on a task that Claude gave it. */
export type Agent = {
  readonly id: string;
  /** The task, in a few words. */
  readonly task: string;
};

export type Call = {
  /** The subagent that made the call. Null for Claude itself. */
  readonly agent: Agent | null;
  readonly id: string;
  readonly phase: Phase;
  readonly subject: Subject;
  readonly tool: string;
};

/** A call whose end the mod waits for. */
export type Flight = {
  /** The subagent that made it. Null for Claude's own. */
  readonly agentId: string | null;
  /**
   * The output files that were there before the command started, so that a new one is
   * its own. Null when that isn't clear, and for a call that is no command.
   */
  readonly earlierFiles: readonly string[] | null;
  readonly id: string;
  readonly isRunningCommand: boolean;
};

export type Filter = "active" | "all" | "failed";

declare module "claude-code" {
  // oxlint-disable-next-line typescript/consistent-type-definitions -- Only an interface can add to Claude Code's own.
  interface PluginState {
    "call-timeline": {
      /**
       * Saved with the conversation, so a later version of the mod can meet
       * calls from this one: a change to `Call` needs a new `shape` on its atom,
       * which declines the calls saved before it.
       */
      // oxlint-disable-next-line anti-slop/no-shape-in-symbol-names -- Claude Code's own name for it.
      calls: Shaped<readonly Call[]>;
      filter: Filter;
      /**
       * It isn't saved with the conversation, because nothing waits for these calls
       * anymore after a resume.
       */
      flights: readonly Flight[];
      /** The person closed the pane, so it no longer opens by itself. */
      isDismissed: boolean;
      /** The call that is expanded. */
      openedId: string | null;
    };
  }
}
