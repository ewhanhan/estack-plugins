import type {
  ButtonProps,
  Elements,
  RenderChildren,
  RenderNode,
} from "claude-code";

import { colorText } from "./colors.ts";
import { TEST_PICTURE } from "./picture-support.ts";
import type { Diagram } from "./view.ts";

/** Claude Code hands over its elements anew for each drawing. */
export type WithElements = {
  readonly elements: Pick<
    Elements["terminal"],
    "Box" | "Button" | "Image" | "Text"
  >;
};

type CardProps = WithElements & {
  readonly action: RenderNode;
  readonly children: RenderChildren;
  readonly id: string;
};

type CopyButtonProps = WithElements &
  Pick<ButtonProps, "onPress"> & { readonly id: string };

type TextDiagramProps = WithElements &
  Pick<Extract<Diagram, { kind: "text" }>, "isTest" | "mode" | "rows">;

type PictureDiagramProps = WithElements &
  Pick<Extract<Diagram, { kind: "picture" }>, "alt" | "picture">;

type WithTestProps = WithElements & { readonly children: RenderChildren };

const BORDER = 1;
const PADDING = 2;

/** The column at the right of a diagram, which is free for the test picture. */
export const FREE_COLUMNS = 1;

/** The columns of a card that hold no diagram. */
export const CARD_COLUMNS = 2 * (BORDER + PADDING);

/** The rows of a card that hold no diagram. */
export const CARD_ROWS = 2 * BORDER;

/**
 * A frame with a name and an action in its top edge, which looks like one of Code card.
 *
 * The edge is a line of its own, moved down onto the border. It isn't an absolute
 * Box, because Claude Code draws those on the first visible line when the card
 * scrolls off the top. The reversed column draws the edge last, and so over the
 * border.
 */
export const Card = ({
  action,
  children,
  elements: { Box, Text },
  id,
}: CardProps) => (
  <Box flexDirection="column-reverse" key={`card-${id}`}>
    <Box
      borderColor="promptBorder"
      borderDimColor
      borderStyle="round"
      flexDirection="column"
      hover={{ borderColor: "suggestion", borderDimColor: false }}
      paddingX={PADDING}
    >
      {children}
    </Box>
    <Box justifyContent="space-between" marginBottom={-1} paddingX={PADDING}>
      <Text dimColor>{" mermaid "}</Text>
      {action}
    </Box>
  </Box>
);

/** A copy button. Its Box has a key, so that it lights up only when the pointer is on it. */
export const CopyButton = ({
  elements: { Box, Button },
  id,
  onPress,
}: CopyButtonProps) => (
  <Box key={`action-${id}`}>
    <Button
      dimColor
      hover={{ color: "suggestion", dimColor: false }}
      key={id}
      label=" ⧉ "
      onPress={onPress}
      plain
    />
  </Box>
);

/** What is in the place of a copy button for a moment after a press. */
export const CopiedMark = ({ elements: { Text } }: WithElements) => (
  <Text color="success" inverse>
    {" ✓ "}
  </Text>
);

/**
 * A diagram as text, in its colors.
 *
 * The test picture is in the free column at its right. Outside fullscreen, what has left the
 * window stays as it was drawn first, so this picture must not be over anything.
 */
export const TextDiagram = ({
  elements: { Box, Image, Text },
  isTest,
  mode,
  rows,
}: TextDiagramProps) => (
  <Box>
    <Text>
      {colorText(rows, mode).map(({ look, text }) => (
        <Text {...look}>{text}</Text>
      ))}
    </Text>
    {isTest && <Image {...TEST_PICTURE} />}
  </Box>
);

/** A diagram as a picture. A screen reader and a saved conversation get its text. */
export const PictureDiagram = ({
  alt,
  elements: { Box, Image },
  picture,
}: PictureDiagramProps) => (
  <Box>
    <Image alt={alt} {...picture} />
  </Box>
);

/** Puts the test picture in a line of its own, under what isn't drawn by this mod. */
export const WithTest = ({
  children,
  elements: { Box, Image },
}: WithTestProps) => (
  <Box flexDirection="column">
    {children}
    <Image {...TEST_PICTURE} />
  </Box>
);
