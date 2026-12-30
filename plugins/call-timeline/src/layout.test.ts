import { describe, expect, it } from "vite-plus/test";

import { fitLayout } from "./layout.ts";

describe(fitLayout, () => {
  it("shows cards only where two failed ones fit, which are the tallest", () => {
    expect(fitLayout("cards", 8)).toBe("cards");
    expect(fitLayout("cards", 7)).toBe("rows");
  });

  it("never turns rows into cards", () => {
    expect(fitLayout("rows", 40)).toBe("rows");
  });
});
