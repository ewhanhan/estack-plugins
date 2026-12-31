import type { Register, ToolCallResult } from "claude-code";

type Ran = {
  readonly agentId: string | undefined;
  readonly hook: ToolCallResult;
};

const ran = new Map<string, Ran>();

/**
 * A mod for `pnpm run play` and `pnpm run drive`. Its command `/calls` writes a file with
 * what the timeline gets to know about each call: `hook` is what the hook of the call got
 * when it was over, and `conversation` is what the conversation has of it now. The
 * timeline shows a new call from the first, and an older one from the second.
 */
export const register: Register = (on) => {
  on("session.start", async ($, event, next) => {
    await $.command.register({
      name: "calls",
      description: "Write down what a mod gets to know about each call",
    });

    return await next(event);
  });

  on("tool.call", async (_$, event, next) => {
    const hook = await next(event);
    ran.set(event.tool_use_id, { hook, agentId: event.agentId });

    return hook;
  });

  on("command.run", { command: "calls" }, async ($) => {
    const file = await $.env.get("CALLS_FILE");

    if (file === undefined) {
      return { text: "Say in CALLS_FILE which file to write." };
    }

    const agents = new Set([...ran.values()].map(({ agentId }) => agentId));

    const conversations = await Promise.all(
      [...agents.add(undefined)].map(
        async (agentId) =>
          await $.session.messages(agentId === undefined ? {} : { agentId })
      )
    );

    const calls = conversations
      .flatMap((messages) => ("deny" in messages ? [] : messages))
      .flatMap(({ toolUses }) => toolUses)
      .map(({ input, tool, tool_use_id: id, ...conversation }) => ({
        conversation,
        id,
        input,
        tool,
        hook: ran.get(id)?.hook ?? null,
      }));

    await $.fs.write(file, JSON.stringify(calls, null, 2));

    return { text: `Wrote ${calls.length} calls to ${file}` };
  });
};
