import type { On, Settings, StateWrite, UiCopyResult } from "claude-code";
import { describe, expect, mock, test } from "claude-code/testing";
import type { Engine } from "claude-code/testing";

import { mockClaudeCode } from "./mod-testing.js";

const COMMANDS = "# Update\ngit fetch\ngit push";
const DIAGRAM = "+-------+     +-------+\n| reply | --> | block |";
const MERMAID = "flowchart LR\n  A --> B";
const COPIED = { isCopied: true } as const;

const createWorld = (
  on: On,
  {
    result = COPIED,
    settings = {},
  }: { result?: UiCopyResult; settings?: Settings } = {}
) => {
  const clock = mock.clock(on);
  const { toasts } = mockClaudeCode(on);
  const copies: string[] = [];

  on("ui.copy", (_$, { text }) => {
    copies.push(text);

    return { value: result };
  });
  on("settings.read", () => ({ value: settings }));

  return { clock, copies, toasts };
};

const listOwnDrawings = (on: On) => {
  const asked: { language: string; source: string }[] = [];

  on("ui.render", { component: "CodeBlock" }, async (_$, e, next) => {
    const { language, source } = e.props;
    asked.push({ language, source });

    return await next(e);
  });

  return asked;
};

const addDiagramMod = (on: On) => {
  on(
    "ui.render",
    { component: "CodeBlock", props: { language: "mermaid" } },
    ($, e) => $.ui.resolve(e).Text({ children: "[A] --> [B]" })
  );
};

const draw = async (
  $: Engine,
  props: { isClosed?: boolean; language: string; source: string },
  { columns = 80, requestId = "block" } = {}
) =>
  await $.ui.mount({
    requestId,
    component: "CodeBlock",
    plugin: "code-card",
    props: { isClosed: true, ...props },
    surface: "terminal",
    viewport: { columns, isFullscreen: true, rows: 40 },
  });

describe("a block", () => {
  for (const [language, source] of [
    ["ts", "const a = 1;\nconst b = 2;"],
    ["bash", "git status"],
    ["mermaid", MERMAID],
    ["", DIAGRAM],
  ] as const) {
    test(`in "${language}" is copied as it was written`, async ($, on) => {
      const { copies } = createWorld(on);
      const ui = await draw($, { language, source });

      await ui.press({ key: "copy" });

      expect(copies).toEqual([source]);
    });
  }

  test("is in the card as Claude Code draws it, with its colors", async ($, on) => {
    createWorld(on);
    const asked = listOwnDrawings(on);
    const source = "-first();\n\n+second();";
    const ui = await draw($, { language: "diff", source });

    expect(await ui.find({ key: "card" })).toBeDefined();
    expect(JSON.stringify(await ui.drawn())).toContain('"type":"engine"');
    expect(asked.at(-1)).toEqual({ source, language: "diff " });
  });

  for (const [language, drawn] of [
    ["ts", "ts "],
    ["js:app.js", "js "],
    ["ts{1,3}", "ts "],
    ["c++:main.cpp", "c++ "],
    ["", " "],
  ] as const) {
    test(`in "${language}" is drawn without the rest of its opening line`, async ($, on) => {
      createWorld(on);
      const asked = listOwnDrawings(on);
      await draw($, { language, source: "a" });

      expect(asked.at(-1)).toEqual({ language: drawn, source: "a" });
    });
  }

  for (const language of ["mermaid", "mermaid:chart", "{.ts}"]) {
    test(`in "${language}", which may have no colors, has no line with that name`, async ($, on) => {
      createWorld(on);
      const ui = await draw($, { language, source: MERMAID });
      const drawn = JSON.stringify(await ui.drawn());

      expect(await ui.find({ text: ` ${language} ` })).toBeDefined();
      expect(drawn).toContain('"type":"Code"');
      expect(drawn).not.toContain('"type":"engine"');
    });
  }

  for (const [language, source] of [
    ["ts", "a"],
    ["bash", COMMANDS],
  ] as const) {
    test(`in "${language}" has no line with that name when colors are off`, async ($, on) => {
      createWorld(on, { settings: { syntaxHighlightingDisabled: true } });
      const ui = await draw($, { language, source });
      const drawn = JSON.stringify(await ui.drawn());

      expect(drawn).toContain('"type":"Code"');
      expect(drawn).not.toContain('"type":"engine"');
    });
  }

  test("that is still open is left to Claude Code", async ($, on) => {
    createWorld(on);
    const ui = await draw($, { isClosed: false, language: "ts", source: "a" });

    expect(await ui.find({ key: "card" })).toBeUndefined();
  });

  test("that gets no card is left to Claude Code", async ($, on) => {
    createWorld(on);

    const ui = await draw(
      $,
      { language: "", source: DIAGRAM },
      { columns: 30 }
    );

    expect(await ui.find({ key: "copy" })).toBeUndefined();
    expect(await ui.find({ key: "card" })).toBeUndefined();
  });

  test("that another mod draws is left to that mod", async ($, on) => {
    createWorld(on);
    addDiagramMod(on);
    const ui = await draw($, { language: "mermaid", source: MERMAID });

    expect(await ui.find({ text: "[A] --> [B]" })).toBeDefined();
    expect(await ui.find({ key: "card" })).toBeUndefined();
  });

  test("that no other mod draws gets a card, also beside such a mod", async ($, on) => {
    const { copies } = createWorld(on);
    addDiagramMod(on);
    const ui = await draw($, { language: "ts", source: "a" });

    await ui.press({ key: "copy" });

    expect(copies).toEqual(["a"]);
  });
});

