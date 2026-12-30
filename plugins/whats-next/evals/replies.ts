import { parseSuggestions } from "../src/suggestions.ts";
import type { Count } from "../src/suggestions.ts";
import type { Reply } from "./mod/hooks/register.ts";

const read = (text: string, count: Count) => {
  try {
    return parseSuggestions(text, count);
  } catch {
    return null;
  }
};

/**
 * Reads what each version suggested after a turn, in the order of the versions.
 * A reply that can't be read is null, and counts against its version.
 *
 * A request that failed tells nothing about the suggestions. Then there are no
 * sets for any version, so that all of them are rated on the same turns.
 */
export const readReplies = (replies: readonly Reply[], count: Count) => {
  const failures = replies.flatMap((reply, version) =>
    reply.isAnswered ? [] : [{ reason: reply.reason, version }]
  );

  const sets = replies.flatMap((reply) =>
    reply.isAnswered && failures.length === 0 ? [read(reply.text, count)] : []
  );

  return { failures, sets };
};
