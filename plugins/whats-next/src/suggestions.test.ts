import { describe, expect, it } from "vite-plus/test";

import manifest from "../plugin/.claude-plugin/plugin.json" with { type: "json" };
import {
  countSchema,
  parseSuggestions,
  requestSuggestions,
} from "./suggestions.ts";

const RUN = { name: "Run the tests", prompt: "Run the tests in add.test.js." };
const COMMIT = { name: "Commit this", prompt: "Commit this as a fix." };
const PUSH = { name: "Push it", prompt: "Push the branch." };
const REVERT = { name: "Undo it", prompt: "Undo the last change." };

const replyWith = (...suggestions: readonly unknown[]) =>
  JSON.stringify({ suggestions });

describe("the setting", () => {
  it("accepts exactly the choices that /config offers", () => {
    const { options } = manifest.userConfig.suggestions;

    expect(countSchema.options).toStrictEqual(options);
  });
});

describe(parseSuggestions, () => {
  it("reads the suggestions in the order they were made", () => {
    const reply =
      '{"suggestions":[{"name":"Run the tests","prompt":"Run the tests in add.test.js."},{"name":"Commit this","prompt":"Commit this as a fix."}]}';

    expect(parseSuggestions(reply, "3")).toStrictEqual([RUN, COMMIT]);
  });

  it("reads JSON that the model wrapped in other text", () => {
    const rename = { name: "Rename it", prompt: "Rename {id} to {slug}." };

    const reply = `Here you go:
\`\`\`json
${replyWith(rename, COMMIT)}
\`\`\`
Anything else?`;

    expect(parseSuggestions(reply, "3")).toStrictEqual([rename, COMMIT]);
  });

  it.each([
    { count: "1", kept: [RUN] },
    { count: "2", kept: [RUN, COMMIT] },
    { count: "3", kept: [RUN, COMMIT, PUSH] },
  ] as const)("keeps the first $count", ({ count, kept }) => {
    const reply = replyWith(RUN, COMMIT, PUSH, REVERT);

    expect(parseSuggestions(reply, count)).toStrictEqual(kept);
  });

  it("puts a name on one line, and keeps the line breaks of a prompt", () => {
    const reply = replyWith({
      name: "  Test the\n\tparser ",
      prompt: "\nTest these:\r\n- leap days\r\n\r\n\t- bad months\n ",
    });

    expect(parseSuggestions(reply, "3")).toStrictEqual([
      {
        name: "Test the parser",
        prompt: "Test these:\n- leap days\n\n\t- bad months",
      },
    ]);
  });

  it("drops control characters, which can't be drawn", () => {
    const reply = replyWith({
      name: "Run \u001B[31mtests\u0007",
      prompt: "Run\u0000 the\u009B tests 👩‍💻",
    });

    expect(parseSuggestions(reply, "3")).toStrictEqual([
      { name: "Run [31mtests", prompt: "Run the tests 👩‍💻" },
    ]);
  });

  it("skips one without a name or a prompt, and a second with the same name", () => {
    const reply = replyWith(
      { name: " \n ", prompt: "Explain the parser." },
      { name: "Commit this", prompt: " " },
      COMMIT,
      { name: " Commit  this", prompt: "Commit this as a feature." },
      RUN,
      PUSH
    );

    expect(parseSuggestions(reply, "3")).toStrictEqual([COMMIT, RUN, PUSH]);
  });

  it("keeps the good ones when others are malformed", () => {
    const reply = replyWith(RUN, { name: "Commit this" }, 7, null, PUSH);

    expect(parseSuggestions(reply, "3")).toStrictEqual([RUN, PUSH]);
  });

  it("is empty when the model has nothing to suggest", () => {
    expect(parseSuggestions(replyWith(), "3")).toStrictEqual([]);
  });

  it.each([
    { name: "plain text", reply: "I would run the tests next." },
    { name: "JSON that was cut off", reply: '{"suggestions":[{"name":"Run' },
    { name: "another shape", reply: '{"prompts":["Run the tests"]}' },
    { name: "names without prompts", reply: replyWith({ name: "Run them" }) },
    { name: "suggestions that aren't text", reply: replyWith(1, 2) },
    { name: "only blank ones", reply: replyWith({ name: " ", prompt: "\n" }) },
  ])("refuses $name", ({ reply }) => {
    expect(() => parseSuggestions(reply, "3")).toThrow(Error);
  });
});

describe(requestSuggestions, () => {
  it.each([
    { count: "1", sizes: [1, 1, 0] },
    { count: "2", sizes: [2, 2, 0] },
    { count: "3", sizes: [3, 3, 0] },
  ] as const)("shows examples with $count or none", ({ count, sizes }) => {
    const { prompt } = requestSuggestions(count);
    const examples = prompt.slice(prompt.indexOf("<examples>"));
    const replies = examples.match(/^\{.*\}$/gmu) ?? [];

    expect(
      replies.map((reply) => parseSuggestions(reply, "3").length)
    ).toStrictEqual(sizes);
  });
});