test(
  "with the mod's setting off, every block is left to Claude Code",
  { options: { enabled: false } },
  async ($, on) => {
    createWorld(on);
    const ui = await draw($, { language: "bash", source: COMMANDS });

    expect(await ui.find({ key: "copy" })).toBeUndefined();
    expect(await ui.find({ key: "card" })).toBeUndefined();
  }
);

describe("a block with several commands", () => {
  test("has a button for each command, and one for all", async ($, on) => {
    const { copies } = createWorld(on);
    const ui = await draw($, { language: "bash", source: COMMANDS });

    await ui.press({ key: "copy-1" });
    await ui.press({ key: "copy-2" });
    await ui.press({ key: "copy" });

    expect(copies).toEqual(["git fetch", "git push", COMMANDS]);
  });

  test("has each command as Claude Code draws it", async ($, on) => {
    createWorld(on);
    const asked = listOwnDrawings(on);
    const ui = await draw($, { language: "bash", source: COMMANDS });
    const drawn = JSON.stringify(await ui.drawn());

    expect(drawn.match(/"type":"engine"/gu)).toHaveLength(2);
    expect(asked.slice(1)).toEqual([
      { language: "bash ", source: "git fetch" },
      { language: "bash ", source: "git push" },
    ]);
  });
});

describe("the buttons", () => {
  test("show only an icon", async ($, on) => {
    createWorld(on);
    const ui = await draw($, { language: "bash", source: COMMANDS });
    const button = await ui.find({ key: "copy-1" });

    expect(button?.text).toBe(" ⧉ ");
    expect(await ui.find({ text: /cop(?:y|ied)/u })).toBeUndefined();

    await ui.press({ key: "copy" });

    expect(await ui.find({ text: /✓/u })).toBeDefined();
    expect(await ui.find({ text: /cop(?:y|ied)/u })).toBeUndefined();
  });

  test(
    "show the icon of a Nerd Font when the setting is on",
    { options: { useNerdFont: true } },
    async ($, on) => {
      createWorld(on);
      const ui = await draw($, { language: "bash", source: COMMANDS });
      const button = await ui.find({ key: "copy-1" });

      expect(button?.text).toBe(" \u{F0C5} ");
      expect(await ui.find({ text: /⧉/u })).toBeUndefined();
    }
  );

  test(
    "show the icon of a Nerd Font beside a label",
    { options: { showLabels: true, useNerdFont: true } },
    async ($, on) => {
      createWorld(on);
      const ui = await draw($, { language: "bash", source: COMMANDS });
      const button = await ui.find({ key: "copy-1" });

      expect(button?.text).toBe(" \u{F0C5} copy ");
    }
  );

  test(
    "also have a label when the setting is on",
    { options: { showLabels: true } },
    async ($, on) => {
      createWorld(on);
      const ui = await draw($, { language: "bash", source: COMMANDS });

      expect(await ui.find({ text: /⧉ copy all/u })).toBeDefined();
      expect(await ui.find({ text: /⧉ copy $/u })).toBeDefined();

      await ui.press({ key: "copy" });

      expect(await ui.find({ text: /✓ copied/u })).toBeDefined();
    }
  );
});

