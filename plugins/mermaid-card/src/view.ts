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
export type View =
  | Diagram
  | { readonly isTest: boolean; readonly kind: "source" };

type Request = {
  readonly count: number;
  readonly index: number;
  readonly place: string;
  readonly room: Room;
  readonly showPictures: boolean;
  readonly source: string;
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

/**
 * Chooses how to draw a diagram: as a picture, as text until there is one or when there
 * can't be one, and not at all when it isn't valid, has nothing in it, or its text is too
 * wide.
 *
 * Claude Code wraps a text that is too wide, which takes it apart, and refuses one with a
 * control character. `place` is the `requestId` of a drawing, and `count` says how many
 * diagrams it has, because their pictures share one limit.
 */
export const viewDiagram = async (
  $: EngineInterface,
  { count, index, place, room, showPictures, source }: Request
) => {
  const drawing = await readText(source, room.columns);

  if (drawing.kind === "invalid" || drawing.kind === "empty") {
    return { isTest: false, kind: "source" } satisfies View;
  }

  const fitting = getFitting(drawing, room.columns);
  const mode = await read($, colorMode);

  const viewWithoutPicture = (isTest: boolean) =>
    fitting === null
      ? ({ isTest, kind: "source" } satisfies View)
      : ({ isTest, mode, kind: "text", rows: fitting.rows } satisfies View);

  if (!showPictures) {
    return viewWithoutPicture(false);
  }

  await read($, memberOf(redraws, { requestId: place }));

  if (!(await read($, pictureSupport))) {
    return viewWithoutPicture(testPictures(place));
  }

  const picture = findPicture(
    { index, place },
    {
      bytes: Math.floor(MOST_BYTES / count),
      cell: await readCell($),
      mode,
      room,
      source,
    }
  );

  return picture === null
    ? viewWithoutPicture(false)
    : ({
        alt: fitting?.text ?? "A Mermaid diagram",
        kind: "picture",
        picture,
      } satisfies View);
};
