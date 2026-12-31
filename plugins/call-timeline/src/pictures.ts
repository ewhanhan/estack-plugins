import type { Block } from "./blocks.ts";
import { writeNumber } from "./text.ts";

const KB = 1024;
const PNG_START = /^iVBORw0KGgoAAAANSUhEUg[\dA-Za-z+/]{10}/u;
const WIDTH_BYTE = 16;
const HEIGHT_BYTE = 20;
const PRINTED = /^data:image\/(?<type>[a-z]+)/iu;

/** The largest PNG file that Claude Code draws. */
export const MAX_PNG_BYTES = 2 * KB * KB;

/** How many characters of Base64 such a file has. */
export const MAX_PNG_LENGTH = Math.floor((MAX_PNG_BYTES * 4) / 3);

type Picture = {
  readonly base64: string;
  readonly bytes: number;
  /** The address of its file. Null when it has none. */
  readonly href: string | null;
  readonly name: string;
  /** How many pixels it has. Null when nobody knows. */
  readonly size: { readonly height: number; readonly width: number } | null;
};

const writeBytes = (bytes: number) => {
  const size = Math.ceil(bytes / KB);

  return size < KB ? `${writeNumber(size)} KB` : `${writeNumber(size / KB)} MB`;
};

/**
 * A picture. Terminals draw only PNG, so others are described in words. So is one that
 * isn't what it says it is, because one bad picture keeps the whole pane from being drawn.
 */
export const picture = ({ base64, bytes, href, name, size }: Picture) => {
  const facts = [
    ...(size === null ? [] : [`${size.width}×${size.height}`]),
    writeBytes(bytes),
  ].join(" · ");

  const drawing =
    size === null || !PNG_START.test(base64) || base64.length > MAX_PNG_LENGTH
      ? null
      : { ...size, alt: name, png: base64 };

  return {
    drawing,
    href,
    caption: drawing === null ? `${name} · ${facts}` : facts,
    kind: "image",
  } satisfies Block;
};

const readPngSize = (base64: string) => {
  const [start] = PNG_START.exec(base64) ?? [];

  if (start === undefined) {
    return null;
  }

  const bytes = Uint8Array.from(
    atob(start),
    (byte) => byte.codePointAt(0) ?? 0
  );

  const header = new DataView(bytes.buffer);
  const height = header.getUint32(HEIGHT_BYTE);
  const width = header.getUint32(WIDTH_BYTE);

  return height === 0 || width === 0 ? null : { height, width };
};

/**
 * Reads a picture that a command printed, which is a data URL. Null when it isn't one.
 *
 * Claude Code makes a large picture smaller before Claude gets it, and then this is
 * about the smaller one.
 */
export const readPrinted = (text: string) => {
  const [start = "", base64 = ""] = text.trim().split(",", 2);
  const type = PRINTED.exec(start)?.groups?.["type"];

  return type === undefined || !start.endsWith(";base64") || base64 === ""
    ? null
    : picture({
        base64,
        bytes: (base64.length * 3) / 4,
        href: null,
        name: `${type.toUpperCase()} picture`,
        size: readPngSize(base64),
      });
};
