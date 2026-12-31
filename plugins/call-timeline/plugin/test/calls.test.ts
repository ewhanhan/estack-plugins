import { describe, expect, test } from "claude-code/testing";

import {
  EDIT,
  EDITED,
  LONG_RUN,
  ROOT,
  SAVED,
  SECOND,
  TEST,
  TESTED,
  TEST_FAILED,
  createWorld,
  endTurn,
  fail,
  finishCalls,
  mountPane,
  startCall,
} from "./world.ts";
import type { Input } from "./world.ts";

const CALLS = { key: "calls", plugin: "call-timeline" } as const;

describe("a call's row", () => {
  test("shows what a finished call was about, and one fact", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    const { readRow } = await mountPane($);

    expect(await readRow("edit")).toBe("✓ Edit src/cart/total.ts +1 −1");
  });

  test("tells waiting from running, and times only the run", async ($, on) => {
    const world = createWorld(on);
    const answer = { runSeconds: 5, sends: TESTED, waitSeconds: 30 };
    await startCall($, world, "test", TEST, answer);
    const { readRow } = await mountPane($);

    expect(await readRow("test")).toBe("? Bash npm test waiting");

    await world.clock.advance(31 * SECOND);

    expect(await readRow("test")).toMatch(/^. Bash npm test 1\.0s$/u);

    await world.clock.advance(4 * SECOND);

    expect(await readRow("test")).toBe("✓ Bash npm test ━━━━━━ 5.0s");
  });

  test("says why a command failed", async ($, on) => {
    const world = createWorld(on);
    const answer = { runSeconds: 1, sends: TEST_FAILED };
    await startCall($, world, "test", TEST, answer);
    await world.clock.advance(SECOND);
    const { readRow } = await mountPane($);

    expect(await readRow("test")).toBe(
      "✗ Bash npm test exit 1 1.0s ▎ AssertionError: expected 90, received 110"
    );
  });

  test("tells a refusal from a mistake in the call", async ($, on) => {
    const world = createWorld(on);

    const wrong = fail(
      "<tool_use_error>String to replace not found in file.</tool_use_error>"
    );

    await startCall($, world, "refused", TEST, {
      refusal: "Not on this branch.",
      sends: TESTED,
    });
    await startCall($, world, "wrong", EDIT, { sends: wrong });
    const { readRow } = await mountPane($);

    expect(await readRow("refused")).toBe(
      "⊘ Bash npm test denied ▎ Not on this branch."
    );
    expect(await readRow("wrong")).toBe(
      "✗ Edit src/cart/total.ts ▎ String to replace not found in file."
    );
  });

  test("keeps the name of a file that is deep in other folders", async ($, on) => {
    const world = createWorld(on);
    const folders = "node_modules/.pnpm/".repeat(30);
    const input = { ...EDIT, file_path: `${ROOT}/${folders}total.ts` };
    await startCall($, world, "edit", input, { sends: EDITED });
    const { readRow } = await mountPane($);

    expect(await readRow("edit")).toMatch(/^✓ Edit .*\/total\.ts \+1 −1$/u);
  });

  test("names what a tool of an MCP server does before the server", async ($, on) => {
    const world = createWorld(on);
    const sends = { sends: { result: "", text: "" } };
    const teams: Input = { tool: "mcp__github__list_teams" };
    await startCall($, world, "teams", teams, sends);
    const terminal = await mountPane($);
    const vscode = await mountPane($, { surface: "vscode" });
    const button = await vscode.find({ key: "call-teams" });

    expect(await terminal.readRow("teams")).toBe("✓ list_teams");
    expect(button?.props["label"]).toBe("✓ list_teams (github)");
  });

  test("ends a call that an earlier session left running", async ($, on) => {
    const world = createWorld(on);

    world.saved = [
      { ...SAVED, id: "old", phase: { kind: "running", ms: null, since: 0 } },
    ];

    const { readRow } = await mountPane($);

    expect(await readRow("old")).toBe("■ Bash npm test");
  });
});

describe("a call that nothing waits for anymore", () => {
  test("ends with the turn", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "test", TEST, {
      runSeconds: LONG_RUN,
      sends: TESTED,
    });
    const { readRow } = await mountPane($);
    await endTurn($);

    expect(await readRow("test")).toBe("■ Bash npm test");

    await finishCalls(world);
  });

  test("ends with the turn of the subagent that made it", async ($, on) => {
    const world = createWorld(on);
    const input = { ...TEST, agentId: "a" };
    await startCall($, world, "test", input, {
      runSeconds: LONG_RUN,
      sends: TESTED,
    });
    const { readRow } = await mountPane($);
    await endTurn($);

    expect(await readRow("test")).toMatch(/^[^■] Bash npm test/u);

    await endTurn($, { agentId: "a" });

    expect(await readRow("test")).toBe("■ Bash npm test");

    await finishCalls(world);
  });
});

describe("each call", () => {
  test("reaches the tool, and its answer Claude, as they were", async ($, on) => {
    const world = createWorld(on);
    world.answers.set("test", { sends: TESTED });
    const call = { ...TEST, tool_use_id: "test" };

    expect(await $.tool.call(call)).toEqual(TESTED);
    expect(world.received).toEqual([call]);
  });

  test("is saved with the conversation", async ($, on) => {
    const world = createWorld(on);
    const lasting = new Set<string | undefined>();

    on("state.set", CALLS, async (_$, event, next) => {
      lasting.add(event.lasts);

      return await next(event);
    });

    await startCall($, world, "test", TEST, { sends: TESTED });

    expect([...lasting]).toEqual(["transcript"]);
  });
});

describe("many calls at once", () => {
  test(
    "are all listed, each with how it ended",
    { timeoutMs: 30_000 },
    async ($, on) => {
      const world = createWorld(on);
      const ids = Array.from({ length: 90 }, (_, index) => `test-${index}`);

      const calls = ids.map(async (id) => {
        world.answers.set(id, { runSeconds: 1, sends: TEST_FAILED });

        return await $.tool.call({ ...TEST, tool_use_id: id });
      });

      await world.clock.settle();
      await world.clock.advance(SECOND);
      await Promise.all(calls);
      const { readRow } = await mountPane($, { rows: 400 });
      const rows = await Promise.all(ids.map(readRow));

      expect([...new Set(rows)]).toEqual([
        "✗ Bash npm test exit 1 1.0s ▎ AssertionError: expected 90, received 110",
      ]);
    }
  );
});

test("Claude gets the result as the tool sent it", async ($, on) => {
  const { answers } = createWorld(on);
  answers.set("edit", { sends: EDITED });

  expect(await $.tool.call({ ...EDIT, tool_use_id: "edit" })).toEqual(EDITED);
});
