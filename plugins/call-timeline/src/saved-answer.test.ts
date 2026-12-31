import type { EngineInterface } from "claude-code";
import { describe, expect, it } from "vite-plus/test";

import { restoreAnswer } from "./saved-answer.ts";
import type { Answer } from "./tool.ts";

const PRINTED_NOTHING = "(Bash completed with no output)";
const EMPTIED_COMMAND = { stderr: "", stdout: "" };

// SAFETY: Only a large output is read from a file, and the tests of the pane cover that.
// oxlint-disable-next-line typescript/no-unsafe-type-assertion -- See above.
const $ = {} as EngineInterface;

const restore = async (
  result: Answer["result"],
  text: string,
  tool = "Bash"
) => {
  const answer = await restoreAnswer($, tool, { isError: false, result, text });

  return answer.result;
};

describe(restoreAnswer, () => {
  it.each([
    ["what it printed", {}, "  one\n\ntwo", "  one\n\ntwo"],
    ["nothing when it printed nothing", {}, PRINTED_NOTHING, ""],
    [
      "nothing when it started in the background",
      { backgroundTaskId: "b1" },
      "Command running in background with ID: b1. Output is being written to: /tasks/b1.output.",
      "",
    ],
    [
      "what it printed before it went on in the background",
      { backgroundTaskId: "b1" },
      "early\nCommand did not complete within its 1s timeout and was moved to the background (ID: b1).",
      "early",
    ],
  ])("gives a command back %s", async (_what, facts, text, stdout) => {
    await expect(
      restore({ ...EMPTIED_COMMAND, ...facts }, text)
    ).resolves.toStrictEqual({ ...EMPTIED_COMMAND, ...facts, stdout });
  });

  it.each([
    ["with tabs", "9\t\tone\r\n10\t\n11\t2\ttwo", "\tone\r\n\n2\ttwo"],
    ["of older versions", "     9→one\n    10→two", "one\ntwo"],
    [
      "without what Claude Code adds",
      "9\tone\n\n<system-reminder>\nLook out.\n</system-reminder>",
      "one",
    ],
    [
      "that are none",
      "<system-reminder>Warning: the file exists but the contents are empty.</system-reminder>",
      "",
    ],
  ])("gives a file back its lines %s", async (_what, text, content) => {
    await expect(
      restore({ file: { content: "", startLine: 9 }, type: "text" }, text)
    ).resolves.toStrictEqual({ file: { content, startLine: 9 }, type: "text" });
  });

  it.each([
    ["a command", { stderr: "", stdout: "one" }],
    ["a command with only errors", { stderr: "one", stdout: "" }],
    [
      "a command that printed a picture",
      { isImage: true, persistedOutputPath: "/a", stderr: "", stdout: "data:" },
    ],
    ["a file", { file: { content: "one", startLine: 1 }, type: "text" }],
    ["another tool", { status: "completed" }],
  ])("leaves the whole result of %s as it is", async (_what, result) => {
    await expect(restore(result, "another text")).resolves.toBe(result);
  });

  it.each([
    ["Bash", "is cut off at its end", 20_012, "\n… The rest can't be read."],
    ["Bash", "has an end", 20_011, ""],
    [
      "PowerShell",
      "is cut off at its end",
      20_012,
      "\n… The rest can't be read.",
    ],
  ])(
    "says whether the large output of a command of %s that failed %s",
    async (tool, _what, leftOut, ending) => {
      const lines = "a".repeat(5000);

      const text = `Exit code 3\n${lines.slice(12)}\n\n... [${leftOut} characters truncated] ...\n\n${lines}`;

      const answer = { isError: true, result: `Error: ${text}`, text };

      await expect(restoreAnswer($, tool, answer)).resolves.toStrictEqual({
        ...answer,
        text: `${text}${ending}`,
      });
    }
  );

  it.each([
    ["what a command printed", "Bash", "2 passed", { stdout: "2 passed" }],
    [
      "that a command printed nothing",
      "Bash",
      PRINTED_NOTHING,
      { isImage: false, stdout: "" },
    ],
    [
      "that a command of PowerShell printed nothing",
      "PowerShell",
      "(PowerShell completed with no output)",
      { isImage: false, stdout: "" },
    ],
    [
      "that a command printed a picture",
      "Bash",
      "",
      { isImage: true, stdout: "" },
    ],
    [
      "the lines of a file and their numbers",
      "Read",
      "1284\tone\n1285\ttwo",
      { file: { content: "one\ntwo", startLine: 1284 }, type: "text" },
    ],
    [
      "that a file is empty",
      "Read",
      "<system-reminder>Warning: the file exists but the contents are empty.</system-reminder>",
      { file: { content: "", startLine: 1 }, type: "text" },
    ],
  ])(
    "reads %s from the text of a subagent's call",
    async (_what, tool, text, result) => {
      await expect(restore(undefined, text, tool)).resolves.toMatchObject(
        result
      );
    }
  );

  it.each([
    ["Read", '<cell id="a">df.sum()</cell id="a">'],
    ["Read", ""],
    ["Edit", "The file /a.ts has been updated successfully."],
  ])("makes up no result for %s from %j", async (tool, text) => {
    await expect(restore(undefined, text, tool)).resolves.toBeUndefined();
  });
});
