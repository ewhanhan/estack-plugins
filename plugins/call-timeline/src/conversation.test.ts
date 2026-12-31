import type { EngineInterface } from "claude-code";
import { describe, expect, it } from "vite-plus/test";

import type { Agent, Call } from "../plugin/types/index.d.ts";
import { findConversation, openConversation } from "./conversation.ts";
import type { Conversation } from "./conversation.ts";
import { followNewest } from "./follow.ts";
import { createPane } from "./stand-in-pane.ts";

const FIX: Agent = { id: "fix", task: "Fix the cart total" };
const CHECK: Agent = { id: "check", task: "Check the tests" };

const createCall = (id: string) =>
  ({
    id,
    agent: FIX,
    phase: { kind: "done", ms: 5, note: "", problem: "" },
    subject: { kind: "text", text: id },
    tool: "Bash",
  }) satisfies Call;

const createSession = (listed: readonly Agent[]) => {
  const toasts: string[] = [];
  let opened: Conversation | null = null;

  const agent: Pick<EngineInterface["agent"], "list"> = {
    list: async () =>
      await Promise.resolve(
        listed.map(({ id, task }) => ({
          id,
          cwd: "/shop",
          description: task,
          hasRow: true,
          kind: "local_agent",
          label: task,
          startTime: 0,
          status: "running",
          taskStatus: "running",
          tokenCount: 0,
          tokenSamples: [],
          type: "general-purpose",
        }))
      ),
  };

  const ui: Pick<EngineInterface["ui"], "scroll" | "toast" | "view"> = {
    scroll: async () => await Promise.resolve({}),
    toast: (text = "") => {
      toasts.push(text);
    },
    view: async (view) => {
      const { agentId } = view;

      if (agentId !== undefined && !listed.some(({ id }) => id === agentId)) {
        return await Promise.resolve({ deny: "no agent under that id" });
      }

      opened = view;

      return {};
    },
  };

  // SAFETY: The functions under test call nothing else. Another call fails the test.
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- See above.
  const $ = { agent, ui } as EngineInterface;

  return { $, readScreen: () => ({ opened, toasts }) };
};

describe(findConversation, () => {
  const MAIN = {};
  const FIXING = { agentId: FIX.id };
  const CHECKING = { agentId: CHECK.id };

  it.each([
    { agent: null, found: null, listed: [FIX], view: MAIN },
    { agent: null, found: MAIN, listed: [FIX], view: FIXING },
    { agent: FIX, found: FIXING, listed: [FIX], view: MAIN },
    { agent: FIX, found: FIXING, listed: [FIX, CHECK], view: CHECKING },
    { agent: FIX, found: MAIN, listed: [FIX], view: FIXING },
    { agent: FIX, found: null, listed: [CHECK], view: MAIN },
    { agent: FIX, found: MAIN, listed: [CHECK], view: CHECKING },
  ])(
    "finds $found for a call of $agent.id, with $view on screen",
    async ({ agent, found, listed, view }) => {
      const { $ } = createSession(listed);

      await expect(
        findConversation($, { agent }, { surface: "terminal", view })
      ).resolves.toStrictEqual(found);
    }
  );

  it.each([
    { found: FIXING, surface: "desktop" },
    { found: FIXING, surface: "mobile" },
    { found: null, surface: "vscode" },
  ] as const)(
    "finds $found for a call of a subagent in $surface",
    async ({ found, surface }) => {
      const { $ } = createSession([FIX]);

      await expect(
        findConversation($, { agent: FIX }, { surface, view: MAIN })
      ).resolves.toStrictEqual(found);
    }
  );
});

describe(openConversation, () => {
  it.each([{ agentId: FIX.id }, {}])("opens %j", async (conversation) => {
    const { $, readScreen } = createSession([FIX]);
    await openConversation($, conversation);

    expect(readScreen()).toStrictEqual({ opened: conversation, toasts: [] });
  });

  it("keeps the way back in view when the pane gets lower", async () => {
    const { addCalls, open, readMore, toggle } = await createPane(followNewest);

    await addCalls(createCall("first"), createCall("second"));
    await toggle("second");

    await expect(readMore()).resolves.toStrictEqual({ above: 1, below: 0 });

    await open({ agentId: FIX.id });

    await expect(readMore()).resolves.toStrictEqual({ above: 3, below: 1 });
  });

  it("says so when the subagent is gone by now", async () => {
    const { $, readScreen } = createSession([]);
    await openConversation($, { agentId: FIX.id });

    expect(readScreen()).toStrictEqual({
      opened: null,
      toasts: ["Claude Code can't open that conversation right now."],
    });
  });
});
