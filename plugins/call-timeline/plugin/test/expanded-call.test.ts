import type { SessionMessage } from "claude-code";
import { describe, expect, test } from "claude-code/testing";
import type { Engine } from "claude-code/testing";

import { PICTURE, PIXEL } from "./pictures.ts";
import {
  EDIT,
  EDITED,
  EXPLAINED_LATER,
  LONG_RUN,
  OUTPUTS,
  READ_SCREENSHOT,
  ROOT,
  SAVED,
  SCREENSHOT,
  SECOND,
  TEST,
  TESTED,
  TOTAL,
  createWorld,
  finishCalls,
  mountPane,
  startCall,
  succeed,
} from "./world.ts";
import type { Input, World } from "./world.ts";

const AS_PNG = succeed({
  file: {
    base64: PIXEL,
    dimensions: { originalHeight: 720, originalWidth: 1280 },
    originalSize: 86_016,
    type: "image/png",
  },
  type: "image",
});

const AS_JPEG = succeed({
  file: {
    base64: "/9j/",
    dimensions: { originalHeight: 1308, originalWidth: 2736 },
    originalSize: atob(PIXEL).length,
    type: "image/jpeg",
  },
  type: "image",
});

const PRINTED_TOO_MUCH =
  "<persisted-output>\nOutput too large (39.1KB). Full output saved to: /results/b1.txt\n\nPreview (first 2KB):\nearlier\n...\n</persisted-output>";

