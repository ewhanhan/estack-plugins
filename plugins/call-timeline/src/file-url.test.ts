import { describe, expect, it } from "vite-plus/test";

import { toFileUrl } from "./file-url.ts";

describe(toFileUrl, () => {
  it.each([
    ["/shop/a.png", "file:///shop/a.png"],
    ["/shop/50% off #1?.png", "file:///shop/50%25%20off%20%231%3F.png"],
    ["/shop/4.22\u202FPM.png", "file:///shop/4.22%E2%80%AFPM.png"],
    ["/shop/\uD800.png", "file:///shop/%EF%BF%BD.png"],
  ])("gives the address of %j", (path, url) => {
    expect(toFileUrl(path)).toBe(url);
  });

  it("gives none for a path that starts nowhere, or is too long", () => {
    expect(toFileUrl("shop/a.png")).toBeNull();
    expect(toFileUrl(`/${"a".repeat(2041)}`)).toBeNull();
    expect(toFileUrl(`/${"a".repeat(2040)}`)).not.toBeNull();
  });
});
