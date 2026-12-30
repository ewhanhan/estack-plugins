import { describe, expect, it } from "vite-plus/test";

import { fitLayout } from "./layout.ts";

describe(fitLayout, () => {
  it("shows cards only where two of them fit", () => {
    expect(fitLayout("cards", { cardRows: 4, listRows: 8 })).toBe("cards");
    expect(fitLayout("cards", { cardRows: 4, listRows: 7 })).toBe("rows");
  });

  it("never turns rows into cards", () => {
    expect(fitLayout("rows", { cardRows: 4, listRows: 40 })).toBe("rows");
  });
});
