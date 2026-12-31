import { describe, expect, it } from "vite-plus/test";

import { createBatch } from "./batch.ts";
import type { Change } from "./batch.ts";

const createList = (beforeWrite: (count: number) => Promise<void>) => {
  let count = 0;
  let list: readonly string[] = [];

  const changeList = createBatch<readonly string[]>();

  const write = async (change: Change<readonly string[]>) => {
    count += 1;
    await beforeWrite(count);
    list = change(list);

    return list;
  };

  return {
    add: async (item: string) =>
      await changeList((all) => [...all, item], write),
    countWrites: () => count,
  };
};

describe(createBatch, () => {
  it("makes the changes that come during a write together", async () => {
    const started = Promise.withResolvers<null>();
    const finished = Promise.withResolvers<null>();

    const { add, countWrites } = createList(async () => {
      started.resolve(null);
      await finished.promise;
    });

    const first = add("a");
    await started.promise;
    const others = Promise.all([add("b"), add("c")]);
    finished.resolve(null);

    await expect(first).resolves.toStrictEqual(["a"]);
    await expect(others).resolves.toStrictEqual([
      ["a", "b", "c"],
      ["a", "b", "c"],
    ]);
    expect(countWrites()).toBe(2);
  });

  it("goes on after a write that failed", async () => {
    const { add } = createList(async (count) => {
      await Promise.resolve();

      if (count === 1) {
        throw new Error("The value can't be written.");
      }
    });

    await expect(add("a")).rejects.toThrow("can't be written");
    await expect(add("b")).resolves.toStrictEqual(["b"]);
  });
});
