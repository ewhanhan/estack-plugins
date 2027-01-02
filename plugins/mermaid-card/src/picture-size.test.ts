import { describe, expect, it } from "vite-plus/test";

import { MOST_BYTES, planPicture } from "./picture-size.ts";

const LIMITS = {
  bytes: MOST_BYTES,
  cell: { height: 16, width: 8 },
  room: { columns: 100, rows: 40 },
};

describe(planPicture, () => {
  it("draws a small diagram at its own size, with two pixels for each", () => {
    expect(planPicture({ height: 90, width: 370 }, LIMITS)).toStrictEqual({
      columns: 47,
      isRaw: true,
      rows: 6,
      view: { height: 96, width: 376 },
      width: 752,
    });
  });

  it.each([
    ["wide", { height: 300, width: 1400 }],
    ["tall", { height: 1200, width: 300 }],
  ])("makes a %s diagram fit, and keeps its shape", (_, drawing) => {
    const plan = planPicture(drawing, LIMITS);
    const { columns = 0, rows = 0, view } = plan ?? {};

    expect(columns).toBeLessThanOrEqual(LIMITS.room.columns);
    expect(rows).toBeLessThanOrEqual(LIMITS.room.rows);
    expect((view?.width ?? 0) / (view?.height ?? 1)).toBeCloseTo(
      (columns * 8) / (rows * 16)
    );
    expect(view?.width).toBeGreaterThanOrEqual(drawing.width);
    expect(view?.height).toBeGreaterThanOrEqual(drawing.height);
  });

  it("gives up on a diagram that would be less than half its size", () => {
    expect(planPicture({ height: 100, width: 1601 }, LIMITS)).toBeNull();
    expect(planPicture({ height: 1281, width: 100 }, LIMITS)).toBeNull();
  });

  it("stays within the limit for raw pixels, whatever the shape", () => {
    const tooLarge: number[] = [];

    for (let height = 300; height <= 640; height += 1) {
      const plan = planPicture({ height, width: 500 }, LIMITS);

      if (plan === null || !plan.isRaw) {
        throw new Error("This size is for raw pixels.");
      }

      const { view, width } = plan;
      const rows = Math.ceil((width * view.height) / view.width);

      if (width * rows * 4 > MOST_BYTES) {
        tooLarge.push(height);
      }
    }

    expect(tooLarge).toStrictEqual([]);
  });

  it.each([
    [1, true],
    [2, true],
    [3, false],
  ])("has raw pixels with %i pictures in a message: %s", (count, isRaw) => {
    const bytes = MOST_BYTES / count;
    const drawing = { height: 300, width: 500 };

    expect(planPicture(drawing, { ...LIMITS, bytes })).toMatchObject({ isRaw });
  });

  it("chooses a PNG when raw pixels would be blurry", () => {
    const room = { columns: 200, rows: 80 };

    const plan = planPicture(
      { height: 1000, width: 1400 },
      { ...LIMITS, room }
    );

    expect(plan).toMatchObject({ isRaw: false });
    expect(plan?.width).toBeLessThanOrEqual(2048);
  });

  it("draws a PNG with one and a half pixels for each", () => {
    const room = { columns: 200, rows: 80 };
    const plan = planPicture({ height: 704, width: 704 }, { ...LIMITS, room });

    expect(plan).toMatchObject({ isRaw: false, width: 1056 });
  });

  it("has more pixels where the cells have more", () => {
    const cell = { height: 48, width: 24 };
    const plan = planPicture({ height: 90, width: 200 }, { ...LIMITS, cell });

    expect(plan).toMatchObject({ columns: 25, rows: 6, width: 600 });
  });
});
