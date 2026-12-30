import { describe, expect, it } from "vite-plus/test";

import type { Flight } from "../plugin/types/index.d.ts";
import { addFlight, endRun, startCommand } from "./flights.ts";

const FILES = ["/tasks/earlier.output"];

const WAITING = addFlight(addFlight([], "one"), "two");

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

describe(endRun, () => {
  it("keeps the duration of that call alone", () => {
    const flights = endRun(WAITING, "two", 5);

    expect(flights.map(({ ms }) => ms)).toStrictEqual([null, 5]);
  });
});
