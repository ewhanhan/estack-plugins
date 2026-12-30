import type { EngineInterface, ToolCallResult } from "claude-code";

import type { Call } from "../plugin/types/index.d.ts";
import type { Answer, Use } from "./tool.ts";

const MAX_USES = 10;

/**
 * The newest calls, with their input and result. The saved list of calls has
 * neither, because a result can be megabytes. An older call is read from the
 * conversation, which gets a result only a moment after the hooks do.
 */
export type RecentUses = Map<string, Use>;

export const rememberUse = (recent: RecentUses, id: string, use: Use) => {
  recent.delete(id);
  recent.set(id, use);

  for (const oldest of [...recent.keys()].slice(0, -MAX_USES)) {
    recent.delete(oldest);
  }
};

/** A mod can refuse a call too. Claude reads that as an error. */
export const toAnswer = (ran: ToolCallResult) =>
  ({
    isError: ran.deny !== undefined || ran.isError === true,
    result: ran.result,
    text: ran.deny ?? ran.text ?? "",
  }) satisfies Answer;

/** Finds the input and the result of a call. Null when they are gone. */
export const findUse = async (
  $: EngineInterface,
  recent: RecentUses,
  { agentId, id }: Call
) => {
  const known = recent.get(id);

  if (known !== undefined) {
    return known;
  }

  const messages = await $.session.messages(
    agentId === null ? {} : { agentId }
  );

  const saved =
    "deny" in messages
      ? undefined
      : messages
          .flatMap(({ toolUses }) => toolUses)
          .find((use) => use.tool_use_id === id);

  if (saved === undefined) {
    return null;
  }

  const { input, isError = false, result, text } = saved;

  const use: Use = {
    answer: text === undefined ? null : { isError, result, text },
    input,
  };

  rememberUse(recent, id, use);

  return use;
};
