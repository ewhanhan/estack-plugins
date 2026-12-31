import { describe, expect, it } from "vite-plus/test";

import { isAttendedAfter } from "./attendance.ts";

describe(isAttendedAfter, () => {
  it("is false once a message from a channel starts a turn", () => {
    const origin = { kind: "channel", server: "slack" } as const;

    expect(isAttendedAfter({ origin }, true)).toBeFalsy();
  });

  it.each([true, false])("stays %s after a prompt from a plugin", (before) => {
    const origin = { kind: "plugin", name: "reminders" } as const;

    expect(isAttendedAfter({ origin }, before)).toBe(before);
  });

  it.each([true, false])("stays %s after a kind it doesn't know", (before) => {
    const origin = { kind: "added-later" } as const;

    // @ts-expect-error -- A newer Claude Code can send kinds that these types don't have.
    expect(isAttendedAfter({ origin }, before)).toBe(before);
  });
});
