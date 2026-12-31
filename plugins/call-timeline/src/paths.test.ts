import { describe, expect, it } from "vite-plus/test";

import { removeRoot, splitPath } from "./paths.ts";

describe(splitPath, () => {
  it.each([
    ["src/cart/total.ts", "src/cart/", "total.ts"],
    ["C:\\Users\\Jo\\total.ts", "C:\\Users\\Jo\\", "total.ts"],
    ["src/cart/", "src/cart/", ""],
    ["total.ts", "", "total.ts"],
  ])("splits %s", (path, folder, name) => {
    expect(splitPath(path)).toStrictEqual({ folder, name });
  });
});

describe(removeRoot, () => {
  it.each([
    ["/shop/src/total.ts", "/shop", "src/total.ts"],
    ["C:\\shop\\src\\total.ts", "C:\\shop", "src\\total.ts"],
    ["C:\\shop\\src\\total.ts", "C:/shop", "src\\total.ts"],
    ["/shopping/total.ts", "/shop", "/shopping/total.ts"],
    ["/shop", "/shop", "/shop"],
  ])("writes %s from %s on", (path, root, text) => {
    expect(removeRoot(path, root)).toBe(text);
  });
});