describe("an expanded call", () => {
  test("shows what an edit changed, until it is pressed again", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    const { find, pressCall } = await mountPane($);
    await pressCall("edit");
    const diff = await find({ type: "Code" });

    expect(diff?.props).toMatchObject({
      format: "diff",
      path: TOTAL,
      source:
        "@@ -4,2 +4,2 @@\n const sum = 1;\n-return sum + off;\n+return sum - off;",
    });

    await pressCall("edit");

    expect(await find({ type: "Code" })).toBeUndefined();
  });

  test("shows the whole path of a file in a package of pnpm", async ($, on) => {
    const world = createWorld(on);
    const path = `node_modules/.pnpm/${"vite@8.1.0_".repeat(20)}/total.ts`;
    const input = { ...EDIT, file_path: `${ROOT}/${path}` };
    await startCall($, world, "edit", input, { sends: EDITED });
    const { findPath, pressCall } = await mountPane($, { surface: "desktop" });
    await pressCall("edit");

    expect(await findPath(path)).toMatchObject({ wrap: "wrap" });
  });

  test("gives the whole name of a tool that its line doesn't have", async ($, on) => {
    const world = createWorld(on);
    const sends = { sends: { result: "", text: "" } };
    const teams = "mcp__github__list_teams";
    const resource = "ReadMcpResourceTool";
    await startCall($, world, "teams", { tool: teams }, sends);
    await startCall(
      $,
      world,
      "resource",
      { server: "github", tool: resource, uri: "repo://shop" },
      sends
    );
    await startCall($, world, "edit", EDIT, { sends: EDITED });
    const { pressCall, readTexts } = await mountPane($);

    const countNames = async (name: string) => {
      const texts = await readTexts();

      return texts.filter((text) => text === name).length;
    };

    expect(await countNames(teams)).toBe(0);
    expect(await countNames(resource)).toBe(1);

    await pressCall("teams");

    expect(await countNames(teams)).toBe(1);

    await pressCall("resource");

    expect(await countNames(resource)).toBe(2);
  });

  test("shows a picture, with its facts in words", async ($, on) => {
    const world = createWorld(on);

    const input: Input = {
      file_path: `${ROOT}/checkout.png`,
      tool: "Read",
    };

    await startCall($, world, "read", input, { sends: AS_PNG });
    const { find, pressCall, readTexts } = await mountPane($);
    await pressCall("read");
    const image = await find({ type: "Image" });

    expect(image?.props["alt"]).toBe("checkout.png");
    expect(await readTexts()).toContain("1280×720 · 84 KB");
  });

  test("links to a picture, drawn or not", async ($, on) => {
    const world = createWorld(on);
    const path = `${ROOT}/Screenshot at 4.22\u202FPM.png`;
    const input: Input = { file_path: path, tool: "Read" };
    await startCall($, world, "drawn", input, { sends: AS_PNG });
    await startCall($, world, "described", input, { sends: AS_JPEG });
    const { find, pressCall } = await mountPane($);
    const href = "file:///shop/Screenshot%20at%204.22%E2%80%AFPM.png";
    await pressCall("drawn");
    const belowDrawn = await find({ type: "Link" });

    expect(await find({ type: "Image" })).toBeDefined();
    expect(belowDrawn?.props["href"]).toBe(href);

    await pressCall("described");
    const belowDescribed = await find({ type: "Link" });

    expect(await find({ type: "Image" })).toBeUndefined();
    expect(belowDescribed?.props["href"]).toBe(href);
  });

  test("draws a picture that a command printed", async ($, on) => {
    const world = createWorld(on);

    await startCall($, world, "chart", TEST, {
      sends: succeed({
        interrupted: false,
        isImage: true,
        stderr: "",
        stdout: `data:image/png;base64,${PICTURE}`,
      }),
    });

    const { find, pressCall, readRow, readTexts } = await mountPane($);

    expect(await readRow("chart")).toContain("image");

    await pressCall("chart");
    const image = await find({ type: "Image" });

    expect(image?.props["source"]).toEqual({ png: PICTURE });
    expect(await readTexts()).toContain("160×90 · 1 KB");
    expect(JSON.stringify(await readTexts())).not.toContain("base64");
  });

  test("draws the PNG file when Claude got it as a JPEG", async ($, on) => {
    const world = createWorld(on);
    world.files.set(SCREENSHOT, atob(PIXEL));
    await startCall($, world, "read", READ_SCREENSHOT, { sends: AS_JPEG });
    const { find, pressCall, readTexts, resize } = await mountPane($);
    await pressCall("read");
    const image = await find({ type: "Image" });

    expect(image?.props["source"]).toEqual({ png: PIXEL });
    expect(await readTexts()).toContain("2736×1308 · 1 KB");

    world.files.delete(SCREENSHOT);
    await resize({ columns: 60 });

    expect(await find({ type: "Image" })).toBeDefined();
  });

  test("draws no PNG file that has changed since", async ($, on) => {
    const world = createWorld(on);
    world.files.set(SCREENSHOT, `${atob(PIXEL)}, another one`);
    await startCall($, world, "read", READ_SCREENSHOT, { sends: AS_JPEG });
    const { find, pressCall, readTexts } = await mountPane($);
    await pressCall("read");

    expect(await find({ type: "Image" })).toBeUndefined();
    expect(await readTexts()).toContain("wide.png · 2736×1308 · 1 KB");
  });

  test("describes a PNG file that is gone", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "read", READ_SCREENSHOT, { sends: AS_JPEG });
    const { pressCall, readTexts } = await mountPane($);
    await pressCall("read");

    expect(await readTexts()).toContain("wide.png · 2736×1308 · 1 KB");
  });

  test("shows what a command has printed so far", async ($, on) => {
    const world = createWorld(on);
    world.files.set(`${OUTPUTS}/earlier.output`, "from another command");
    await startCall($, world, "test", TEST, {
      runSeconds: LONG_RUN,
      sends: TESTED,
    });
    const { pressCall, readTexts } = await mountPane($);
    await pressCall("test");

    expect(await readTexts()).toContain(EXPLAINED_LATER);

    world.files.set(`${OUTPUTS}/now.output`, "");
    await world.clock.advance(SECOND);

    expect(await readTexts()).toContain("No output yet");

    world.files.set(`${OUTPUTS}/now.output`, "1 passed so far");
    await world.clock.advance(SECOND);

    expect(await readTexts()).toContain("1 passed so far");

    await finishCalls(world);
  });

  test("shows the end of what a command has printed so far", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "test", TEST, {
      runSeconds: LONG_RUN,
      sends: TESTED,
    });
    const printed = `${"earlier\n".repeat(5000)}newest`;
    world.files.set(`${OUTPUTS}/now.output`, printed);
    const { pressCall, readTexts } = await mountPane($);
    await pressCall("test");
    const texts = await readTexts();

    expect(texts.some((text) => text.endsWith("newest"))).toBe(true);

    await finishCalls(world);
  });

  test("shows what the next command prints once one is over", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "one", TEST, { sends: TESTED });
    await startCall($, world, "two", TEST, {
      runSeconds: LONG_RUN,
      sends: TESTED,
    });
    world.files.set(`${OUTPUTS}/now.output`, "from two");
    const { pressCall, readTexts } = await mountPane($);
    await pressCall("two");

    expect(await readTexts()).toContain("from two");

    await finishCalls(world);
  });

  test("shows no output when two files could have it", async ($, on) => {
    const world = createWorld(on);
    await startCall($, world, "test", TEST, {
      runSeconds: LONG_RUN,
      sends: TESTED,
    });
    world.files.set(`${OUTPUTS}/one.output`, "whose is this?");
    world.files.set(`${OUTPUTS}/two.output`, "and this?");
    const { pressCall, readTexts } = await mountPane($);
    await pressCall("test");

    expect(await readTexts()).toContain(EXPLAINED_LATER);

    await finishCalls(world);
  });

  test("shows the end of a large output, which its result doesn't have", async ($, on) => {
    const world = createWorld(on);
    world.files.set("/results/b1.txt", `${"earlier\n".repeat(5000)}newest`);
    await startCall($, world, "test", TEST, {
      sends: {
        result: {
          persistedOutputPath: "/results/b1.txt",
          persistedOutputSize: 40_006,
          stderr: "",
          stdout: "earlier\n".repeat(3000),
        },
        text: PRINTED_TOO_MUCH,
      },
    });
    const { pressCall, readTexts, resize } = await mountPane($);
    await pressCall("test");
    const texts = await readTexts();

    expect(texts).toContain("… earlier output");
    expect(texts.some((text) => text.endsWith("earlier\nnewest"))).toBe(true);

    world.files.delete("/results/b1.txt");
    await resize({ columns: 60 });

    expect(await readTexts()).toContain(texts.at(-1));
  });

  test("is drawn with a control character in its input", async ($, on) => {
    const world = createWorld(on);
    const [query, path] = ["a\u0007b", `${ROOT}/a\u0007b.png`];
    const image = { file: { base64: "", originalSize: 0 }, type: "image" };
    const search = { query, mode: "standard", tool: "WebSearch" } as const;
    const picture: Input = { file_path: path, tool: "Read" };

    const edit: Input = {
      file_path: path,
      new_string: "",
      old_string: "",
      tool: "Edit",
    };

    await startCall($, world, "search", search, {
      sends: succeed({ results: [] }),
    });
    await startCall($, world, "picture", picture, { sends: succeed(image) });
    await startCall($, world, "edit", edit, { sends: EDITED });
    const { pressCall, readRow } = await mountPane($);

    await pressCall("search");

    expect(await readRow("search")).toContain("ab");

    await pressCall("picture");

    expect(await readRow("picture")).toContain("ab.png");

    await pressCall("edit");

    expect(await readRow("edit")).toContain("ab.png");
  });

  test("leaves room for the calls below it", async ($, on) => {
    const world = createWorld(on);
    const line = "word ".repeat(30_000);
    const stdout = `${line}\n`.repeat(250);

    const page: Input = {
      prompt: "Sum it up.",
      tool: "WebFetch",
      url: "https://a.b",
    };

    await startCall($, world, "output", TEST, {
      sends: succeed({ stdout, stderr: "" }),
    });
    await startCall($, world, "page", page, {
      sends: succeed({ code: 200, result: line }),
    });
    await startCall($, world, "next", EDIT, { sends: EDITED });
    const { pressCall, readRow } = await mountPane($);

    await pressCall("output");

    expect(await readRow("next")).toBe("✓ Edit src/cart/total.ts +1 −1");

    await pressCall("page");

    expect(await readRow("next")).toBe("✓ Edit src/cart/total.ts +1 −1");
  });
});

