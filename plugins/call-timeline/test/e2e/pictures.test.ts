import path from "node:path";

import { VIEWS } from "../../plugin/test/views.ts";
import { test } from "../fixtures/picture.fixture.ts";
import { createCalls, nameCall } from "../helpers/session/calls.ts";
import { readDrawing } from "../helpers/session/drawings.ts";

const FOLDER = path.join(import.meta.dirname, "../out/e2e/pictures");

const { subagent, turns } = createCalls("");
const CALLS = [...turns.flat(), ...subagent];

for (const view of VIEWS) {
  const { app, window } = view;

  if (app !== "terminal") {
    for (const call of CALLS) {
      const { id } = call;

      test(`${app}, ${window.width} pixels wide, has room for ${nameCall(call)}`, async ({
        showDrawing,
      }) => {
        const tree = await readDrawing({ id, view });
        const { site } = await showDrawing({ tree, view }, "dark");

        await site.screenshot({
          animations: "disabled",
          path: path.join(FOLDER, `${app}-${window.width}-${id}.png`),
        });
      });
    }
  }
}
