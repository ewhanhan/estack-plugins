import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { findPart, partSchema } from "@estack/mod-testing";
import type { RenderElement, RenderNode } from "claude-code";

import type { View } from "../../../plugin/test/views.ts";
import { entryKey } from "../../../src/pane-keys.ts";
import { hasDetails } from "./outline.ts";

const FOLDER = path.join(import.meta.dirname, "../../out/e2e/drawings");

/** What the pane shows in an app while a call is expanded. */
export type CallDrawing = {
  readonly id: string;
  readonly tree: RenderElement;
  readonly view: View;
};

const isElement = (node: RenderNode): node is RenderElement =>
  // oxlint-disable-next-line anti-slop/no-runtime-typeof -- That is what tells text from an element.
  typeof node !== "string";

const hasKey = (node: RenderNode, key: string) =>
  isElement(node) &&
  "props" in node &&
  "key" in node.props &&
  node.props.key === key;

const keepNear = (element: RenderElement, key: string): RenderElement => {
  if (!("children" in element) || element.children === undefined) {
    return element;
  }

  const { children } = element;
  const index = children.findIndex((child) => hasKey(child, key));

  return {
    ...element,
    children:
      index === -1
        ? children.map((child) =>
            isElement(child) ? keepNear(child, key) : child
          )
        : children.slice(Math.max(index - 1, 0), index + 2),
  };
};

type Place = { readonly id: string; readonly view: View };

const nameFile = ({ id, view: { app, window } }: Place) =>
  path.join(FOLDER, `${app}-${window.width}-${id}.json`);

/**
 * Stores what an app gets to draw while a call is expanded, for
 * `test/e2e/pictures.test.ts`. Of the list, it keeps only the call and the two beside it,
 * because the others are in every drawing.
 */
export const storeDrawing = async ({ tree, ...place }: CallDrawing) => {
  await mkdir(FOLDER, { recursive: true });
  const near = keepNear(tree, entryKey(place.id, true));
  await writeFile(nameFile(place), JSON.stringify(near, null, 2));
};

/**
 * Reads a drawing that `storeDrawing` has stored. One without the expanded call is an
 * error: everything has room in a picture where the call isn't.
 */
export const readDrawing = async (place: Place) => {
  const file = nameFile(place);

  // SAFETY: `storeDrawing` wrote the file.
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- See above.
  const tree = JSON.parse(await readFile(file, "utf-8")) as RenderElement;
  const entry = findPart(partSchema.parse(tree), entryKey(place.id, true));

  if (entry === undefined || !hasDetails(entry)) {
    throw new Error(
      `The pane was drawn without what ${place.id} shows when it's expanded. The drawing is in ${file}.`
    );
  }

  return tree;
};
