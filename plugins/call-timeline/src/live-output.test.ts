import { describe, expect, it } from "vite-plus/test";

import { hasLiveOutput } from "./live-output.ts";

describe("the output of a call that still runs", () => {
  it("is looked for when the tool runs a command", () => {
    const tools = ["Bash", "Monitor", "PowerShell", "Read"];

    expect(tools.filter((tool) => hasLiveOutput(tool))).toStrictEqual([
      "Bash",
      "Monitor",
      "PowerShell",
    ]);
  });
});
