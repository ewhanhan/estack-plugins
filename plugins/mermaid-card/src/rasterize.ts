import { initWasm, Resvg } from "@resvg/resvg-wasm";
import type { ResvgRenderOptions } from "@resvg/resvg-wasm";
import type { EngineInterface } from "claude-code";

import { readLetters } from "./font.ts";
import type { Plan, Size } from "./picture-size.ts";
import type { Pixels } from "./png.ts";

type Drawing = {
  readonly background: string | undefined;
  readonly svg: string;
};

const FONT = "Arimo";
const OPAQUE = 255;
const PIECE = 256 * 1024;
const NOT_ASCII = /\P{ASCII}/gu;
const VIEW_BOX = /(?<=^<svg\b[^>]* viewBox=")[^"]*(?=")/u;

const readFont = async ($: EngineInterface, name: string) => {
  const { base64 } = await $.fs.read(`${$.plugin.root}/hooks/lib/${name}`, {
    as: "bytes",
  });

  return Uint8Array.fromBase64(base64);
};

const loadTools = async ($: EngineInterface) => {
  const [module, regular, bold] = await Promise.all([
    $.wasm.compile("./lib/resvg.wasm"),
    readFont($, "arimo.ttf"),
    readFont($, "arimo-bold.ttf"),
  ]);

  await initWasm(module);

  return {
    fontBuffers: [regular, bold],
    letters: readLetters(regular).intersection(readLetters(bold)),
  };
};

let tools: ReturnType<typeof loadTools> | null = null;

const widen = (svg: string, view: Size) =>
  svg.replace(VIEW_BOX, (box) => {
    const [x = 0, y = 0, width = 0, height = 0] = box.split(" ").map(Number);

    return [
      x - (view.width - width) / 2,
      y - (view.height - height) / 2,
      view.width,
      view.height,
    ].join(" ");
  });

const separateAlpha = (pixels: Uint8Array) => {
  const values = new Uint8ClampedArray(
    pixels.buffer,
    pixels.byteOffset,
    pixels.length
  );

  for (let place = 3; place < values.length; place += 4) {
    const alpha = values[place] ?? 0;

    if (alpha > 0 && alpha < OPAQUE) {
      for (let color = place - 3; color < place; color += 1) {
        values[color] = ((values[color] ?? 0) * OPAQUE) / alpha;
      }
    }
  }
};

const draw = async (
  $: EngineInterface,
  svg: string,
  options: ResvgRenderOptions
) => {
  const drawing = new Resvg(svg, options);

  try {
    await $.clock.sleep(0);
    const image = drawing.render();
    const { height, pixels, width } = image;
    image.free();

    return { height, width, data: pixels } satisfies Pixels;
  } finally {
    drawing.free();
  }
};

/**
 * Turns an SVG into pixels. No other file knows resvg, so that it can be replaced.
 *
 * It gives `null` when the font lacks a letter, such as an emoji. resvg would leave that
 * out, and say nothing.
 *
 * resvg gives colors that are multiplied by their alpha. An `Image` and a PNG have them as
 * they are. Without that step, all that is half transparent would be too dark.
 *
 * resvg keeps the memory of a drawing until `free`. JavaScript doesn't see that memory, so
 * it would let it grow.
 *
 * The other mods get their turn between the steps. Only resvg's own two can't be split.
 */
export const rasterize = async (
  $: EngineInterface,
  { background, svg }: Drawing,
  { view, width }: Pick<Plan, "view" | "width">
) => {
  tools ??= loadTools($);
  const { fontBuffers, letters } = await tools;
  const special = svg.match(NOT_ASCII) ?? [];

  if (!special.every((letter) => letters.has(letter.codePointAt(0) ?? 0))) {
    return null;
  }

  const pixels = await draw($, widen(svg, view), {
    fitTo: { mode: "width", value: width },
    font: {
      fontBuffers,
      defaultFontFamily: FONT,
      monospaceFamily: FONT,
      sansSerifFamily: FONT,
      serifFamily: FONT,
    },
    ...(background !== undefined && { background }),
  });

  for (let place = 0; place < pixels.data.length; place += PIECE) {
    separateAlpha(pixels.data.subarray(place, place + PIECE));
    // oxlint-disable-next-line no-await-in-loop -- The other mods get their turn here.
    await $.clock.sleep(0);
  }

  return pixels;
};
