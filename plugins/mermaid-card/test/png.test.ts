import { promisify } from "node:util";
import { crc32, inflate } from "node:zlib";

import { describe, expect, it } from "vite-plus/test";

import { writePng } from "../src/png.ts";

const createPixels = (width: number, height: number) => ({
  height,
  width,
  data: Uint8Array.from(
    { length: width * height * 4 },
    (_, place) => (place * 7) % 256
  ),
});

const readChunks = (png: Uint8Array) => {
  const view = Buffer.from(png);
  const chunks: { data: Buffer; isIntact: boolean; name: string }[] = [];
  let place = 8;

  while (place < view.length) {
    const size = view.readUInt32BE(place);
    const named = view.subarray(place + 4, place + 8 + size);

    chunks.push({
      data: named.subarray(4),
      isIntact: crc32(named) === view.readUInt32BE(place + 8 + size),
      name: named.toString("latin1", 0, 4),
    });
    place += size + 12;
  }

  return chunks;
};

describe(writePng, () => {
  it("keeps each pixel", async () => {
    const pixels = createPixels(300, 500);
    let rests = 0;

    const png = await writePng(pixels, async () => {
      rests += 1;
      await Promise.resolve();
    });

    const [header, body, end] = readChunks(png);
    const rows = await promisify(inflate)(body?.data ?? "");
    const size = pixels.width * 4 + 1;

    const data = Buffer.concat(
      Array.from({ length: pixels.height }, (_, row) =>
        rows.subarray(row * size + 1, (row + 1) * size)
      )
    );

    expect([header, body, end].map((chunk) => chunk?.name)).toStrictEqual([
      "IHDR",
      "IDAT",
      "IEND",
    ]);
    expect(
      [header, body, end].every((chunk) => chunk?.isIntact === true)
    ).toBeTruthy();
    expect(data.equals(pixels.data)).toBeTruthy();
    expect(rests).toBeGreaterThan(1);
  });
});
