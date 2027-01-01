import type { Page } from "@playwright/test";

type Bytes = Uint8Array<ArrayBuffer>;

const WIDTH_AT = 16;
const HEIGHT_AT = 20;

const markPixels = async (
  pictures: Readonly<Record<"before" | "now", Bytes>>
) => {
  const read = async (picture: Bytes) => {
    const bitmap = await createImageBitmap(new Blob([picture]));
    const { height, width } = bitmap;
    const canvas = new OffscreenCanvas(width, height);
    const context = canvas.getContext("2d");

    if (context === null) {
      throw new Error("The browser can't read a picture.");
    }

    context.drawImage(bitmap, 0, 0);
    const { data } = context.getImageData(0, 0, width, height);

    return { canvas, context, data, pixels: new Uint32Array(data.buffer) };
  };

  const [before, now] = await Promise.all([
    read(pictures.before),
    read(pictures.now),
  ]);

  const { canvas, context } = now;
  const { height, width } = canvas;
  const area = { bottom: 0, left: width, right: 0, top: height };
  let count = 0;
  let step = 0;

  context.fillStyle = "rgb(255 255 255 / 80%)";
  context.fillRect(0, 0, width, height);
  context.fillStyle = "#ff2d95";
  context.strokeStyle = "#ff2d95";

  for (const [pixel, color] of now.pixels.entries()) {
    if (color !== before.pixels[pixel]) {
      const x = pixel % width;
      const y = Math.floor(pixel / width);
      const first = 4 * pixel;

      for (const part of [first, first + 1, first + 2]) {
        const change = (now.data[part] ?? 0) - (before.data[part] ?? 0);
        step = Math.max(step, Math.abs(change));
      }

      count += 1;
      area.bottom = Math.max(area.bottom, y);
      area.left = Math.min(area.left, x);
      area.right = Math.max(area.right, x);
      area.top = Math.min(area.top, y);
      context.fillRect(x, y, 1, 1);
    }
  }

  const { bottom, left, right, top } = area;
  context.lineWidth = 4;
  context.strokeRect(left - 10, top - 10, right - left + 21, bottom - top + 21);
  const marked = await canvas.convertToBlob();

  return {
    area,
    count,
    step,
    marked: new Uint8Array(await marked.arrayBuffer()),
  };
};

const readSize = (picture: Buffer) =>
  `${picture.readUInt32BE(WIDTH_AT)} × ${picture.readUInt32BE(HEIGHT_AT)}`;

/**
 * Finds what differs between two pictures, however little it is. Null when every pixel is
 * the same. The files can differ even then, because another version of the browser can pack
 * the same picture in another way.
 *
 * `marked` is a pale copy of the new picture. The pixels that differ are pink in it, with a
 * frame around all of them, because a few pixels are easy to miss. There is none when the
 * pictures don't have the same size.
 */
export const measureChange = async (
  page: Page,
  before: Buffer,
  now: Buffer
) => {
  if (readSize(before) !== readSize(now)) {
    return {
      marked: null,
      words: `It was ${readSize(before)} pixels, and is ${readSize(now)} now.`,
    };
  }

  const { area, count, marked, step } = await page.evaluate(markPixels, {
    before: Uint8Array.from(before),
    now: Uint8Array.from(now),
  });

  const { bottom, left, right, top } = area;

  return count === 0
    ? null
    : {
        marked: Buffer.from(marked),
        words: `${count} pixels differ, by at most ${step} of 255, between ${left},${top} and ${right},${bottom}.`,
      };
};
