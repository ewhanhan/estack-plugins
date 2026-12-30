import type { Atom, StateDollar } from "claude-code";
import { describe, expect, it, vi } from "vite-plus/test";

import type { Call, Phase } from "../plugin/types/index.d.ts";
import { followNewest, goToToggled } from "./follow.ts";
import { openTimeline } from "./opening.ts";
import { createPane } from "./stand-in-pane.ts";

type Kept<T> = Atom<T> & { value?: T };

// @ts-expect-error -- Claude Code reads other sources too, and the mod reads only atoms.
// oxlint-disable-next-line landmines/no-test-doubles -- Claude Code makes this module, so the real one exists only in a session.
vi.mock(import("claude-code"), () => ({
  atom: <T>(ref: Atom<T>["ref"], initial: T) => ({ initial, ref }),
  read: async <T>(_$: StateDollar, { initial, value = initial }: Kept<T>) =>
    await Promise.resolve(value),
  update: async <T>(
    _$: StateDollar,
    kept: Kept<T>,
    change: (value: T) => T
  ) => {
    kept.value = change(kept.value ?? kept.initial);

    return await Promise.resolve(kept.value);
  },
}));

const DONE: Phase = { kind: "done", ms: 5, note: "", problem: "" };
const FAILED: Phase = { kind: "failed", ms: 5, note: "exit 1", problem: "No." };

const createCall = (id: string, phase = DONE) =>
  ({
    id,
    phase,
    agent: null,
    subject: { kind: "text", text: id },
    tool: "Bash",
  }) satisfies Call;

const FOUR = [
  createCall("first", FAILED),
  createCall("second", FAILED),
  createCall("third", FAILED),
  createCall("fourth"),
];

const FIFTH = createCall("fifth", FAILED);

const openPane = async (listed: readonly Call[]) => {
  const pane = await createPane((on, place) => {
    followNewest(on, place);
    openTimeline(on, { place, flights: new Map(), opensUnasked: false });
  });

  await pane.addCalls(...listed);
  await pane.runTimeline();

  return pane;
};

describe(followNewest, () => {
  it("goes along with new calls once the timeline is open", async () => {
    const { addCalls, readMore } = await openPane(FOUR);

    await expect(readMore()).resolves.toStrictEqual({ above: 3, below: 0 });

    await addCalls(FIFTH);

    await expect(readMore()).resolves.toStrictEqual({ above: 6, below: 0 });
  });

  it("goes along when the timeline was open before the first call", async () => {
    const { addCalls, readMore } = await openPane([]);
    await addCalls(...FOUR);

    await expect(readMore()).resolves.toStrictEqual({ above: 3, below: 0 });
  });

  it("goes along with the newest of the calls that the filter shows", async () => {
    const { addCalls, chooseFilter, readMore, runTimeline } =
      await openPane(FOUR);

    await chooseFilter("failed");
    await runTimeline();
    await addCalls(FIFTH);

    await expect(readMore()).resolves.toStrictEqual({ above: 3, below: 0 });
  });

  it("stays where the person scrolled to", async () => {
    const { addCalls, readMore, scrollBy } = await openPane(FOUR);
    await scrollBy(-2);
    await addCalls(FIFTH);

    await expect(readMore()).resolves.toStrictEqual({ above: 1, below: 5 });
  });

  it("goes along again once the person scrolled back to the end", async () => {
    const { addCalls, readMore, scrollBy } = await openPane(FOUR);
    await scrollBy(-2);
    await scrollBy(2);
    await addCalls(FIFTH);

    await expect(readMore()).resolves.toStrictEqual({ above: 6, below: 0 });
  });

  it("stays at an older call that the arrow keys went to", async () => {
    const { addCalls, pressArrow, readFocusedId, readMore } =
      await openPane(FOUR);

    await pressArrow("up");
    await pressArrow("up");
    await pressArrow("up");
    await addCalls(FIFTH);

    await expect(readFocusedId()).resolves.toBe("first");
    await expect(readMore()).resolves.toStrictEqual({ above: 1, below: 5 });
  });

  it("goes along again once the focus is back on the newest", async () => {
    const { addCalls, pressArrow, readMore } = await openPane(FOUR);
    await pressArrow("up");
    await pressArrow("down");
    await addCalls(FIFTH);

    await expect(readMore()).resolves.toStrictEqual({ above: 6, below: 0 });
  });
});

describe(goToToggled, () => {
  it("shows an expanded call from its first line, with the focus on it", async () => {
    const { pressArrow, readFocusedId, readMore, toggle } =
      await openPane(FOUR);

    await pressArrow("up");
    await pressArrow("up");
    await pressArrow("up");
    await toggle("first");

    await expect(readFocusedId()).resolves.toBe("first");
    await expect(readMore()).resolves.toStrictEqual({ above: 0, below: 7 });
  });

  it("stays at an expanded call, even at the newest", async () => {
    const { addCalls, readMore, toggle } = await openPane(FOUR);
    await toggle("fourth");
    await addCalls(FIFTH);

    await expect(readMore()).resolves.toStrictEqual({ above: 7, below: 3 });
  });

  it("lets the pane go along again once the newest is collapsed", async () => {
    const { addCalls, readMore, toggle } = await openPane(FOUR);
    await toggle("fourth");
    await toggle("fourth");
    await addCalls(FIFTH);

    await expect(readMore()).resolves.toStrictEqual({ above: 6, below: 0 });
  });

  it("does so too while the prompt box has the keyboard", async () => {
    const { addCalls, pressEscape, readMore, toggle } = await openPane(FOUR);
    pressEscape();
    await toggle("fourth");
    await toggle("fourth");
    await addCalls(FIFTH, createCall("sixth"));

    await expect(readMore()).resolves.toStrictEqual({ above: 9, below: 0 });
  });
});
