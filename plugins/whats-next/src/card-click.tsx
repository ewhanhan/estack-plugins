import type { Row } from "../plugin/types/index.d.ts";
import type { Parts } from "./row-parts.ts";

const LAYER_KEY = "click-";
const MORE_THAN_ANY_CARD = 1000;

const layerKey = (index: number) => `${LAYER_KEY}${index}`;

/**
 * Makes a whole card clickable, or a whole row in an app, as the last child of its
 * Box: a layer that can't be seen lies over the rest of it, its name included. It
 * can't be a Button instead: Claude Code refuses a Markdown in one, and the desktop
 * app puts the key of such a Button in its corner. Without a `Client` there is no
 * layer, and only the name can be clicked.
 *
 * The desktop app makes a `Client` as tall as its Box only when that Box has a
 * height in lines. Otherwise it is one line tall. A card's height isn't known
 * here, so the inner Box asks for more than any card has, and the outer one, which
 * is as tall as the card, shrinks it to fit. The `Client` can't ask for that much
 * itself, because it doesn't shrink. It would reach past the card, and letting go
 * below the card would still count as a click.
 *
 * The path is the one in the build, as for the spinner.
 */
export const drawClickLayer = (
  { Box, Client }: Pick<Parts, "Box" | "Client">,
  index: number
) =>
  Client === null ? null : (
    <Box
      bottom={0}
      flexDirection="column"
      left={0}
      position="absolute"
      right={0}
      top={0}
    >
      <Box flexDirection="column" height={MORE_THAN_ANY_CARD}>
        <Client flexGrow={1} key={layerKey(index)} module="./click-layer.js" />
      </Box>
    </Box>
  );

/** Whether a `Client` with this key is a click layer, and not the spinner. */
export const isClickLayer = (key: string) => key.startsWith(LAYER_KEY);

/** The suggestion whose layer has this key, unless it is no longer there. */
export const findClicked = (suggestions: Row["suggestions"], key: string) =>
  suggestions.find((_suggestion, index) => layerKey(index) === key);
