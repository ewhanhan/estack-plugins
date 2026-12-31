import { test } from "../fixtures/session.fixture.ts";
import { storeDrawing } from "../helpers/session/drawings.ts";
import { openTimeline } from "../pages/timeline.page.ts";

for (const surface of ["desktop", "vscode"] as const) {
  test(`stores what ${surface} gets to draw`, async ({ session, startApp }) => {
    const { subagent, turns } = session.calls;
    const timeline = await openTimeline(startApp(surface), surface);

    // oxlint-disable no-await-in-loop -- Only one call is expanded at a time.
    for (const _ of turns) {
      await timeline.takeTurn();
    }

    for (const call of [...turns.flat(), ...subagent]) {
      const drawings = await timeline.drawCall(call);
      await Promise.all(drawings.map(storeDrawing));
    }
    // oxlint-enable no-await-in-loop
  });
}
