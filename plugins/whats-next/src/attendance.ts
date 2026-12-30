import type { PromptOrigin, PromptSubmitInput } from "claude-code";

const SENDERS: Readonly<
  Record<PromptOrigin["kind"], "nobody" | "person" | "unknown">
> = {
  "auto-continuation": "unknown",
  bridge: "person",
  channel: "nobody",
  composer: "person",
  coordinator: "nobody",
  observer: "nobody",
  "observer-activity": "nobody",
  peer: "nobody",
  "peer-send-message": "nobody",
  plugin: "unknown",
  "projects-relay": "nobody",
  "scheduled-trigger": "nobody",
  sdk: "person",
  "slack-ping": "nobody",
  "task-notification": "unknown",
  unclassified: "unknown",
};

/**
 * Whether someone is there to see the suggestions, now that this prompt came in.
 *
 * A prompt from the person always means yes. A schedule or another agent means
 * no when it starts a turn, but not when it writes into a turn that is already
 * running. Other kinds don't tell, so nothing changes: a finished background
 * command, for example, can belong to the person's work or to a `/loop`. A kind
 * that only a newer Claude Code has changes nothing either.
 */
export const isAttendedAfter = (
  { origin, turnId }: Pick<PromptSubmitInput, "origin" | "turnId">,
  wasAttended: boolean
) => {
  const sender = SENDERS[origin.kind];
  const startsTurn = turnId === undefined;

  if (sender === "person") {
    return true;
  }

  if (sender === "nobody" && startsTurn) {
    return false;
  }

  return wasAttended;
};
