import { describe, expect, it } from "vite-plus/test";

import { openTimeline } from "./opening.ts";
import { createPane } from "./stand-in-pane.ts";

const openPane = async () =>
  await createPane((on, place) => {
    openTimeline(on, { opensUnasked: true, place });
  });

describe(openTimeline, () => {
  it("remembers that the person closed the pane, until /timeline", async () => {
    const pane = await openPane();
    await pane.close({ kind: "person" });

    await expect(pane.staysClosed()).resolves.toBeTruthy();

    await pane.runTimeline();

    await expect(pane.staysClosed()).resolves.toBeFalsy();
  });

  it("doesn't take Claude Code's own close for the person's", async () => {
    const pane = await openPane();
    await pane.close({ kind: "unload" });

    await expect(pane.staysClosed()).resolves.toBeFalsy();
  });
});
