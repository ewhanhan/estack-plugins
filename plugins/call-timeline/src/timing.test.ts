import { describe, expect, it } from "vite-plus/test";

import { formatDuration } from "./timing.ts";

describe(formatDuration, () => {
  it.each([
    [40, "0.0s"],
    [12_470, "12.4s"],
    [59_999, "59.9s"],
    [62_000, "1m 02s"],
    [3_599_999, "59m 59s"],
    [3_720_000, "1h 02m"],
    [359_999_999, "99h 59m"],
    [360_000_000, "4d 04h"],
    [432_000_000, "5d 00h"],
  ])("writes %d milliseconds as %s", (ms, text) => {
    expect(formatDuration(ms)).toBe(text);
  });
});
