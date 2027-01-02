import { memberOf, read } from "claude-code";
import type { EngineInterface } from "claude-code";

import { createCache } from "./cache.ts";
import type { Mode } from "./colors.ts";
import { drawText } from "./mermaid.ts";
import type { TextDrawing } from "./mermaid.ts";
import { MOST_BYTES } from "./picture-size.ts";
import type { Room } from "./picture-size.ts";
import { pictureSupport, testPictures } from "./picture-support.ts";
import { findPicture } from "./pictures.ts";
import type { Picture } from "./pictures.ts";
import { redraws } from "./redraws.ts";
import { colorMode, readCell } from "./terminal.ts";

/** What is drawn in the place of a Mermaid block. A text can have the test picture beside it. */
export type Diagram =
  | {
      readonly alt: string;
      readonly kind: "picture";
      readonly picture: Picture;
    }
  | {
      readonly isTest: boolean;
      readonly kind: "text";
      readonly mode: Mode;
      readonly rows: Extract<TextDrawing, { kind: "text" }>["rows"];
    };

/** How a Mermaid block is drawn. One that is `source` stays as it is. */
export type View = Diagram | { readonly kind: "source" };

type Request = {
  readonly diagrams: readonly {
    readonly room: Room;
    readonly source: string;
  }[];
  readonly place: string;
  readonly showPictures: boolean;
};

const MOST_TEXTS = 100;
const CONTROL_CHARACTER = /[^\P{Cc}\n]/u;

const texts = createCache<TextDrawing>(MOST_TEXTS, () => 1);

const readText = async (source: string, columns: number) => {
  const key = `${columns} ${source}`;
  const known = texts.get(key);

  if (known !== undefined) {
    return known;
  }

  const drawing = await drawText(source, columns);
  texts.add(key, drawing);

  return drawing;
};

const getFitting = (drawing: TextDrawing, columns: number) =>
  drawing.kind === "text" &&
  drawing.columns <= columns &&
  !CONTROL_CHARACTER.test(drawing.text)
    ? drawing
    : null;

const readDiagram = async ({ room, source }: Request["diagrams"][number]) => {
  const drawing = await readText(source, room.columns);

  return {
    fitting: getFitting(drawing, room.columns),
    isDrawable: drawing.kind !== "invalid" && drawing.kind !== "empty",
    room,
    source,
  };
};

const addTest = (views: readonly View[]) => {
  const first = views.findIndex(({ kind }) => kind === "text");

  return {
    isTestBelow: first === -1,
    views: views.map((view, index) =>
      view.kind === "text"
        ? ({ ...view, isTest: index === first } satisfies View)
        : view
    ),
  };
};

/**
 * Chooses how to draw each diagram of one drawing: as a picture, as text until there is one
 * or when there can't be one, and not at all when it isn't valid, has nothing in it, or its
 * text is too wide.
 *
 * Claude Code wraps a text that is too wide, which takes it apart, and refuses one with a
 * control character. `place` is the `requestId` of the drawing.
 *
 * The pictures of a drawing share one limit. One test picture is enough for it, and it can
 * have no more, because of the key of that picture. The test picture is beside the first
 * text, or below the whole drawing when that has no text.
 */
export const viewDiagrams = async (
  $: EngineInterface,
  { diagrams, place, showPictures }: Request
) => {
  const found = await Promise.all(diagrams.map(readDiagram));
  const mode = await read($, colorMode);

  const views = found.map(({ fitting }) =>
    fitting === null
      ? ({ kind: "source" } satisfies View)
      : ({
          mode,
          isTest: false,
          kind: "text",
          rows: fitting.rows,
        } satisfies View)
  );

  const withoutTest = { isTestBelow: false, views };

  if (!showPictures || !found.some(({ isDrawable }) => isDrawable)) {
    return withoutTest;
  }

  await read($, memberOf(redraws, { requestId: place }));

  if (!(await read($, pictureSupport))) {
    return testPictures(place) ? addTest(views) : withoutTest;
  }

  const bytes = Math.floor(MOST_BYTES / diagrams.length);
  const cell = await readCell($);

  const withPictures = found.map(
    ({ fitting, isDrawable, room, source }, index) => {
      const picture = isDrawable
        ? findPicture({ index, place }, { bytes, cell, mode, room, source })
        : null;

      return picture === null
        ? views[index]
        : ({
            alt: fitting?.text ?? "A Mermaid diagram",
            kind: "picture",
            picture,
          } satisfies View);
    }
  );

  return { isTestBelow: false, views: withPictures };
};
