/** The size of something, in pixels or in the units of a drawing. */
export type Size = { readonly height: number; readonly width: number };

/** What something takes up, or may take up, in cells. */
export type Room = { readonly columns: number; readonly rows: number };

type Limits = {
  readonly bytes: number;
  readonly cell: Size;
  readonly room: Room;
};

/** The pixels for one column, with which the letters of Mermaid are about as tall as a row. */
export const COLUMN = 8;

/** What all pictures of one drawing may take in Claude Code. */
export const MOST_BYTES = 2 * 1024 * 1024;

const MOST_CELLS = 255;
const LONGEST_SIDE = 2048;
const BYTES_PER_PIXEL = 4;
const MOST_PNG_PIXELS = 2_000_000;
const SMALLEST_SCALE = 0.5;
const SHARP = 2;
const SHARP_PNG = 1.5;
const BLURRY = 1.25;

const findDensity = (
  { height, width }: Size,
  sharp: number,
  mostPixels: number
) =>
  Math.min(
    sharp,
    Math.sqrt(mostPixels / (height * width)),
    LONGEST_SIDE / height,
    LONGEST_SIDE / width
  );

const fitWidth = (width: number, area: Size, mostPixels: number) => {
  let fitting = Math.max(1, Math.floor(width));

  while (
    fitting > 1 &&
    fitting * Math.ceil((fitting * area.height) / area.width) > mostPixels
  ) {
    fitting -= 1;
  }

  return fitting;
};

const countCells = (pixels: number, cell: number) =>
  Math.max(1, Math.ceil(Number((pixels / cell).toFixed(3))));

/**
 * Finds out how large to draw a picture, or gives `null` when nobody could read it.
 *
 * It is never larger than Mermaid draws it. The terminal stretches it over its cells, so it
 * has the shape of those, and `view` says how much of the drawing and around it that is.
 *
 * Many screens have two pixels where a terminal says it has one, so a sharp picture has
 * that many too. Raw pixels take the least time. When they would be blurry in `bytes`, the
 * picture is a PNG. That is a little less sharp, because resvg holds up the other mods for
 * as long as it draws: for up to a second and a half with two pixels for one.
 */
export const planPicture = (drawing: Size, { bytes, cell, room }: Limits) => {
  const row = (COLUMN * cell.height) / cell.width;

  const scale = Math.min(
    1,
    (Math.min(room.columns, MOST_CELLS) * COLUMN) / drawing.width,
    (Math.min(room.rows, MOST_CELLS) * row) / drawing.height
  );

  if (scale < SMALLEST_SCALE) {
    return null;
  }

  const columns = countCells(drawing.width * scale, COLUMN);
  const rows = countCells(drawing.height * scale, row);
  const shown = { height: rows * row, width: columns * COLUMN };
  const mostRaw = bytes / BYTES_PER_PIXEL;
  const sharp = Math.max(SHARP, cell.width / COLUMN);
  const rawDensity = findDensity(shown, sharp, mostRaw);
  const isRaw = rawDensity >= BLURRY;
  const mostPixels = isRaw ? mostRaw : MOST_PNG_PIXELS;

  const density = isRaw
    ? rawDensity
    : findDensity(shown, SHARP_PNG, MOST_PNG_PIXELS);

  return {
    columns,
    isRaw,
    rows,
    view: { height: shown.height / scale, width: shown.width / scale },
    width: fitWidth(shown.width * density, shown, mostPixels),
  };
};

/** How a picture is drawn. `width` is in pixels, and the height follows from `view`. */
export type Plan = NonNullable<ReturnType<typeof planPicture>>;
