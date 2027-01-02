/* oxlint-disable no-bitwise -- The checksum of a PNG is defined in bits. */
import { Zlib } from "fflate";

/** The pixels of a picture, each with its red, green, blue and alpha. */
export type Pixels = {
  readonly data: Uint8Array;
  readonly height: number;
  readonly width: number;
};

const SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const POLYNOMIAL = 0xed_b8_83_20;
const BYTES_PER_PIXEL = 4;
const RGBA_WITH_8_BITS = [8, 6, 0, 0, 0];
const FASTEST = 1;
const PIECE = 256 * 1024;

const CHECKSUMS = Uint32Array.from({ length: 256 }, (_, byte) => {
  let value = byte;

  for (let bit = 0; bit < 8; bit += 1) {
    value = (value >>> 1) ^ (value & 1 ? POLYNOMIAL : 0);
  }

  return value;
});

const getChecksum = (bytes: Uint8Array) => {
  let value = ~0;

  for (const byte of bytes) {
    value = (value >>> 8) ^ (CHECKSUMS[(value ^ byte) & 0xff] ?? 0);
  }

  return ~value >>> 0;
};

const join = (parts: readonly Uint8Array[]) => {
  const size = parts.reduce((sum, { length }) => sum + length, 0);
  const whole = new Uint8Array(size);
  let place = 0;

  for (const part of parts) {
    whole.set(part, place);
    place += part.length;
  }

  return whole;
};

const writeNumber = (value: number) => {
  const bytes = new Uint8Array(4);
  new DataView(bytes.buffer).setUint32(0, value);

  return bytes;
};

const writeChunk = (name: string, ...data: readonly Uint8Array[]) => {
  const named = join([new TextEncoder().encode(name), ...data]);

  return [
    writeNumber(named.length - name.length),
    named,
    writeNumber(getChecksum(named)),
  ];
};

const readRows = ({ data, width }: Pixels, from: number, to: number) => {
  const size = width * BYTES_PER_PIXEL;
  const rows = new Uint8Array((size + 1) * (to - from));

  for (let row = from; row < to; row += 1) {
    const pixels = data.subarray(row * size, (row + 1) * size);
    rows.set(pixels, (row - from) * (size + 1) + 1);
  }

  return rows;
};

/**
 * Makes a PNG in pieces of about 20 ms, and waits with `rest` after each of them.
 *
 * All mods share one thread, so a long piece of work holds up the others. The PNG that
 * resvg can make is such a piece. It takes twice as long as this one, and is larger.
 *
 * Each row starts with a zero, which says that it has no filter.
 */
export const writePng = async (pixels: Pixels, rest: () => Promise<void>) => {
  const { height, width } = pixels;
  const packed: Uint8Array[] = [];

  const zlib = new Zlib({ level: FASTEST }, (part) => {
    packed.push(part);
  });

  const step = Math.max(1, Math.floor(PIECE / (width * BYTES_PER_PIXEL)));

  for (let row = 0; row < height; row += step) {
    const end = Math.min(height, row + step);
    zlib.push(readRows(pixels, row, end), end === height);
    // oxlint-disable-next-line no-await-in-loop -- The other mods get their turn here.
    await rest();
  }

  return join([
    Uint8Array.from(SIGNATURE),
    ...writeChunk(
      "IHDR",
      writeNumber(width),
      writeNumber(height),
      Uint8Array.from(RGBA_WITH_8_BITS)
    ),
    ...writeChunk("IDAT", ...packed),
    ...writeChunk("IEND"),
  ]);
};
