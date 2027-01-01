import { expect } from "@playwright/test";

import { DECIMALS } from "../claude.ts";
import { test } from "../session.fixture.ts";

for (const surface of ["desktop", "vscode"] as const) {
  test(`a press hands the whole prompt to the app, to put it at the cursor (${surface})`, async ({
    startApp,
  }) => {
    const app = await startApp({
      app: surface,
      columns: 100,
      placement: null,
      rows: 20,
    });

    await app.say("Add a function.");
    await app.waitFor(DECIMALS.name);
    await app.press("suggestion-0");

    expect(app.fills).toStrictEqual([
      { mode: "insert", text: DECIMALS.prompt },
    ]);
    await expect.poll(app.read).toBe("");
  });
}
