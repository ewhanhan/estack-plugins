import type { On, RenderNode } from "claude-code";
import { describe, expect, test } from "claude-code/testing";

import {
  countBytes,
  createChain,
  createWorld,
  drawMessage,
  finishPictures,
  listPictures,
  pressCopy,
  waitForPictures,
  SLOW,
} from "./world.ts";

const SEQUENCE = [
  "  sequenceDiagram",
  "    Alice->>Bob: Send an order",
  "    Bob->>Carol: Pack it",
  "    Carol-->>Alice: It is on its way",
];

const CYNEFIN = [
  "  cynefin",
  "    title Where a problem belongs",
  "    complex",
  "    complicated",
  "    clear",
  "    chaotic",
];

const listAskedParts = (on: On) => {
  const asked: { isFirstOfReply: boolean; text: string }[] = [];

  on("ui.render", { component: "AssistantMessage" }, async (_$, e, next) => {
    const { isFirstOfReply, text } = e.props;
    asked.push({ isFirstOfReply, text });

    return await next(e);
  });

  return asked;
};

type Part = { readonly column: number; readonly linesAbove: number };

const listParts = (node: RenderNode, left = 0, above = 0): Part[] => {
  // oxlint-disable-next-line anti-slop/no-runtime-typeof -- A node is an element or its text.
  if (typeof node === "string") {
    return [];
  }

  if (node.type === "engine") {
    return [{ column: left, linesAbove: above }];
  }

  if (node.type !== "Box") {
    return [];
  }

  const { borderStyle, marginTop = 0, paddingLeft = 0 } = node.props ?? {};
  const column = left + Number(paddingLeft);
  const linesAbove = above + Number(marginTop);

  return borderStyle === undefined
    ? (node.children ?? []).flatMap((child) =>
        listParts(child, column, linesAbove)
      )
    : [{ column, linesAbove }];
};

