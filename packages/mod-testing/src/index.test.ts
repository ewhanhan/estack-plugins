import { describe, expectTypeOf, it } from "vite-plus/test";

import type { drive, Step, Terminal } from "./index.ts";

type Steps = Parameters<typeof drive>[0]["steps"];

describe("the types", () => {
  it("leave no way to write a text and Enter at once", () => {
    expectTypeOf<Extract<keyof Terminal, "type" | "write">>().toBeNever();
  });

  it("refuse a step with the name of one that every mod has", () => {
    expectTypeOf<{ readonly turn: Step<unknown> }>().toExtend<Steps>();
    expectTypeOf<{ readonly click: Step<unknown> }>().not.toExtend<Steps>();
  });
});
