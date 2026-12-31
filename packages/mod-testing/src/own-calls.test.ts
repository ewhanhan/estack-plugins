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
    ask: (blocks: Request["blocks"]) =>
      own.scenario.answer({ blocks, project: "/shop" }),
  };
};

describe(addOwnCalls, () => {
  it("makes each call once, when the person asks for it", () => {
    const { add, ask } = start();
    const first = say(add(LIST));
    const second = say(`They sent this while you worked:\n${add(PRINT)}\n`);

    expect(ask([first])).toStrictEqual({
      calls: [{ ...LIST, id: "toolu_own_1" }],
    });
    expect(ask([first, ...finish("toolu_own_1"), second])).toStrictEqual({
      calls: [{ ...PRINT, id: "toolu_own_2" }],
    });
    expect(ask([say(`Sum this up: ${first.text}`)])).toStrictEqual({
      words: "Answer 1",
    });
  });

  it("gives the call to Claude too when a mod quoted the prompt first", () => {
    const { add, ask } = start();
    const prompt = say(add(LIST));
    const call = { calls: [{ ...LIST, id: "toolu_own_1" }] };

    expect(ask([say(`Name this: ${prompt.text}`)])).toStrictEqual(call);
    expect(ask([prompt])).toStrictEqual(call);
    expect(ask([prompt, ...finish("toolu_own_1")])).toStrictEqual({
      words: "Answer 1",
    });
  });

  it("hides the call from the scenario, and leaves the rest to it", () => {
    const { add, answers, ask, seen } = start();
    const prompt = say(add(LIST));
    ask([say("Hello."), prompt]);
    const planned = finish("toolu_1");

    expect(
      ask([say("Hello."), ...planned, prompt, ...finish("toolu_own_1")])
    ).toStrictEqual({ words: "Answer 1" });
    expect(seen).toStrictEqual([[say("Hello."), ...planned, prompt]]);
    expect(answers).toStrictEqual([{ words: "Answer 1" }]);
  });
});
