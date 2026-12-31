import type { On } from "claude-code";
import { describe, expect, test } from "claude-code/testing";
import type { Engine } from "claude-code/testing";

import { EDIT, EDITED, createWorld, mountPane, startCall } from "./world.ts";

describe("the calls of subagents", () => {
  const FIX = "Fix the cart total";
  const CHECK = "Check the tests";

  const startMixed = async ($: Engine, on: On) => {
    const world = createWorld(on);
    world.tasks.set("a", FIX).set("b", CHECK);
    const sends = { sends: EDITED };
    await startCall($, world, "claude-1", EDIT, sends);
    await startCall($, world, "a-1", { ...EDIT, agentId: "a" }, sends);
    await startCall($, world, "b-1", { ...EDIT, agentId: "b" }, sends);
    await startCall($, world, "b-2", { ...EDIT, agentId: "b" }, sends);
    await startCall($, world, "claude-2", EDIT, sends);

    return world;
  };

  test("come below the task, and Claude's own below its name", async ($, on) => {
    await startMixed($, on);
    const { readCallers } = await mountPane($);

    expect(await readCallers()).toEqual([`↳ ${FIX}`, `↳ ${CHECK}`, "Claude"]);
  });

  test("have the task right above them when they are expanded", async ($, on) => {
    await startMixed($, on);
    const { pressCall, readCallers } = await mountPane($);
    await pressCall("b-2");

    expect(await readCallers()).toEqual([
      `↳ ${FIX}`,
      `↳ ${CHECK}`,
      `↳ ${CHECK}`,
      "Claude",
    ]);
  });

  test("have nothing before their button in VS Code, which draws it as text then", async ($, on) => {
    await startMixed($, on);
    const vscode = await mountPane($, { surface: "vscode" });
    const collapsed = await vscode.find({ key: "entry-a-1" });
    await vscode.pressCall("b-2");
    const expanded = await vscode.find({ key: "expanded-entry-b-2" });

    expect(collapsed?.text).not.toContain(FIX);
    expect(expanded?.text).not.toContain(CHECK);
    expect(await vscode.readCallers()).toContain(`↳ ${CHECK}`);
  });

  test("keep the task after the subagent is gone", async ($, on) => {
    const world = await startMixed($, on);
    world.tasks.clear();
    const { readCallers } = await mountPane($);

    expect(await readCallers()).toContain(`↳ ${FIX}`);
  });

  test("lead to the subagent, and back", async ($, on) => {
    const world = await startMixed($, on);

    const { pressCall, pressConversation, readConversation, resize } =
      await mountPane($);

    await pressCall("a-1");

    expect(await readConversation()).toBe("Open subagent →");

    await pressConversation();

    expect(world.viewedId).toBe("a");

    await resize({ viewedId: "a" });

    expect(await readConversation()).toBe("← Back to Claude");

    await pressConversation();

    expect(world.viewedId).toBeNull();
  });

  test("lead nowhere once the subagent is gone", async ($, on) => {
    const world = await startMixed($, on);

    const { pressCall, pressConversation, readConversation, resize } =
      await mountPane($);

    await pressCall("a-1");
    world.tasks.clear();
    await pressConversation();

    expect(world.toasts).toEqual([
      "Claude Code can't open that conversation right now.",
    ]);

    await resize({});

    expect(await readConversation()).toBeUndefined();
  });

  for (const id of ["b-1", "claude-1"]) {
    test(`lead back from another subagent, as ${id} does`, async ($, on) => {
      const world = await startMixed($, on);
      world.tasks.delete("b");
      world.viewedId = "a";

      const { pressCall, pressConversation, readConversation, resize } =
        await mountPane($, { viewedId: "a" });

      await pressCall(id);

      expect(await readConversation()).toBe("← Back to Claude");

      await pressConversation();

      expect(world.viewedId).toBeNull();

      await resize({ viewedId: null });

      expect(await readConversation()).toBeUndefined();
    });
  }

  test("are told apart when Claude Code knows no task", async ($, on) => {
    const world = createWorld(on);
    await startCall(
      $,
      world,
      "a-1",
      { ...EDIT, agentId: "a" },
      { sends: EDITED }
    );
    const { readCallers } = await mountPane($);

    expect(await readCallers()).toEqual(["↳ Subagent"]);
  });
});
