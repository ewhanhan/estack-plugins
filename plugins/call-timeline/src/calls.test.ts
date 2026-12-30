import { describe, expect, it } from "vite-plus/test";

import type { Call, Phase } from "../plugin/types/index.d.ts";
import {
  addCall,
  changePhase,
  changesCaller,
  isFilter,
  measure,
  stopOrphans,
} from "./calls.ts";

const DONE: Phase = { kind: "done", ms: 1200, note: "", problem: "" };

const createCall = (id: string, phase: Phase = DONE, text = "ls") =>
  ({
    id,
    phase,
    agent: null,
    subject: { kind: "text", text },
    tool: "Bash",
  }) satisfies Call;

const readIds = (calls: readonly Call[]) => calls.map(({ id }) => id);

const createMany = (amount: number, text?: string) =>
  Array.from({ length: amount }, (_call, index) =>
    createCall(String(index), DONE, text)
  );

describe(addCall, () => {
  it("lists a call once, also when it is added again", () => {
    const calls = [createCall("a"), createCall("b")];

    expect(readIds(addCall(calls, createCall("a")))).toStrictEqual(["b", "a"]);
  });

  it("keeps the newest 200", () => {
    const calls = addCall(createMany(200), createCall("new"));

    expect(calls).toHaveLength(200);
    expect(readIds(calls).at(0)).toBe("1");
    expect(readIds(calls).at(-1)).toBe("new");
  });

  it("keeps fewer when they are too long to save", () => {
    const calls = addCall(createMany(150, "x".repeat(1000)), createCall("new"));

    expect(JSON.stringify(calls).length).toBeLessThan(100_000);
    expect(readIds(calls).at(-1)).toBe("new");
  });
});

describe(changePhase, () => {
  it("changes only that call", () => {
    const calls = [
      createCall("a", { kind: "waiting", since: 0 }),
      createCall("b", { kind: "waiting", since: 0 }),
    ];

    expect(
      changePhase(calls, "b", () => DONE).map(({ phase }) => phase.kind)
    ).toStrictEqual(["waiting", "done"]);
  });
});

describe(stopOrphans, () => {
  it("ends the calls that nothing waits for, and leaves the others", () => {
    const calls = [
      createCall("lost", { kind: "running", ms: null, since: 0 }),
      createCall("followed", { kind: "running", ms: null, since: 0 }),
      createCall("finished"),
    ];

    const kinds = stopOrphans(calls, (id) => id === "followed").map(
      ({ phase }) => phase.kind
    );

    expect(kinds).toStrictEqual(["stopped", "running", "done"]);
  });
});

describe(measure, () => {
  it("doesn't count the wait for permission", () => {
    const waiting = createCall("a", { kind: "waiting", since: 1000 });
    const running: Phase = { kind: "running", ms: null, since: 1000 };

    expect(measure(waiting, 5000)).toBe(0);
    expect(measure(createCall("a", running), 5000)).toBe(4000);
    expect(measure(createCall("a", { ...running, ms: 1500 }), 5000)).toBe(1500);
    expect(measure(createCall("a"), 5000)).toBe(1200);
  });
});

describe(isFilter, () => {
  it("knows the filters by name", () => {
    expect(isFilter("failed")).toBeTruthy();
    expect(isFilter("toString")).toBeFalsy();
  });
});

describe(changesCaller, () => {
  const byClaude = createCall("claude");
  const first = { ...byClaude, agent: { id: "a", task: "Fix the total" } };
  const second = { ...byClaude, agent: { id: "b", task: "Fix the total" } };

  it("tells subagents apart that have the same task", () => {
    expect(changesCaller(second, first)).toBeTruthy();
    expect(changesCaller(first, first)).toBeFalsy();
  });

  it("notices when Claude goes on itself", () => {
    expect(changesCaller(byClaude, first)).toBeTruthy();
  });

  it("expects Claude to make the first call", () => {
    expect(changesCaller(byClaude, undefined)).toBeFalsy();
    expect(changesCaller(first, undefined)).toBeTruthy();
  });
});
