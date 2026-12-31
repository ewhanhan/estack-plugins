import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import type { Answer, Request } from "../session/api.ts";

const CART = "src/cart/total.js";
const CART_TEST = "test/total.test.js";
const WRONG = "return sum + discount;";
const RIGHT = "return sum - discount;";

const FILES = {
  [CART]: `/** The price of a cart, in cents. */
export const total = (items, discount = 0) => {
  const sum = items.reduce((all, { price, count }) => all + price * count, 0);

  ${WRONG}
};
`,
  [CART_TEST]: `import assert from "node:assert/strict";
import { test } from "node:test";
import { setTimeout as wait } from "node:timers/promises";

import { total } from "../src/cart/total.js";

test("adds up the items", async () => {
  await wait(2500);
  assert.equal(total([{ price: 50, count: 2 }]), 100);
});

test("takes off the discount", async () => {
  await wait(2500);
  assert.equal(total([{ price: 50, count: 2 }], 10), 90);
});
`,
  "package.json": JSON.stringify({
    name: "demo-shop",
    private: true,
    scripts: { test: "node --test --test-reporter=spec" },
    type: "module",
  }),
};

/** Puts the files of a small shop into a folder. One of its tests fails. */
export const writeShop = async (folder: string) => {
  await Promise.all(
    Object.entries(FILES).map(async ([name, content]) => {
      const file = path.join(folder, name);
      await mkdir(path.dirname(file), { recursive: true });
      await writeFile(file, content);
    })
  );
};

/** What the person writes, one after the other. */
export const PROMPTS = {
  fix: `Run npm test and see what fails. Read ${CART} and ${CART_TEST}, tell me in one sentence what's wrong, then fix it and run npm test again.`,
  plan: "In three short bullet points, how should a cart total work with a discount?",
} as const;

const POINTS = `- **Compute the subtotal first:** sum each line's quantity × unit price, using integer minor units (cents) to avoid floating-point rounding errors.
- **Apply the discount to the eligible amount, then clamp:** subtract the discount from the subtotal, never let the result go below zero, and round to the currency's precision once, at the end.
- **Add tax and shipping last:** both usually depend on the discounted amount, so total = discounted subtotal + tax + shipping.`;

/** The tools that Claude uses there. */
export const TOOLS = ["Bash(npm test)", "Edit", "Read"];

const runTests = (id: string) => ({
  id,
  input: { command: "npm test", description: "Run the tests" },
  tool: "Bash",
});

/** Plays Claude, which finds the mistake. The commands and the edit really run. */
export const answerIn = (folder: string) => {
  const read = (id: string, name: string) => ({
    id,
    input: { file_path: path.join(folder, name) },
    tool: "Read",
  });

  const steps: readonly Answer[] = [
    { calls: [runTests("toolu_test")] },
    { calls: [read("toolu_cart", CART)] },
    { calls: [read("toolu_cart_test", CART_TEST)] },
    {
      calls: [
        {
          id: "toolu_fix",
          input: {
            file_path: path.join(folder, CART),
            new_string: RIGHT,
            old_string: WRONG,
          },
          tool: "Edit",
        },
      ],
      words:
        "The discount is added to the cart total instead of subtracted, so `total([{ price: 50, count: 2 }], 10)` returns 110 rather than 90.",
    },
    { calls: [runTests("toolu_test_again")] },
  ];

  return ({ messages, tools }: Request) => {
    const blocks = messages.flatMap(({ content }) => content);
    const made = blocks.filter(({ type }) => type === "tool_result").length;
    const isFixing = blocks.some(({ text }) => text.includes(PROMPTS.fix));
    const step = isFixing && tools.length > 0 ? steps[made] : undefined;

    return (step ?? {
      words: isFixing ? "Both tests pass now." : POINTS,
    }) satisfies Answer;
  };
};
