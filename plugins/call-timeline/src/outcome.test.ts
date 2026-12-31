import { describe, expect, it } from "vite-plus/test";

import { findProblem, readOutcome } from "./outcome.ts";

const RUN = { isAborted: false, ms: 1200, tool: "Bash" };
const NEVER_RAN = { ...RUN, ms: null };

const failWith = (text: string) => ({
  isError: true,
  result: `Error: ${text}`,
  text,
});

describe(findProblem, () => {
  it("skips what a passing test and the command itself print", () => {
    const text = `Exit code 1

> demo-shop@1.0.0 test-errors
> node --test

✔ adds up the items (2.5ms)
ℹ fail 0 errors
✖ takes off the discount (2500.6ms)
AssertionError [ERR_ASSERTION]: 110 !== 90`;

    expect(findProblem(text)).toBe("✖ takes off the discount (2500.6ms)");
  });

  it("takes the last line when none looks like a problem", () => {
    expect(findProblem("Exit code 2\nstarting\nport 80 is taken\n")).toBe(
      "port 80 is taken"
    );
  });

  it("removes colors and the tag around an error", () => {
    expect(
      findProblem(
        "<tool_use_error>\u001B[31mFile does not exist.\u001B[0m</tool_use_error>"
      )
    ).toBe("File does not exist.");
  });
});

describe(readOutcome, () => {
  it("reads the exit code of a command", () => {
    const text = "Exit code 127\nsh: vitest: command not found";

    expect(readOutcome(failWith(text), RUN)).toStrictEqual({
      kind: "failed",
      ms: 1200,
      note: "exit 127",
      problem: "sh: vitest: command not found",
    });
  });

  it.each([
    "Permission for this action was denied by the Claude Code auto mode classifier.",
    "PreToolUse:Bash hook error: Not on Wednesdays",
    "<tool_use_error>File is in a directory that is denied by your permission settings.</tool_use_error>",
  ])("sees a refusal in: %s", (text) => {
    expect(readOutcome(failWith(text), NEVER_RAN).kind).toBe("denied");
  });

  it("sees a mistake in a call that couldn't run", () => {
    const text =
      "<tool_use_error>String to replace not found in file.</tool_use_error>";

    expect(readOutcome(failWith(text), NEVER_RAN).kind).toBe("failed");
  });

  it("tells a call that the person refused from one that they stopped", () => {
    const answer = failWith("The user doesn't want to proceed.");

    expect(
      [NEVER_RAN, RUN].map((run) =>
        readOutcome(answer, { ...run, isAborted: true })
      )
    ).toMatchObject([
      { kind: "denied", problem: "" },
      { kind: "stopped", problem: "" },
    ]);
  });
});
