import { read } from "claude-code";
import type { EngineInterface, SiteView } from "claude-code";
import { z } from "zod";

import type { Agent, Call } from "../plugin/types/index.d.ts";
import { hasMoved } from "./follow.ts";
import { calls } from "./state.ts";
import { readUses } from "./uses.ts";

const MAX_TRIES = 10;
const PAUSE_MS = 50;

const startedSchema = z.object({ agentId: z.string() });

/**
 * Where the button of an expanded call goes: to the call in the main conversation, to
 * the subagent that made it, to the call that started that subagent, or back to the
 * main conversation.
 */
export type Destination = "call" | "main" | "start" | "subagent";

/**
 * Finds where the button of a call goes, given the conversation on screen. Claude Code
 * can show a subagent only as long as it lists it. That is until about half a minute
 * after it ends, or just until it ends when Claude waits for it.
 *
 * The start of a subagent can be in the conversation of another one. So while any
 * subagent is on screen, the call of one that is gone leads back first.
 */
export const findDestination = async (
  $: EngineInterface,
  { agent }: Call,
  view: SiteView
) => {
  if (agent === null) {
    return "call" as const;
  }

  if (agent.id === view.agentId) {
    return "main" as const;
  }

  const listed = await $.agent.list();

  if (listed.some(({ id }) => id === agent.id)) {
    return "subagent" as const;
  }

  return view.agentId === undefined ? ("start" as const) : ("main" as const);
};

const openConversation = async ($: EngineInterface, agent: Agent | null) =>
  await hasMoved($.ui.view(agent === null ? {} : { agentId: agent.id }));

const scrollToCall = async (
  $: EngineInterface,
  id: string,
  tries = MAX_TRIES
): Promise<boolean> => {
  const isShown = await hasMoved(
    $.ui.scroll({ block: "center", to: { requestId: id } })
  );

  if (isShown || tries === 1) {
    return isShown;
  }

  await $.clock.sleep(PAUSE_MS);

  return await scrollToCall($, id, tries - 1);
};

const findStarter = async ($: EngineInterface, agentId: string) => {
  const recorded = await read($, calls);
  const agents = new Map(recorded.map(({ agent }) => [agent?.id, agent]));

  const uses = await Promise.all(
    [null, ...agents.values()].map(async (agent) => {
      const made = await readUses($, agent);

      return (made ?? []).map(({ result, tool_use_id: id }) => ({
        agent,
        id,
        startedId: startedSchema.safeParse(result).data?.agentId,
      }));
    })
  );

  return uses.flat().find(({ startedId }) => startedId === agentId);
};

const showCall = async (
  $: EngineInterface,
  { agent, id }: Pick<Call, "agent" | "id">
): Promise<boolean> => {
  const isOpen = await openConversation($, agent);

  if (isOpen || agent === null) {
    return await scrollToCall($, id);
  }

  const starter = await findStarter($, agent.id);

  return starter !== undefined && (await showCall($, starter));
};

/**
 * Goes where the button of a call leads, or says that it can't. A conversation
 * that was just opened can take a moment until it has its calls, so this tries for half
 * a second. A subagent can start another one, so the call that started a subagent can be
 * in any conversation.
 *
 * After a compaction Claude Code still shows the calls from before. Once the session was
 * resumed, it finds such a call only after the person has scrolled up to it.
 */
export const goToDestination = async (
  $: EngineInterface,
  call: Call,
  destination: Destination
) => {
  if (destination === "main") {
    await openConversation($, null);

    return;
  }

  if (!(await showCall($, call))) {
    $.ui.toast(
      "Claude Code can't find that call. If it's further up in the conversation, scroll there and try again."
    );
  }
};
