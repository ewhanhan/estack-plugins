import type { EngineInterface } from "claude-code";

import { createCache } from "./cache.ts";
import type { Mode } from "./colors.ts";
import { drawSvg } from "./mermaid.ts";
import { planPicture } from "./picture-size.ts";
import type { Room, Size } from "./picture-size.ts";
import { writePng } from "./png.ts";
import { createQueue } from "./queue.ts";
import { rasterize } from "./rasterize.ts";
import { redraw } from "./redraws.ts";

/** All that a picture depends on. `bytes` is what it may take. */
export type Order = {
  readonly bytes: number;
  readonly cell: Size;
  readonly mode: Mode;
  readonly room: Room;
  readonly source: string;
};

/** A finished picture, and the cells that it covers. */
export type Picture = Room & {
  readonly source:
    | { readonly height: number; readonly rgba: string; readonly width: number }
    | { readonly png: string };
};

type Result = { readonly picture: Picture | null };

/** One diagram in a drawing. */
export type Spot = { readonly index: number; readonly place: string };

type Shown = { readonly key: string; readonly name: string };

type Wish = { readonly key: string; readonly place: string };

const MOST_LETTERS = 32 * 1024 * 1024;
const MOST_SPOTS = 100;

const countLetters = ({ picture }: Result) => {
  if (picture === null) {
    return 0;
  }

  const { source } = picture;

  return "png" in source ? source.png.length : source.rgba.length;
};

const pictures = createCache(MOST_LETTERS, countLetters);
const shown = createCache<Shown>(MOST_SPOTS, () => 1);
const wishes = new Map<string, Wish>();
const queue = createQueue<{ readonly key: string; readonly order: Order }>();

const drawPicture = async (
  $: EngineInterface,
  { bytes, cell, mode, room, source }: Order
) => {
  const rest = async () => {
    await $.clock.sleep(0);
  };

  const drawing = await drawSvg(source, room.columns, mode);
  const plan = planPicture(drawing, { bytes, cell, room });

  if (plan === null) {
    return null;
  }

  await rest();
  const pixels = await rasterize($, drawing, plan);

  if (pixels === null) {
    return null;
  }

  const { columns, isRaw, rows } = plan;

  if (isRaw) {
    const { data, height, width } = pixels;
    const raw = { height, width, rgba: data.toBase64() };

    return { columns, rows, source: raw } satisfies Picture;
  }

  await rest();
  const png = await writePng(pixels, rest);

  if (png.length > bytes) {
    return null;
  }

  return { columns, rows, source: { png: png.toBase64() } } satisfies Picture;
};

const tryPicture = async ($: EngineInterface, order: Order) => {
  try {
    return await drawPicture($, order);
  } catch (error) {
    $.ui.log(`Couldn't draw a picture: ${String(error)}`, { to: "debug" });

    return null;
  }
};

const redrawAll = async ($: EngineInterface, places: Iterable<string>) => {
  const results = await Promise.allSettled(
    Array.from(places, async (place) => {
      await redraw($, place);
    })
  );

  for (const result of results) {
    if (result.status === "rejected") {
      $.ui.log(`Couldn't show a picture: ${String(result.reason)}`, {
        to: "debug",
      });
    }
  }
};

const listWaiting = (key: string) =>
  [...wishes].filter(([, wish]) => wish.key === key);

const finish = async ($: EngineInterface, order: Order, key: string) => {
  if (listWaiting(key).length === 0) {
    return;
  }

  pictures.add(key, { picture: await tryPicture($, order) });
  const waiting = listWaiting(key);

  for (const [spot] of waiting) {
    wishes.delete(spot);
  }

  await redrawAll($, new Set(waiting.map(([, { place }]) => place)));
};

const nameWithoutRoom = (order: Order) =>
  JSON.stringify({ ...order, room: null });

const findEarlier = (spot: string, order: Order) => {
  const last = shown.get(spot);

  if (last?.name !== nameWithoutRoom(order)) {
    return null;
  }

  const picture = pictures.get(last.key)?.picture ?? null;
  const { columns, rows } = picture ?? { columns: 0, rows: 0 };
  const isFitting = columns <= order.room.columns && rows <= order.room.rows;

  return isFitting ? picture : null;
};

/** Draws the pictures that are asked for, one after another, as long as the session goes on. */
export const drawPictures = async ($: EngineInterface) => {
  for await (const { key, order } of queue.take()) {
    try {
      await $.clock.sleep(0);
      await finish($, order, key);
    } catch (error) {
      $.ui.log(`Stopped at a picture: ${String(error)}`, { to: "debug" });
    }
  }
};

/**
 * Gives the picture of a diagram, or `null` while there is none or when it stays text.
 *
 * A new one is drawn once the text is on the screen, and after those that were asked for
 * earlier. The place is then drawn again. The same diagram can be in two places.
 *
 * Each new size of the window asks for another picture. Only the last one that a spot asked
 * for is drawn, because each holds up the other mods. Until then, the spot keeps the one
 * that it has, if that still fits.
 */
export const findPicture = ({ index, place }: Spot, order: Order) => {
  const spot = `${index} ${place}`;
  const key = JSON.stringify(order);
  const result = pictures.get(key);

  if (result !== undefined) {
    wishes.delete(spot);
    shown.add(spot, { key, name: nameWithoutRoom(order) });

    return result.picture;
  }

  if (wishes.get(spot)?.key !== key) {
    wishes.set(spot, { key, place });
    queue.add({ key, order });
  }

  return findEarlier(spot, order);
};
