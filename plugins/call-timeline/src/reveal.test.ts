import { update } from "claude-code";
import type { EngineInterface } from "claude-code";
import { describe, expect, it } from "vite-plus/test";

import type { Agent, Call } from "../plugin/types/index.d.ts";
import { findDestination, goToDestination } from "./reveal.ts";
import { calls } from "./state.ts";

const FIX: Agent = { id: "fix", task: "Fix the cart total" };
const CHECK: Agent = { id: "check", task: "Check the tests" };

const createCall = (id: string, agent: Agent | null) =>
  ({
    agent,
    id,
    phase: { kind: "done", ms: 5, note: "", problem: "" },
    subject: { kind: "text", text: id },
    tool: "Bash",
  }) satisfies Call;

const CLAUDES = createCall("claudes", null);
const FIXES = createCall("fixes", FIX);
const CHECKS = createCall("checks", CHECK);

const CONVERSATIONS = new Map([
  ["check", [{ id: "checks", startedId: null }]],
  [
    "fix",
    [
      { id: "fixes", startedId: null },
      { id: "starts-check", startedId: CHECK.id },
    ],
  ],
  [
    "main",
    [
      { id: "claudes", startedId: null },
      { id: "starts-fix", startedId: FIX.id },
    ],
  ],
]);

type Options = {
  readonly listed: readonly Agent[];
  readonly refusalsAfterOpening?: number;
  readonly viewed?: Agent;
};

const createSession = async ({
  listed,
  refusalsAfterOpening = 0,
  viewed,
}: Options) => {
  const toasts: string[] = [];
  let conversation = viewed?.id ?? "main";
  let refusalsLeft = 0;
  let scrolledTo: string | null = null;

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

  const clock: Pick<EngineInterface["clock"], "sleep"> = {
    sleep: async () => {
      await Promise.resolve();
    },
  };

  const session = {
    messages: async ({ agentId = "main" }: { readonly agentId?: string }) =>
      await Promise.resolve([
        {
          role: "assistant",
          text: "",
          toolUses: (CONVERSATIONS.get(agentId) ?? []).map(
            ({ id, startedId }) => ({
              input: {},
              result: { agentId: startedId },
              tool: "Agent",
              tool_use_id: id,
            })
          ),
        },
      ]),
  };

  const ui: Pick<EngineInterface["ui"], "scroll" | "toast" | "view"> = {
    scroll: async ({ to }) => {
      if (to === "end" || to === "start" || "key" in to) {
        return await Promise.resolve({ deny: "The stand-in has no pane." });
      }

      const { requestId } = to;
      const drawn = refusalsLeft === 0 ? CONVERSATIONS.get(conversation) : [];
      const isDrawn = drawn?.some(({ id }) => id === requestId) ?? false;

      if (!isDrawn) {
        refusalsLeft = Math.max(0, refusalsLeft - 1);

        return { deny: "nothing drawn under that requestId" };
      }

      scrolledTo = requestId;

      return {};
    },
    toast: (text = "") => {
      toasts.push(text);
    },
    view: async ({ agentId }) => {
      if (agentId !== undefined && !listed.some(({ id }) => id === agentId)) {
        return await Promise.resolve({ deny: "no agent under that id" });
      }

      conversation = agentId ?? "main";
      refusalsLeft = refusalsAfterOpening;

      return {};
    },
  };

  // SAFETY: The functions under test call nothing else. Another call fails the test.
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- See above.
  const $ = { agent, clock, session, ui } as EngineInterface;
  await update($, calls, () => [CLAUDES, FIXES, CHECKS]);

  return { $, readPlace: () => ({ conversation, scrolledTo, toasts }) };
};

describe(findDestination, () => {
  it.each([
    {
      call: CLAUDES,
      destination: "call",
      listed: [],
      view: { agentId: FIX.id },
    },
    {
      call: FIXES,
      destination: "subagent",
      listed: [FIX],
      view: { agentId: CHECK.id },
    },
    {
      call: FIXES,
      destination: "main",
      listed: [FIX],
      view: { agentId: FIX.id },
    },
    { call: FIXES, destination: "start", listed: [CHECK], view: {} },
  ])(
    "leads from $call.id to the $destination",
    async ({ call, destination, listed, view }) => {
      const { $ } = await createSession({ listed });

      await expect(findDestination($, call, view)).resolves.toBe(destination);
    }
  );
});

describe(goToDestination, () => {
  it("shows one of Claude's own calls while a subagent is on screen", async () => {
    const { $, readPlace } = await createSession({
      listed: [FIX],
      viewed: FIX,
    });

    await goToDestination($, CLAUDES, "call");

    expect(readPlace()).toStrictEqual({
      conversation: "main",
      scrolledTo: "claudes",
      toasts: [],
    });
  });

  it("shows a subagent's call where the subagent made it", async () => {
    const { $, readPlace } = await createSession({ listed: [FIX] });
    await goToDestination($, FIXES, "subagent");

    expect(readPlace()).toStrictEqual({
      conversation: "fix",
      scrolledTo: "fixes",
      toasts: [],
    });
  });

  it("waits until a conversation that was just opened has its calls", async () => {
    const { $, readPlace } = await createSession({
      listed: [FIX],
      refusalsAfterOpening: 3,
    });

    await goToDestination($, FIXES, "subagent");

    expect(readPlace()).toMatchObject({ scrolledTo: "fixes", toasts: [] });
  });

  it("goes back to the main conversation, and leaves it where it was", async () => {
    const { $, readPlace } = await createSession({
      listed: [FIX],
      viewed: FIX,
    });

    await goToDestination($, FIXES, "main");

    expect(readPlace()).toStrictEqual({
      conversation: "main",
      scrolledTo: null,
      toasts: [],
    });
  });

  it.each([
    { conversation: "fix", listed: [FIX], scrolledTo: "starts-check" },
    { conversation: "main", listed: [], scrolledTo: "starts-fix" },
  ])(
    "shows in the $conversation conversation where a subagent that is gone started",
    async ({ conversation, listed, scrolledTo }) => {
      const { $, readPlace } = await createSession({ listed });
      await goToDestination($, CHECKS, "start");

      expect(readPlace()).toStrictEqual({
        conversation,
        scrolledTo,
        toasts: [],
      });
    }
  );

  it("leads back from the subagent that started one that is gone", async () => {
    const { $, readPlace } = await createSession({ listed: [FIX] });
    await goToDestination($, CHECKS, "start");
    const { conversation: agentId } = readPlace();
    const next = await findDestination($, CHECKS, { agentId });
    await goToDestination($, CHECKS, next);

    expect(agentId).toBe(FIX.id);
    expect(readPlace()).toMatchObject({ conversation: "main", toasts: [] });
    await expect(findDestination($, CHECKS, {})).resolves.toBe("start");
  });

  it("says so when no conversation has the call", async () => {
    const { $, readPlace } = await createSession({ listed: [] });
    await goToDestination($, createCall("compacted", null), "call");

    expect(readPlace()).toMatchObject({
      scrolledTo: null,
      toasts: [
        "Claude Code can't find that call. If it's further up in the conversation, scroll there and try again.",
      ],
    });
  });
});
