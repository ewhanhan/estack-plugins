import { describe, expect, test } from "claude-code/testing";

import { createWorld, drawBlock, FLOWCHART, pressCopy, SLOW } from "./world.ts";

describe("the copy button", () => {
  test("copies the source, and says so for a moment", SLOW, async ($, on) => {
    const { clock, copies } = createWorld(on);
    const ui = await drawBlock($, FLOWCHART);
    await pressCopy(ui);

    expect(copies).toEqual([FLOWCHART]);
    expect(await ui.find({ text: " ✓ ", type: "Text" })).toBeDefined();
    expect(await ui.find({ type: "Button" })).toBeUndefined();

    await clock.advance(1500);

    expect(await ui.find({ text: " ✓ ", type: "Text" })).toBeUndefined();
    expect(await ui.find({ type: "Button" })).toBeDefined();
  });

  test("says why it couldn't copy", SLOW, async ($, on) => {
    const { toasts } = createWorld(on, {
      copyResult: { isCopied: false, reason: "no-clipboard" },
    });

    const ui = await drawBlock($, FLOWCHART);
    await pressCopy(ui);

    expect(toasts).toEqual([expect.stringContaining("no-clipboard")]);
    expect(await ui.find({ text: " ✓ ", type: "Text" })).toBeUndefined();
  });

  test(
    "isn't there outside fullscreen, where nobody can click",
    SLOW,
    async ($, on) => {
      createWorld(on);
      const ui = await drawBlock($, FLOWCHART, { isFullscreen: false });

      expect(await ui.find({ type: "Button" })).toBeUndefined();
      expect(await ui.find({ text: /Ready\?/u, type: "Text" })).toBeDefined();
    }
  );
});
