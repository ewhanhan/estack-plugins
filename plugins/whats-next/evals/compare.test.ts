import { describe, expect, it } from "vite-plus/test";

import { compare } from "./compare.ts";

const places = (...numbers: readonly number[]) =>
  numbers.map((place) => ({ place }));

describe(compare, () => {
  it("is better when every judge places it ahead", () => {
    expect(compare(places(1, 2), places(2, 3))).toBe("better");
  });

  it("is worse when every judge places it behind", () => {
    expect(compare(places(3, 2), places(1, 1))).toBe("worse");
  });

  it("is split when one judge places it ahead and one behind", () => {
    expect(compare(places(1, 2), places(2, 1))).toBe("split");
    expect(compare(places(2, 1), places(1, 2))).toBe("split");
  });

  it("is even when a judge gives both the same place", () => {
    expect(compare(places(1, 1), places(1, 1))).toBe("even");
    expect(compare(places(1, 1), places(1, 2))).toBe("even");
    expect(compare(places(2, 1), places(1, 1))).toBe("even");
  });

  it("is even on a turn that nobody rated", () => {
    expect(compare([], [])).toBe("even");
  });
});