describe("a call that this session can't look up", () => {
  test("says that a compaction may have taken it", async ($, on) => {
    const world = createWorld(on);
    world.saved = [SAVED];
    const terminal = await mountPane($);
    await terminal.pressCall("saved");

    expect(await terminal.readTexts()).toContain(
      "What this call did can't be read anymore. Most likely, Claude Code has compacted the conversation since."
    );
  });

  test("says that a subagent of another session made it", async ($, on) => {
    const world = createWorld(on);
    world.saved = [{ ...SAVED, agent: { id: "a", task: "Fix the total" } }];
    const { pressCall, readTexts } = await mountPane($);
    await pressCall("saved");

    expect(await readTexts()).toContain(
      "This session can't read what this subagent did. A forked session has only the list."
    );
  });
});

type Emptied = {
  readonly input: Input;
  readonly result: SessionMessage["toolUses"][number]["result"];
  readonly text: string;
};

const expandEmptied = async (
  $: Engine,
  world: World,
  { input, result, text }: Emptied
) => {
  const { tool, ...rest } = input;
  world.saved = [{ ...SAVED, tool }];
  world.conversation = [
    { result, text, tool, input: rest, tool_use_id: "saved" },
  ];
  const pane = await mountPane($);
  await pane.pressCall("saved");

  return pane;
};