describe("a diagram in a list", () => {
  const LIST = [
    "Two steps:",
    "",
    "1. First the chart:",
    "",
    "   ```mermaid",
    "   flowchart LR",
    "     A[Start] --> B{Ready?}",
    "   ```",
    "",
    "   And some code:",
    "",
    "   ```ts",
    "   const a = 1;",
    "   ```",
    "",
    "2. Then a second one:",
    "",
    "   ```mermaid",
    "   pie",
    '     "Dogs" : 3',
    "   ```",
    "",
    "Done.",
  ].join("\n");

  const WIDE = [
    "- Too wide as text:",
    "",
    "  ```mermaid",
    ...createChain("LR", 12)
      .split("\n")
      .map((line) => `  ${line}`),
    "  ```",
  ].join("\n");

  for (const [name, text] of [
    ["with another one", LIST],
    ["after one that is too wide as text", `${WIDE}\n\n${LIST}`],
    ["that is too wide as text", WIDE],
  ] as const) {
    test(`tests once for pictures, ${name}`, SLOW, async ($, on) => {
      createWorld(on, { hasPictures: () => false });
      const ui = await drawMessage($, text);

      expect(await ui.findAll({ type: "Image" })).toHaveLength(1);
    });
  }

  test(
    "becomes a picture, and the rest goes to Claude Code",
    SLOW,
    async ($, on) => {
      const { clock } = createWorld(on);
      const asked = listAskedParts(on);
      const ui = await drawMessage($, LIST);

      expect(asked).toEqual([
        { isFirstOfReply: true, text: "Two steps:\n\n1. First the chart:" },
        {
          isFirstOfReply: false,
          text: "And some code:\n\n```ts\nconst a = 1;\n```",
        },
        { isFirstOfReply: false, text: "2. Then a second one:" },
        { isFirstOfReply: false, text: "Done." },
      ]);
      expect(await waitForPictures(clock, ui, { count: 2 })).toMatchObject([
        { alt: expect.stringContaining("Ready?") },
        { alt: expect.stringContaining("Dogs") },
      ]);
    }
  );

  test(
    "stays under the text of its item, as do the lines after it",
    SLOW,
    async ($, on) => {
      createWorld(on, { hasPictures: () => false });
      const ui = await drawMessage($, LIST);

      const parts = listParts(await ui.drawn());

      expect(parts.map(({ column }) => column)).toEqual([0, 5, 5, 2, 5, 2]);
    }
  );

  test(
    "has one free line above it, which Claude Code adds to its own parts",
    SLOW,
    async ($, on) => {
      createWorld(on, { hasPictures: () => false });
      const ui = await drawMessage($, LIST);
      const parts = listParts(await ui.drawn());

      expect(parts.map(({ linesAbove }) => linesAbove)).toEqual([
        0, 1, 0, 0, 1, 0,
      ]);
    }
  );

  test("leaves one with nothing in it as it is", SLOW, async ($, on) => {
    const { clock } = createWorld(on);
    const asked = listAskedParts(on);
    const empty = "3. ```mermaid\n   flowchart TD\n   ```";
    const ui = await drawMessage($, LIST.replace("Done.", empty));
    await finishPictures($, clock);

    expect(await listPictures(ui)).toHaveLength(2);
    expect(asked.at(-1)?.text).toBe(empty);
  });

  test("shares the limit for pictures with the others", SLOW, async ($, on) => {
    const { clock } = createWorld(on);
    const item = ["- One:", "", "  ```mermaid", ...SEQUENCE, "  ```", ""];
    const ui = await drawMessage($, [...item, ...item].join("\n"));
    const pictures = await waitForPictures(clock, ui, { count: 2 });
    const bytes = pictures.map(countBytes);

    expect(bytes).toHaveLength(2);
    expect((bytes[0] ?? 0) + (bytes[1] ?? 0)).toBeLessThanOrEqual(
      2 * 1024 * 1024
    );
  });

  test(
    "stays within the limit for pictures with many others",
    SLOW,
    async ($, on) => {
      const { clock } = createWorld(on);
      const item = ["- One:", "", "  ```mermaid", ...CYNEFIN, "  ```", ""];
      const text = Array.from({ length: 60 }, () => item.join("\n")).join("\n");
      const ui = await drawMessage($, text, { columns: 200, rows: 70 });
      await finishPictures($, clock);
      const pictures = await listPictures(ui);
      const bytes = pictures.map(countBytes);

      expect(bytes.reduce((sum, size) => sum + size, 0)).toBeLessThanOrEqual(
        2 * 1024 * 1024
      );
    }
  );

  test("has a button of its own", SLOW, async ($, on) => {
    const { copies } = createWorld(on);
    const ui = await drawMessage($, LIST);
    await pressCopy(ui, 1);

    expect(copies).toEqual(['pie\n  "Dogs" : 3']);
    expect(await ui.findAll({ text: " ✓ ", type: "Text" })).toHaveLength(1);
    expect(await ui.findAll({ type: "Button" })).toHaveLength(1);
  });

  for (const [reason, text] of [
    ["has none", "1. Some `mermaid` words\n\n2. And more"],
    [
      "has one that isn't closed",
      "- Look:\n\n  ```mermaid\n  flowchart LR\n  A --> B",
    ],
    [
      "has one with a mistake",
      "- Look:\n\n  ```mermaid\n  flowchart LR\n  A[ --> B\n  ```",
    ],
  ] as const) {
    test(
      `isn't looked for in a message that ${reason}`,
      SLOW,
      async ($, on) => {
        const { clock } = createWorld(on);
        const ui = await drawMessage($, text);
        await finishPictures($, clock);

        expect(await ui.drawn()).toMatchObject({ type: "engine" });
      }
    );
  }

  for (const surface of ["desktop", "vscode", "mobile"] as const) {
    test(`is left to the app on ${surface}`, SLOW, async ($, on) => {
      const { clock } = createWorld(on);
      const ui = await drawMessage($, LIST, { surface });
      await finishPictures($, clock);

      expect(await ui.drawn()).toMatchObject({ type: "engine" });
    });
  }
});
