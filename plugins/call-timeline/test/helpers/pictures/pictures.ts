import { readFile } from "node:fs/promises";
import path from "node:path";

import type { Drawing } from "../../../plugin/test/views.ts";

// SAFETY: `test/helpers/pictures/draw.ts` writes the drawings there.
// oxlint-disable-next-line typescript/no-unsafe-type-assertion -- See above.
const drawings = JSON.parse(
  await readFile(
    path.join(import.meta.dirname, "../../out/visual/drawings.json"),
    "utf-8"
  )
) as Drawing[];

/** All the pictures to draw. Each has the name of the file that it is compared with. */
export const PICTURES = drawings.flatMap((drawing) => {
  const { layout, modes, name, view } = drawing;

  return modes.map((mode) => {
    const subject = `${name}, ${layout}, ${mode}`;
    const width = String(view.window.width);

    return {
      file: `${subject.replaceAll(/[ ,]+/gu, "-")}-${view.app}-${width}.png`,
      drawing,
      mode,
      subject,
      width,
    };
  });
});
