import type { Page } from "@playwright/test";

type Pair = { readonly before: string; readonly now: string };

type Range = readonly [number, number];

const AROUND = 40;

const compareRows = async ({ before, now }: Pair) => {
  const [old = [], current = []] = await Promise.all(
    [before, now].map(async (address) => {
      const response = await fetch(address);
      const image = await createImageBitmap(await response.blob());
      const { height, width } = image;
      const context = new OffscreenCanvas(width, height).getContext("2d");
      context?.drawImage(image, 0, 0);
      const data = context?.getImageData(0, 0, width, height).data;
      const pixels = new Uint32Array(data?.buffer ?? []);

      return Array.from({ length: height }, (_, y) =>
        pixels.subarray(y * width, (y + 1) * width)
      );
    })
  );

  const rows = Array.from(
    { length: Math.max(old.length, current.length) },
    (_, y) => [old[y] ?? [], current[y] ?? []] as const
  );

  const moved = current.length - old.length;

  const lastChanged = rows.findLastIndex((_, y) => {
    const was = old[moved > 0 ? y - moved : y] ?? [];
    const is = current[moved < 0 ? y + moved : y] ?? [];

    return was.length !== is.length || is.some((pixel, x) => pixel !== was[x]);
  });

  return rows.slice(0, lastChanged + 1).map(([was, is]) => {
    if (was.length !== is.length) {
      return [0, Math.max(was.length, is.length)] as const;
    }

    const left = is.findIndex((pixel, x) => pixel !== was[x]);

    return left === -1
      ? null
      : ([left, is.findLastIndex((pixel, x) => pixel !== was[x]) + 1] as const);
  });
};

const joinRows = (rows: readonly (Range | null)[]) => {
  const parts: { bottom: number; left: number; right: number; top: number }[] =
    [];

  for (const [y, range] of rows.entries()) {
    if (range !== null) {
      const [left, right] = range;
      const last = parts.at(-1);

      if (last !== undefined && y - last.bottom < AROUND * 2) {
        last.bottom = y + 1;
        last.left = Math.min(last.left, left);
        last.right = Math.max(last.right, right);
      } else {
        parts.push({ left, right, bottom: y + 1, top: y });
      }
    }
  }

  return parts;
};

/**
 * Finds the parts of a picture that changed. When a line was added or removed, what is below
 * it only moved, so those rows are left out. The page reads the pixels.
 */
export const findChanges = async (page: Page, pair: Pair) =>
  joinRows(await page.evaluate(compareRows, pair));

/**
 * Writes the parts of a picture that changed, each before and now, with a line between them
 * that shows where the change is. A part has the whole width, so that no word is cut.
 */
export const writeChanges = async (page: Page, { before, now }: Pair) => {
  const parts = await findChanges(page, { before, now });

  return parts
    .map(({ bottom, left, right, top }) => {
      const start = Math.max(0, top - AROUND);

      const [was, is] = [before, now].map(
        (
          address
        ) => `<div style="height: ${bottom + AROUND - start}px; overflow: hidden">
      <img src="${address}" style="margin-top: -${start}px">
    </div>`
      );

      return `${was}
    <hr style="margin-left: ${left}px; width: ${right - left}px">
    ${is}`;
    })
    .join("<br>");
};
