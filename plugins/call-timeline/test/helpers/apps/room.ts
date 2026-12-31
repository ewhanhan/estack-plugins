import type { Browser, Locator, Page } from "@playwright/test";

import type { Drawing, Mode, View } from "../../../plugin/test/views.ts";

/** The pane as an app draws it, in a page that is ready for a picture. */
export type Drawn = {
  /** Where in the page the pane is. */
  readonly clip: {
    readonly height: number;
    readonly width: number;
    readonly x: number;
    readonly y: number;
  };
  readonly page: Page;
  /** What is wrong that can be measured. More can come as long as the page is open. */
  readonly problems: readonly string[];
};

export type DrawOptions = {
  /** A folder for what the app has to find on the disk. */
  readonly folder: string;
  readonly mode: Mode;
};

/** Draws the pane as one of the apps does. */
export type Draw = (
  browser: Browser,
  drawing: Drawing,
  options: DrawOptions
) => Promise<Drawn>;

/** The pane in an app that a browser shows. */
export type Opened = {
  /** What went wrong in the code of the app so far. */
  readonly errors: string[];
  readonly page: Page;
  readonly pane: Locator;
};

type Room = Pick<View, "columns" | "placement" | "rows">;

const describeRoom = ({ columns, placement, rows }: Room) =>
  `${columns} columns and ${rows} rows, ${placement}`;

/**
 * Checks that an app gives the pane the room that it was drawn for. If not, the picture
 * would show something that nobody gets to see. The `errors` of the page come first,
 * because a page without some of its files also gives the pane another room.
 */
export const checkRoom = (
  view: View,
  given: Partial<Room>,
  errors: readonly string[] = []
) => {
  const wanted = describeRoom(view);
  const got = describeRoom({ ...view, ...given });

  if (wanted !== got) {
    throw new Error(
      [
        ...errors,
        `In a window that is ${view.window.width} wide, ${view.app} gives the pane ${got}. But plugin/test/views.ts says ${wanted}.`,
      ].join("\n")
    );
  }
};
