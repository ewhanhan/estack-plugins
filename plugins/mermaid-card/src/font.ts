const TABLES = 12;
const TABLE_SIZE = 16;
const SEGMENTS = 14;
const LAST_LETTER = 0xff_ff;

const findTable = (font: DataView, name: string) => {
  const count = font.getUint16(4);

  for (let index = 0; index < count; index += 1) {
    const table = TABLES + index * TABLE_SIZE;

    const tag = String.fromCodePoint(
      ...[0, 1, 2, 3].map((place) => font.getUint8(table + place))
    );

    if (tag === name) {
      return font.getUint32(table + 8);
    }
  }

  throw new Error(`The font has no table "${name}".`);
};

/**
 * Lists the letters that a TrueType font has.
 *
 * The font has them in its table `cmap`, in segments. Arimo's is in format 4, which has
 * only letters up to U+FFFF.
 */
export const readLetters = (bytes: Uint8Array) => {
  const font = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const map = findTable(font, "cmap");
  const table = map + font.getUint32(map + 8);

  if (font.getUint16(table) !== 4) {
    throw new Error("The font doesn't list its letters in format 4.");
  }

  const size = font.getUint16(table + 6);
  const ends = table + SEGMENTS;
  const starts = ends + size + 2;
  const letters = new Set<number>();

  for (let segment = 0; segment < size; segment += 2) {
    const end = Math.min(font.getUint16(ends + segment), LAST_LETTER - 1);
    let letter = font.getUint16(starts + segment);

    while (letter <= end) {
      letters.add(letter);
      letter += 1;
    }
  }

  return letters;
};
