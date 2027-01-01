import { expect } from "@playwright/test";
import type { Browser, Locator, Page } from "@playwright/test";

import type { Drawing, Mode, View } from "../drawing.ts";
import type { Mod } from "../mod.ts";

const TIMEOUT = 10_000;

/** A drawing as an app shows it, in a page that is ready for a picture. */
export type Shown = {
  /** Which part of the page belongs in the picture. */
  readonly clip: {
    readonly height: number;
    readonly width: number;
    readonly x: number;
    readonly y: number;
  };
  readonly page: Page;
  /** What can be measured and is wrong. More can come as long as the page is open. */
  readonly problems: readonly string[];
  /** What the mod drew. */
  readonly site: Locator;
};

export type ShowOptions = Pick<Drawing, "tree" | "view"> & {
  /** A folder for what the app has to find on the disk. */
  readonly folder: string;
  readonly mod: Mod;
  readonly mode: Mode;
};

/** Shows a drawing as one of the apps does. */
export type Show = (browser: Browser, options: ShowOptions) => Promise<Shown>;

type Room = Pick<View, "columns" | "rows"> & {
  readonly placement?: View["placement"] | undefined;
};

const describeRoom = ({ columns, placement, rows }: Room) =>
  [`${columns} columns and ${rows} rows`, placement ?? []].flat().join(", ");

/**
 * Checks that an app gives a mod the room that it was drawn for. If not, the picture
 * would show something that nobody gets to see. The `errors` of the page come first,
 * because a page without some of its files also gives the mod another room.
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
        `In a window that is ${view.window.width} wide, ${view.app} gives the mod ${got}. But its view says ${wanted}.`,
      ].join("\n")
    );
  }
};

/**
 * Waits until an app gives a mod the room that it was drawn for. The desktop app and the
 * terminal first tell a mod that it has more room, and a moment later how much it really has.
 * If that isn't what the view says, this fails like `checkRoom`.
 */
export const waitForRoom = async (
  view: View,
  readRoom: () => Promise<Partial<Room>>,
  errors: readonly string[] = []
) => {
  await expect(async () => {
    checkRoom(view, await readRoom(), errors);
  }).toPass({ timeout: TIMEOUT });
};
