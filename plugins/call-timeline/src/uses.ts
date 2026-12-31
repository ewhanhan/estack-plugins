import type { EngineInterface, ToolCallResult } from "claude-code";

import type { Call } from "../plugin/types/index.d.ts";
import { restoreAnswer } from "./saved-answer.ts";
import type { Answer, Use } from "./tool.ts";

const MAX_USES = 10;

const recent = new Map<string, Use>();

/**
 * Keeps the input and the result of a call, as long as it is one of the newest. The
 * saved list of calls has neither, because a result can be megabytes. An older call is
 * read from the conversation, which gets a result only a moment after the hooks do.
 */
export const rememberUse = (id: string, use: Use) => {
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

/**
 * The input and the result of a call, or why there are none. It is `gone` when the
 * conversation doesn't have it, mostly because that was compacted since. It is
 * `unreadable` when a subagent made it whose conversation this session can't read.
 */
export type Found =
  | { readonly kind: "found"; readonly use: Use }
  | { readonly kind: "gone" }
  | { readonly kind: "unreadable" };

const findAsSaved = async ($: EngineInterface, { agent, id }: Call) => {
  const known = recent.get(id);

  if (known !== undefined) {
    return { kind: "found", use: known } satisfies Found;
  }

  const messages = await $.session.messages(
    agent === null ? {} : { agentId: agent.id }
  );

  if ("deny" in messages) {
    return { kind: "unreadable" } satisfies Found;
  }

  const saved = messages
    .flatMap(({ toolUses }) => toolUses)
    .find((use) => use.tool_use_id === id);

  if (saved === undefined) {
    return { kind: "gone" } satisfies Found;
  }

  const { input, isError = false, result, text } = saved;
  const answer = text === undefined ? null : { isError, result, text };

  return { kind: "found", use: { answer, input } } satisfies Found;
};

/**
 * Finds the input and the result of a call, and puts back what is missing from the
 * result. One without a result yet isn't remembered, so that the next look finds it.
 */
export const findUse = async ($: EngineInterface, call: Call) => {
  const found = await findAsSaved($, call);

  if (found.kind !== "found" || found.use.answer === null) {
    return found;
  }

  const answer = await restoreAnswer($, call.tool, found.use.answer);
  const use = { ...found.use, answer };
  rememberUse(call.id, use);

  return { kind: "found", use } satisfies Found;
};