describe("an older call behind an app, where its result is saved without the text", () => {
  const LARGE = {
    input: TEST,
    result: {
      persistedOutputPath: "/results/b1.txt",
      persistedOutputSize: 40_006,
      stderr: "",
      stdout: "",
    },
    text: PRINTED_TOO_MUCH,
  };

  test("shows what a command printed", async ($, on) => {
    const { readTexts } = await expandEmptied($, createWorld(on), {
      input: TEST,
      result: { stderr: "", stdout: "" },
      text: "2 passed",
    });

    expect(await readTexts()).toContain("2 passed");
    expect(await readTexts()).not.toContain("No output");
  });

  test("shows the end of a large output", async ($, on) => {
    const world = createWorld(on);
    world.files.set("/results/b1.txt", `${"earlier\n".repeat(5000)}newest`);
    const { readTexts } = await expandEmptied($, world, LARGE);
    const texts = await readTexts();

    expect(texts.some((text) => text.endsWith("earlier\nnewest"))).toBe(true);
    expect(texts).toContain("… earlier output");
  });

  test("shows the start of a large output whose file is gone", async ($, on) => {
    const { readTexts } = await expandEmptied($, createWorld(on), LARGE);

    expect(await readTexts()).toContain("earlier\n… The rest can't be read.");
  });

  test("shows the lines of a file", async ($, on) => {
    const { find } = await expandEmptied($, createWorld(on), {
      input: { file_path: TOTAL, tool: "Read" },
      result: { file: { content: "", startLine: 7 }, type: "text" },
      text: "7\tconst sum = 1;\n8\treturn sum;",
    });

    const code = await find({ type: "Code" });

    expect(code?.props["source"]).toBe("const sum = 1;\nreturn sum;");
    expect(code?.props["startLine"]).toBe(7);
  });

  test("draws a PNG file", async ($, on) => {
    const world = createWorld(on);
    world.files.set(SCREENSHOT, atob(PIXEL));

    const { find } = await expandEmptied($, world, {
      input: READ_SCREENSHOT,
      result: {
        file: {
          base64: "",
          dimensions: { originalHeight: 720, originalWidth: 1280 },
          originalSize: atob(PIXEL).length,
          type: "image/png",
        },
        type: "image",
      },
      text: "",
    });

    const image = await find({ type: "Image" });

    expect(image?.props["source"]).toEqual({ png: PIXEL });
  });

  const PRINTED_PICTURE = {
    input: TEST,
    result: {
      isImage: true,
      persistedOutputPath: "/results/b2.txt",
      stderr: "",
      stdout: "",
    },
    text: "",
  };

  test("draws a large picture that a command printed", async ($, on) => {
    const world = createWorld(on);
    world.files.set("/results/b2.txt", `data:image/png;base64,${PICTURE}\n`);
    const { find } = await expandEmptied($, world, PRINTED_PICTURE);
    const image = await find({ type: "Image" });

    expect(image?.props["source"]).toEqual({ png: PICTURE });
  });

  test("says that a printed picture is gone, or too large to read", async ($, on) => {
    const world = createWorld(on);

    const missing = "The command printed a picture, which can't be shown now.";

    const { pressCall, readTexts, unmount } = await expandEmptied(
      $,
      world,
      PRINTED_PICTURE
    );

    expect(await readTexts()).toContain(missing);

    await pressCall("saved");
    await unmount();
    world.files.set(
      "/results/b2.txt",
      `data:image/png;base64,${"A".repeat(2_800_000)}`
    );
    const later = await expandEmptied($, world, PRINTED_PICTURE);

    expect(await later.readTexts()).toContain(missing);
  });
});
