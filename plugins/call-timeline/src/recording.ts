import { read } from "claude-code";
import type { EngineInterface, On } from "claude-code";

import type { Agent, Phase, Subject } from "../plugin/types/index.d.ts";
import { addCall, changePhase } from "./calls.ts";
import { addFlight, endFlight, endTurn, findFlight } from "./flights.ts";
import { isShell, watchCommand } from "./live-output.ts";
import { readOutcome } from "./outcome.ts";
import { changeCalls, changeFlights, flights } from "./state.ts";
import { toOneLine } from "./text.ts";
import type { Use } from "./tool.ts";
import { findTool } from "./tools.ts";
import { rememberUse, toAnswer } from "./uses.ts";
import type { RecentUses } from "./uses.ts";

const MAX_SUBJECT_LENGTH = 200;
const MAX_TASK_LENGTH = 100;

const savePhase = async (
  $: EngineInterface,
  id: string,
  change: (phase: Phase) => Phase
) => {
  await changeCalls($, (all) => changePhase(all, id, change));
};

const shortenSubject = ({ kind, text }: Subject, root: string) => {
  const isInProject = kind === "path" && text.startsWith(`${root}/`);
  const shortest = isInProject ? text.slice(root.length + 1) : text;

  return {
    kind,
    text: toOneLine(shortest, MAX_SUBJECT_LENGTH),
  } satisfies Subject;
};

const findAgent = async ($: EngineInterface, id: string) => {
  const agents = await $.agent.list();
  const known = agents.find((agent) => agent.id === id);
  const task = toOneLine(known?.description ?? "", MAX_TASK_LENGTH);

  return { id, task: task === "" ? "Subagent" : task } satisfies Agent;
};

/**
 * Lists each call that Claude and its subagents make. It only watches: what a
 * tool gets, and what Claude gets back, stay as they are.
 *
 * Two events tell how a call goes. `tool.call` is around all of it, the wait for
 * permission included. `tool.run` is around the run alone, so it gives the
 * duration, and a call without one was refused.
 *
 * Each call keeps the task of the subagent that made it, because Claude Code forgets
 * a subagent some time after it ends.
 *
 * A changed setting loads the mod again, and the hooks that wait for a call go on in
 * the old one. So what they know of the call is kept in the session's state, where the
 * new one finds it. A hook that is cut off never says that its call is over, so the end
 * of the turn does.
 *
 * The list is saved with the conversation, so it is there after a resume. The
 * input and the result of a call aren't in it: they can be megabytes, and the
 * conversation has them already. The newest ones are kept in `recent`.
 */
export const recordCalls = (on: On, recent: RecentUses) => {
  on("tool.call", async ($, e, next) => {
    const {
      agentId = null,
      requestMeta: _requestMeta,
      tool,
      tool_use_id: id,
      ...input
    } = e;

    await changeFlights($, (all) => addFlight(all, { agentId, id }));
    const use: Use = { answer: null, input };
    rememberUse(recent, id, use);

    try {
      const since = await $.clock.now();
      const root = await $.session.root();
      const subject = shortenSubject(findTool(tool).readSubject(use), root);
      const agent = agentId === null ? null : await findAgent($, agentId);

      await changeCalls($, (all) =>
        addCall(all, {
          phase: { kind: "waiting", since },
          agent,
          id,
          subject,
          tool,
        })
      );

      const ran = await next(e);
      const answer = toAnswer(ran);
      const isAborted = next.signal.aborted;
      rememberUse(recent, id, { answer, input });
      await savePhase($, id, (phase) => {
        const ms = phase.kind === "running" ? phase.ms : null;

        return readOutcome(answer, { isAborted, ms, tool });
      });

      return ran;
    } finally {
      await changeFlights($, (all) => endFlight(all, id));
    }
  });

  on("turn.complete", async ($, e, next) => {
    const { agentId = null } = e;
    await changeFlights($, (all) => endTurn(all, agentId));

    return await next(e);
  });

  on("tool.run", async ($, e, next) => {
    const { tool, tool_use_id: id } = e;
    const flight = findFlight(await read($, flights), id);

    if (flight === null) {
      return await next(e);
    }

    if (isShell(tool)) {
      await watchCommand($, id);
    }

    const since = await $.clock.now();
    await savePhase($, id, () => ({ kind: "running", ms: null, since }));

    try {
      return await next(e);
    } finally {
      const ms = (await $.clock.now()) - since;
      await savePhase($, id, () => ({ kind: "running", ms, since }));
    }
  });
};
