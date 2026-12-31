import type { EngineInterface, RenderSurface, SiteView } from "claude-code";

import type { Call } from "../plugin/types/index.d.ts";
import { hasMoved } from "./follow.ts";
import { CONVERSATION, PANE } from "./pane-keys.ts";

/** The conversation of a subagent, or without an ID that of Claude. */
export type Conversation = Pick<SiteView, "agentId">;

const MAIN: Conversation = {};

type Screen = {
  readonly surface: RenderSurface;
  /** The conversation on screen. */
  readonly view: Conversation;
};

/**
 * Finds the conversation that the button of a call opens. Null when there is none to
 * open, so the call needs no button.
 *
 * Claude Code can show a subagent only as long as it lists it. That is until about half
 * a minute after it ends, or just until it ends when Claude waits for it. VS Code never
 * shows one when a mod asks for it.
 *
 * What the person writes goes to the subagent on screen. So while there is one, every
 * other call leads back to Claude.
 */
export const findConversation = async (
  $: EngineInterface,
  { agent }: Pick<Call, "agent">,
  { surface, view }: Screen
) => {
  if (surface === "vscode") {
    return null;
  }

  if (agent !== null && agent.id !== view.agentId) {
    const listed = await $.agent.list();

    if (listed.some(({ id }) => id === agent.id)) {
      return { agentId: agent.id } satisfies Conversation;
    }
  }

  return view.agentId === undefined ? null : MAIN;
};

/**
 * Opens a conversation, or says that it can't. A subagent can be gone by now.
 *
 * Once all subagents have ended, Claude Code lists them below the prompt box only while
 * one is on screen. So in a fullscreen terminal the pane gets lower here, and after a
 * click it would leave the button that leads back out of view.
 */
export const openConversation = async (
  $: EngineInterface,
  conversation: Conversation
) => {
  if (!(await hasMoved($.ui.view(conversation)))) {
    $.ui.toast("Claude Code can't open that conversation right now.");
  } else if (conversation.agentId !== undefined) {
    await hasMoved($.ui.scroll({ in: PANE, to: { key: CONVERSATION } }));
  }
};
