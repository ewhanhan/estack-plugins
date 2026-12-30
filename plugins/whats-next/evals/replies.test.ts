import { describe, expect, it } from "vite-plus/test";

import { readReplies } from "./replies.ts";

const RUN = {
  name: "Run the tests",
  prompt: "Run the tests in add.test.js.",
  kind: "run",
};

const GOOD = JSON.stringify({ suggestions: [RUN] });

const CALL = {
  model: "claude-opus-5-6",
  ms: 900,
  usage: {
    cache_creation_input_tokens: 0,
    cache_read_input_tokens: 9000,
    input_tokens: 700,
    output_tokens: 80,
  },
};

const answered = (text: string) =>
  ({ ...CALL, isAnswered: true, text }) as const;

const failed = (reason: string) =>
  ({ ...CALL, isAnswered: false, reason }) as const;

describe(readReplies, () => {
  it("reads what each version suggested, in their order", () => {
    const replies = [answered('{"suggestions":[]}'), answered(GOOD)];

    expect(readReplies(replies, "3")).toStrictEqual({
      failures: [],
      sets: [[], [RUN]],
    });
  });

  it("counts a reply that can't be read against its version", () => {
    const replies = [answered("Run the tests next!"), answered(GOOD)];

    expect(readReplies(replies, "3")).toStrictEqual({
      failures: [],
      sets: [null, [RUN]],
    });
  });

  it("rates no version when a request failed, and says which one and why", () => {
    const replies = [answered(GOOD), failed("api-error (rate_limit)")];

    expect(readReplies(replies, "3")).toStrictEqual({
      failures: [{ reason: "api-error (rate_limit)", version: 1 }],
      sets: [],
    });
  });
});
