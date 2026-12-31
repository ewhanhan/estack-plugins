import { describe, expect, it } from "vite-plus/test";

import type { Call, Phase } from "../plugin/types/index.d.ts";
import { chooseFilter, followNewest, toggleCall } from "./follow.ts";
import { openTimeline } from "./opening.ts";
import { createPane } from "./stand-in-pane.ts";

const DONE: Phase = { kind: "done", ms: 5, note: "", problem: "" };
const RUNNING: Phase = { kind: "running", ms: null, since: 0 };
const FAILED: Phase = { kind: "failed", ms: 5, note: "exit 1", problem: "No." };

const createCall = (id: string, phase: Phase = DONE) =>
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
    openTimeline(on, { opensUnasked: false, place });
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
    const pane = await openPane(FOUR);
    await pane.chooseFilter("failed");
    await pane.runTimeline();
    await pane.addCalls(FIFTH);

    await expect(pane.readMore()).resolves.toStrictEqual({
      above: 3,
      below: 0,
    });
  });

  it("goes along with the newest that still runs, also when a newer one was cut off", async () => {
    const pane = await openPane([]);
    await pane.addRunningCall(createCall("first", RUNNING));
    await pane.addRunningCall(createCall("second", RUNNING));
    await pane.addRunningCall(createCall("third", RUNNING));
    await pane.addCalls(createCall("cut off", RUNNING));
    await pane.chooseFilter("active");
    await pane.runTimeline();
    await pane.addRunningCall(createCall("fifth", RUNNING));

    await expect(pane.readFocusedId()).resolves.toBe("third");
    await expect(pane.readMore()).resolves.toStrictEqual({
      above: 3,
      below: 0,
    });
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

  it("goes along when the person opens the filter and chooses nothing", async () => {
    const { addCalls, openFilter, readMore } = await openPane(FOUR);
    await openFilter();
    await addCalls(FIFTH);

    await expect(readMore()).resolves.toStrictEqual({ above: 6, below: 0 });
  });

  it("stays where the person scrolled to, also when they open the filter", async () => {
    const { addCalls, openFilter, readMore, scrollBy } = await openPane(FOUR);
    await scrollBy(-2);
    await openFilter();
    await addCalls(FIFTH);

    await expect(readMore()).resolves.toStrictEqual({ above: 1, below: 5 });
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

describe(chooseFilter, () => {
  it("goes to the newest call it shows, and along with new ones", async () => {
    const pane = await openPane([...FOUR, FIFTH]);
    await pane.scrollBy(-4);
    await pane.chooseFilter("failed");

    await expect(pane.readMore()).resolves.toStrictEqual({
      above: 3,
      below: 0,
    });

    await pane.addCalls(createCall("sixth", FAILED));

    await expect(pane.readMore()).resolves.toStrictEqual({
      above: 6,
      below: 0,
    });
  });
});

describe(toggleCall, () => {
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