describe("after a press", () => {
  test("only that button says so, for a moment", async ($, on) => {
    const { clock } = createWorld(on);
    const ui = await draw($, { language: "bash", source: COMMANDS });

    await ui.press({ key: "copy-1" });

    expect(await ui.find({ text: /✓/u })).toBeDefined();
    expect(await ui.find({ key: "copy-1" })).toBeUndefined();
    expect(await ui.find({ key: "copy-2" })).toBeDefined();

    await clock.advance(1500);

    expect(await ui.find({ key: "copy-1" })).toBeDefined();
  });

  test("a second press on it counts from the start", async ($, on) => {
    const { clock } = createWorld(on);
    const ui = await draw($, { language: "bash", source: COMMANDS });

    await ui.press({ key: "copy-1" });
    await clock.advance(500);
    await ui.press({ key: "copy-2" });
    await clock.advance(500);
    await ui.press({ key: "copy-1" });
    await clock.advance(1400);

    expect(await ui.find({ key: "copy-1" })).toBeUndefined();

    await clock.advance(100);

    expect(await ui.find({ key: "copy-1" })).toBeDefined();
  });

  test("each block says so for itself", async ($, on) => {
    const { clock } = createWorld(on);
    const first = await draw($, { language: "ts", source: "a" });

    const second = await draw(
      $,
      { language: "ts", source: "b" },
      { requestId: "other" }
    );

    await first.press({ key: "copy" });
    await clock.advance(500);
    await second.press({ key: "copy" });
    await clock.advance(1000);

    expect(await first.find({ key: "copy" })).toBeDefined();
    expect(await second.find({ key: "copy" })).toBeUndefined();

    await clock.advance(500);

    expect(await second.find({ key: "copy" })).toBeDefined();
  });

  test("no other block is drawn again", async ($, on) => {
    const { clock } = createWorld(on);
    const asked = listOwnDrawings(on);
    const ui = await draw($, { language: "ts", source: "a" });
    await draw($, { language: "ts", source: "b" }, { requestId: "other" });
    asked.length = 0;

    await ui.press({ key: "copy" });
    await clock.advance(1500);

    expect(new Set(asked.map(({ source }) => source))).toEqual(new Set(["a"]));
  });

  test("says why when nothing was copied", async ($, on) => {
    const { toasts } = createWorld(on, {
      result: { isCopied: false, reason: "no-clipboard" },
    });

    const ui = await draw($, { language: "ts", source: "a" });

    await ui.press({ key: "copy" });

    expect(toasts).toEqual(["Couldn't copy: no-clipboard"]);
    expect(await ui.find({ key: "copy" })).toBeDefined();
  });
});

describe("when the mod is loaded again, which each test does", () => {
  const COPIED_STATE = { key: "copied", plugin: "code-card" } as const;
  const writes: StateWrite[] = [];

  test("a button that says so leaves that behind", async ($, on) => {
    createWorld(on);
    on("state.set", COPIED_STATE, async (_$, e, next) => {
      writes.push(e);

      return await next(e);
    });
    const ui = await draw($, { language: "ts", source: "a" });

    await ui.press({ key: "copy" });

    expect(await ui.find({ key: "copy" })).toBeUndefined();
    expect(writes).toHaveLength(1);
  });

  test("the button is back", async ($, on) => {
    createWorld(on);
    on("state.get", COPIED_STATE, () => ({
      value: { value: writes[0]?.value, version: 1 },
    }));
    const ui = await draw($, { language: "ts", source: "a" });

    expect(writes).toHaveLength(1);
    expect(await ui.find({ key: "copy" })).toBeDefined();
  });
});
