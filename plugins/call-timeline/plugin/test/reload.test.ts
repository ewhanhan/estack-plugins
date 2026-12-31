import type { On } from "claude-code";
import { describe, expect, test } from "claude-code/testing";

import {
  EXPLAINED_LATER,
  OUTPUTS,
  SAVED,
  SECOND,
  TEST,
  TESTED,
  createWorld,
  mountPane,
} from "./world.ts";

describe("a call that runs while a setting changes, which reloads the mod", () => {
  const RUNNING = { input: TEST, tool: "Bash", tool_use_id: "saved" };

  const reload = (on: On, ms: number | null = null) => {
    const world = createWorld(on);
    const earlier = `${OUTPUTS}/earlier.output`;
    world.files.set(earlier, "from another command");
    world.flights = [
      {
        agentId: null,
        earlierFiles: [earlier],
        id: "saved",
        isRunningCommand: true,
      },
    ];
    world.saved = [
      { ...SAVED, phase: { ms, kind: "running", since: 995_000 } },
    ];
    world.conversation = [RUNNING];

    return world;
  };

  test("still runs, and its time goes on", async ($, on) => {
    const world = reload(on);
    const { readRow } = await mountPane($);

    expect(await readRow("saved")).toMatch(/^. Bash npm test ━* ?5\.0s$/u);

    await world.clock.advance(2 * SECOND);

    expect(await readRow("saved")).toMatch(/^. Bash npm test ━* ?7\.0s$/u);
  });

  test("shows no output of another command once it is over", async ($, on) => {
    const world = reload(on, 5000);
    world.files.set(`${OUTPUTS}/now.output`, "from another command");
    const { pressCall, readTexts } = await mountPane($);
    await pressCall("saved");

    expect(await readTexts()).toContain(EXPLAINED_LATER);
  });

  test("still shows what it has printed so far", async ($, on) => {
    const world = reload(on);
    world.files.set(`${OUTPUTS}/now.output`, "1 passed so far");
    const { pressCall, readTexts } = await mountPane($);
    await pressCall("saved");

    expect(await readTexts()).toContain("1 passed so far");

    world.files.set(`${OUTPUTS}/now.output`, "2 passed so far");
    await world.clock.advance(SECOND);

    expect(await readTexts()).toContain("2 passed so far");
  });

  test("shows its result once the conversation has it", async ($, on) => {
    const world = reload(on);
    const { find, pressCall } = await mountPane($);
    await pressCall("saved");

    expect(await find({ text: "2 passed" })).toBeUndefined();

    world.conversation = [{ ...RUNNING, ...TESTED }];
    await world.clock.advance(SECOND);

    expect(await find({ text: "2 passed" })).toBeDefined();
  });
});
