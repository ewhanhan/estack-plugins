import { describe, expect, test } from "claude-code/testing";

import { PIXEL } from "./pictures.ts";
import {
  EDIT,
  EDITED,
  READ_SCREENSHOT,
  ROOT,
  TEST,
  TEST_FAILED,
  createWorld,
  finishCalls,
  mountPane,
  startCall,
  succeed,
} from "./world.ts";
import type { Input } from "./world.ts";

describe("the apps", () => {
  test("write the name of a file before its folder, which they may cut", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    const { findPath, pressCall } = await mountPane($, { surface: "desktop" });

    expect(await findPath("total.ts  src/cart/")).toMatchObject({
      wrap: "truncate-end",
    });

    await pressCall("edit");

    expect(await findPath("src/cart/total.ts")).toMatchObject({ wrap: "wrap" });
  });

  test("give a tall picture a box of its own shape", async ($, on) => {
    const world = createWorld(on);

    const phone = succeed({
      file: {
        base64: PIXEL,
        dimensions: { originalHeight: 2556, originalWidth: 1179 },
        originalSize: 86_016,
        type: "image/png",
      },
      type: "image",
    });

    await startCall($, world, "read", READ_SCREENSHOT, { sends: phone });
    const { find, pressCall } = await mountPane($, { surface: "desktop" });
    await pressCall("read");
    const image = await find({ type: "Image" });

    expect(image?.props).toMatchObject({ columns: 22, rows: 20 });
  });

  test("write a folder that a call is about as it is", async ($, on) => {
    const world = createWorld(on);
    await startCall(
      $,
      world,
      "folder",
      { file_path: `${ROOT}/src/cart/`, tool: "Read" },
      { sends: succeed({}) }
    );
    const { readTexts } = await mountPane($, { surface: "desktop" });

    expect(await readTexts()).toContain("src/cart/");
  });

  test("color the edge only of a call that needs attention", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    await startCall($, world, "test", TEST, { sends: TEST_FAILED });
    const { listEdges } = await mountPane($, { surface: "desktop" });

    expect(await listEdges()).toEqual(["promptBorder", "error"]);
  });

  test("put what a call is about on a line of its own in a narrow pane", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });

    const { readTexts, resize } = await mountPane($, {
      columns: 50,
      surface: "desktop",
    });

    const readCall = async () => {
      const texts = await readTexts();

      return texts.filter((text) =>
        /^(?:Edit|total\.ts .*|\+1 −1)$/u.test(text)
      );
    };

    expect(await readCall()).toEqual(["Edit", "total.ts  src/cart/", "+1 −1"]);

    await resize({ columns: 49 });

    expect(await readCall()).toEqual(["Edit", "+1 −1", "total.ts  src/cart/"]);
  });

  test("say whose a tool is where there is room for that", async ($, on) => {
    const world = createWorld(on);
    const sends = { sends: succeed({}) };
    const search: Input = { query: "cart", tool: "mcp__github__search_issues" };
    await startCall($, world, "search", search, sends);
    const { readTexts, resize } = await mountPane($, { surface: "desktop" });

    expect(await readTexts()).toContain("search_issues");

    await resize({ columns: 49 });

    expect(await readTexts()).toContain("search_issues (github)");
  });

  test("say below a call why it failed", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "test", TEST, { sends: TEST_FAILED });
    const { readTexts } = await mountPane($, { surface: "desktop" });

    expect(await readTexts()).toContain(
      "AssertionError: expected 90, received 110"
    );
  });

  test("line up the columns of all calls in a wide pane", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    await startCall(
      $,
      world,
      "notebook",
      {
        new_source: "",
        notebook_path: `${ROOT}/plan.ipynb`,
        tool: "NotebookEdit",
      },
      { sends: TEST_FAILED }
    );
    await startCall($, world, "test", TEST, {
      runSeconds: 4,
      sends: TEST_FAILED,
    });
    await finishCalls(world);

    const { findBox, listBars, resize } = await mountPane($, {
      columns: 80,
      surface: "desktop",
    });

    expect(await findBox("Edit")).toMatchObject({ width: 12 });
    expect(await findBox("total.ts  src/cart/")).toMatchObject({
      flexGrow: 1,
      minWidth: 0,
      width: 0,
    });
    expect(await findBox("+1 −1")).toMatchObject({ minWidth: 6 });
    expect(await listBars()).toEqual([6]);

    await resize({ columns: 79 });

    expect(await findBox("Edit")).toMatchObject({ width: 12 });
    expect(await findBox("+1 −1")).toMatchObject({ minWidth: 0 });
    expect(await listBars()).toEqual([]);
  });

  test("leave no empty line between cards in VS Code, which draws only their text", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    await startCall($, world, "test", TEST, { sends: TEST_FAILED });
    const { findList } = await mountPane($, { surface: "vscode" });

    expect(await findList()).toMatchObject({ rowGap: 0 });
  });

  test("get each call as one line of text too", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    await startCall($, world, "test", TEST, { sends: TEST_FAILED });

    const labels = await Promise.all(
      (["desktop", "vscode", "mobile"] as const).map(async (surface) => {
        const { find } = await mountPane($, { surface });
        const edited = await find({ key: "call-edit" });
        const failed = await find({ key: "call-test" });

        return [edited?.props["label"], failed?.props["label"]];
      })
    );

    const lines = [
      "✓ Edit src/cart/total.ts +1 −1",
      "✗ Bash npm test exit 1 AssertionError: expected 90, received 110",
    ];

    expect(labels).toEqual([lines, lines, lines]);
  });

  test("draw what a command printed as code that fills the card, to copy it", async ($, on) => {
    const world = createWorld(on);
    const shown = "diff --git a/a.ts b/a.ts\n@@ -1 +1 @@\n-one\n+two";
    await startCall($, world, "test", TEST, { sends: TEST_FAILED });
    await startCall(
      $,
      world,
      "diff",
      { command: "git diff", tool: "Bash" },
      {
        sends: succeed({ interrupted: false, stderr: "", stdout: shown }),
      }
    );
    const { listCode, pressCall } = await mountPane($, { surface: "desktop" });
    await pressCall("test");

    expect(await listCode()).toEqual([
      { language: "bash", source: expect.stringMatching(/^npm test {50,}$/u) },
      {
        language: "log",
        source: expect.stringMatching(/received 110 {30,}$/u),
      },
    ]);

    await pressCall("diff");

    expect(await listCode()).toEqual([
      { language: "bash", source: expect.stringMatching(/^git diff +$/u) },
      { language: "diff", source: shown },
    ]);
  });

  test("lead from an expanded call to its subagent", async ($, on) => {
    const world = createWorld(on);
    world.tasks.set("a", "Fix the cart total");
    await startCall(
      $,
      world,
      "edit",
      { ...EDIT, agentId: "a" },
      { sends: EDITED }
    );

    const { pressCall, pressConversation, readConversation } = await mountPane(
      $,
      { surface: "desktop" }
    );

    await pressCall("edit");

    expect(await readConversation()).toBe("Open subagent →");

    await pressConversation();

    expect(world.viewedId).toBe("a");
  });

  test(
    "draw an edge only around an expanded row",
    { options: { layout: "rows" } },
    async ($, on) => {
      const world = createWorld(on);
      await startCall($, world, "edit", EDIT, { sends: EDITED });
      await startCall($, world, "test", TEST, { sends: TEST_FAILED });

      const { listEdges, pressCall } = await mountPane($, {
        surface: "desktop",
      });

      expect(await listEdges()).toEqual([]);

      await pressCall("test");

      expect(await listEdges()).toEqual(["error"]);
    }
  );
});
