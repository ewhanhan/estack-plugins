import { describe, expect, it } from "vite-plus/test";

import { createCache } from "./cache.ts";

const createLetters = () => createCache<string>(10, ({ length }) => length);

describe(createCache, () => {
  it("drops what nobody has asked for the longest", () => {
    const cache = createLetters();
    cache.add("a", "1234");
    cache.add("b", "1234");
    cache.get("a");
    cache.add("c", "1234");

    expect(["a", "b", "c"].map((key) => cache.get(key))).toStrictEqual([
      "1234",
      undefined,
      "1234",
    ]);
  });

  it("counts a value once when it is added again", () => {
    const cache = createLetters();
    cache.add("a", "1234");
    cache.add("b", "1234");
    cache.add("b", "123456");

    expect(cache.get("a")).toBe("1234");
  });

  it("keeps the newest value, however large", () => {
    const cache = createLetters();
    cache.add("a", "1");
    cache.add("b", "1".repeat(20));

    expect(cache.get("a")).toBeUndefined();
    expect(cache.get("b")).toHaveLength(20);
  });
});
