import { describe, expect, test } from "claude-code/testing";

import {
  createWorld,
  drawBlock,
  finishPictures,
  FLOWCHART,
  listPictures,
  SLOW,
} from "./world.ts";

describe("a block stays as it is", () => {
  for (const [reason, source, isClosed] of [
    ["while Claude writes it", FLOWCHART, false],
    ["when it has a mistake", "flowchart LR\n  A[Start --> B", true],
    ["when it is empty", "", true],
    ["when it has only its type", "flowchart TD", true],
    ["when it is of no type that Mermaid has", "drawing\n  a --> b", true],
  ] as const) {
    test(reason, SLOW, async ($, on) => {
      const { clock } = createWorld(on);
      const ui = await drawBlock($, source, { isClosed });

      expect(await ui.drawn()).toMatchObject({ type: "engine" });

      await finishPictures($, clock);

      expect(await ui.drawn()).toMatchObject({ type: "engine" });
    });
  }
});

describe("a diagram stays text when the font lacks its letters", () => {
  for (const [name, letters] of [
    ["Chinese", "完成"],
    ["an emoji", "Done 🎉"],
    ["a check mark", "✓ Done"],
  ] as const) {
    test(name, SLOW, async ($, on) => {
      const { clock } = createWorld(on);
      const source = `flowchart LR\n  A[${letters}] --> B[Next]`;
      const ui = await drawBlock($, source);
      await finishPictures($, clock);

      const text = await ui.find({
        text: new RegExp(letters, "u"),
        type: "Text",
      });

      expect(await listPictures(ui)).toEqual([]);
      expect(text).toBeDefined();
    });
  }
});
