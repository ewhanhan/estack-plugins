import { describe, expect, it } from "vite-plus/test";

import type { Flight } from "../plugin/types/index.d.ts";
import { addFlight, startCommand } from "./flights.ts";

const FILES = ["/tasks/earlier.output"];

const WAITING = addFlight(addFlight([], { agentId: null, id: "one" }), {
  agentId: null,
  id: "two",
});

const listFiles = (flights: readonly Flight[]) =>
  flights.map(({ earlierFiles }) => earlierFiles);

describe(startCommand, () => {
  it("keeps the earlier files while other calls only wait", () => {
    const flights = startCommand(WAITING, "two", FILES);

    expect(listFiles(flights)).toStrictEqual([null, FILES]);
  });

  it("keeps none once two commands run at the same time", () => {
    const first = startCommand(WAITING, "one", FILES);
    const both = startCommand(first, "two", FILES);

    expect(listFiles(both)).toStrictEqual([null, null]);
  });
});
