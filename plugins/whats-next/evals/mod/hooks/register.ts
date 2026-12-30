import type {
  EngineInterface,
  ModelPrefixRequest,
  ModelUsage,
  Register,
  TurnCompleteReason,
} from "claude-code";

/** What the quality test tells this mod to do. */
export type Setup = {
  readonly folder: string;
  readonly requests: readonly ModelPrefixRequest[];
};

type Call = {
  readonly model: string | null;
  readonly ms: number;
  readonly usage: ModelUsage;
};

/**
 * What came back for one request: the model's text, which can be empty, or why
 * the request failed. `model` is null when Claude Code didn't say which one it
 * was.
 */
export type Reply =
  | (Call & { readonly isAnswered: false; readonly reason: string })
  | (Call & { readonly isAnswered: true; readonly text: string });

/** How a turn ended. Only an answer is followed by requests for suggestions. */
export type TurnEnd =
  | { readonly reason: "answer"; readonly replies: readonly Reply[] }
  | { readonly reason: Exclude<TurnCompleteReason, "answer"> };

const ask = async ($: EngineInterface, request: ModelPrefixRequest) => {
  const start = Date.now();
  const reply = await $.model.complete(request);
  const ms = Date.now() - start;
  const call: Call = { ms, model: reply.model ?? null, usage: reply.usage };

  if (reply.isAnswered) {
    return { ...call, isAnswered: true, text: reply.text } satisfies Reply;
  }

  if (reply.reason === "empty-reply") {
    return { ...call, isAnswered: true, text: "" } satisfies Reply;
  }

  const reason =
    reply.reason === "api-error" ? `api-error (${reply.error})` : reply.reason;

  return { ...call, isAnswered: false, reason } satisfies Reply;
};

/**
 * Sends every version of the request after each answer, all at the same point of
 * the same conversation, as the product does. Saves how each turn ended, with
 * the replies, in one file for each turn.
 */
export const register: Register = (on) => {
  let turn = 0;

  on("turn.complete", async ($, e, next) => {
    const setup = await $.env.get("NEXT_PROMPTS_EVAL");

    if (setup !== undefined && e.agentId === undefined) {
      const { folder, requests } = JSON.parse(setup) as Setup;
      turn += 1;
      const file = `${folder}/turn-${turn}.json`;

      const end: TurnEnd =
        e.reason === "answer"
          ? {
              reason: e.reason,
              replies: await Promise.all(
                requests.map(async (request) => await ask($, request))
              ),
            }
          : { reason: e.reason };

      await $.fs.write(file, JSON.stringify(end));
    }

    return await next(e);
  });
};
