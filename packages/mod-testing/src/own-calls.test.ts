import { setTimeout as wait } from "node:timers/promises";

import { describe, expect, it } from "vite-plus/test";

import type { Request } from "./api.ts";
import { addOwnCalls } from "./own-calls.ts";

const LIST = { input: { command: "ls" }, tool: "Bash" };
const PRINT = { input: { command: "pwd" }, tool: "Bash" };

const say = (text: string) => ({ text, type: "text" });

const finish = (id: string) =>
  [
    { id, text: "", type: "tool_use" },
    { id, text: "", type: "tool_result" },
  ] as const;

const start = () => {
  const seen: Request["blocks"][] = [];

  const own = addOwnCalls({
    answer: ({ blocks }) => {
      seen.push(blocks);

      return { words: `Answer ${seen.length}` };
    },
  });

  return {
    ...own,
    seen,
    ask: async (blocks: Request["blocks"]) =>
      await own.scenario.answer({ blocks, project: "/shop" }),
  };
};

describe(addOwnCalls, () => {
  it("makes each call once, when the person asks for it", async () => {
    const { add, ask } = start();
    const first = say(add(LIST));
    const second = say(`They sent this while you worked:\n${add(PRINT)}\n`);

    await expect(ask([first])).resolves.toStrictEqual({
      calls: [{ ...LIST, id: "toolu_own_1" }],
    });
    await expect(
      ask([first, ...finish("toolu_own_1"), second])
    ).resolves.toStrictEqual({ calls: [{ ...PRINT, id: "toolu_own_2" }] });
    await expect(
      ask([say(`Sum this up: ${first.text}`)])
    ).resolves.toStrictEqual({ words: "Answer 1" });
  });

  it("gives the call to Claude too when a mod quoted the prompt first", async () => {
    const { add, ask } = start();
    const prompt = say(add(LIST));
    const call = { calls: [{ ...LIST, id: "toolu_own_1" }] };

    await expect(
      ask([say(`Name this: ${prompt.text}`)])
    ).resolves.toStrictEqual(call);
    await expect(ask([prompt])).resolves.toStrictEqual(call);
    await expect(
      ask([prompt, ...finish("toolu_own_1")])
    ).resolves.toStrictEqual({ words: "Answer 1" });
  });

  it("hides the call from the scenario, and leaves the rest to it", async () => {
    const { add, answers, ask, seen } = start();
    const prompt = say(add(LIST));
    await ask([say("Hello."), prompt]);
    const planned = finish("toolu_1");

    await expect(
      ask([say("Hello."), ...planned, prompt, ...finish("toolu_own_1")])
    ).resolves.toStrictEqual({ words: "Answer 1" });
    expect(seen).toStrictEqual([[say("Hello."), ...planned, prompt]]);
    expect(answers).toStrictEqual([{ words: "Answer 1" }]);
  });

  it("waits for a scenario that answers later", async () => {
    const { answers, scenario } = addOwnCalls({
      answer: async () => await wait(20, { words: "Later." }),
    });

    await expect(
      scenario.answer({ blocks: [say("Hello.")], project: "/shop" })
    ).resolves.toStrictEqual({ words: "Later." });
    expect(answers).toStrictEqual([{ words: "Later." }]);
  });
});
