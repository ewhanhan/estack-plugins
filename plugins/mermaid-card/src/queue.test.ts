import { describe, expect, it } from "vite-plus/test";

import { createQueue } from "./queue.ts";

const takeAll = async (queue: ReturnType<typeof createQueue<string>>) => {
  const taken: string[] = [];

  for await (const order of queue.take()) {
    taken.push(order);

    if (order === "last") {
      break;
    }
  }

  return taken;
};

describe(createQueue, () => {
  it("gives the orders in turn, those from before the session's start first", async () => {
    const queue = createQueue<string>();
    queue.add("early");
    const taken = takeAll(queue);
    await Promise.resolve();
    queue.add("one");
    queue.add("two");
    await Promise.resolve();
    queue.add("last");

    await expect(taken).resolves.toStrictEqual(["early", "one", "two", "last"]);
  });

  it("gives all orders to the newest loop when the session starts again", async () => {
    const queue = createQueue<string>();
    const before = takeAll(queue);
    await Promise.resolve();
    const after = takeAll(queue);
    queue.add("one");
    queue.add("last");

    await expect(before).resolves.toStrictEqual([]);
    await expect(after).resolves.toStrictEqual(["one", "last"]);
  });
});
