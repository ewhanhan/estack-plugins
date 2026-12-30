import type {
  ButtonProps,
  CodeProps,
  Elements,
  RenderChildren,
  RenderNode,
  RenderPropsOf,
} from "claude-code";

import type { Line } from "./split-commands.ts";

/** Claude Code hands over its elements anew for each drawing. */
type WithElements = {
  readonly elements: Pick<
    Elements["terminal"],
    "Box" | "Button" | "Code" | "Text"
  >;
};

type Block = Pick<RenderPropsOf["CodeBlock"], "language" | "source">;

type CardProps = WithElements &
  Pick<Block, "language"> & {
    readonly action: RenderNode;
    readonly children?: RenderChildren;
  };

type SourceProps = WithElements & Block & Required<Pick<CodeProps, "wrap">>;

type CommandProps = WithElements &
  Block & {
    readonly action: RenderNode;
    readonly id: string;
  };

type CopyButtonProps = WithElements &
  Pick<ButtonProps, "onPress"> & {
    readonly id: string;
    readonly label: string;
  };

const REPLY_INDENT = 2;
const BORDER = 1;
const PADDING = 2;
const COPIED = " ✓ copied ";

/** The columns of a card, and of the reply around it, that hold no code. */
export const CARD_COLUMNS = REPLY_INDENT + 2 * (BORDER + PADDING);

/**
 * A frame with the language and an action in its top edge.
 *
 * The edge is a line of its own, moved down onto the border. It isn't an absolute
 * Box, because Claude Code draws those on the first visible line when the card
 * scrolls off the top. The reversed column draws the edge last, and so over the
 * border. The language and the action each have a space on both sides, which cuts
 * the border and lines them up with the code.
 *
 * The action has a key, so that it lights up only when the pointer is on it.
 */
export const Card = ({
  action,
  children,
  elements: { Box, Text },
  language,
}: CardProps) => (
  <Box flexDirection="column-reverse" key="card">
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
      <Text dimColor>{` ${language || "code"} `}</Text>
      <Box key="action">{action}</Box>
    </Box>
  </Box>
);

/** Code. Each empty line gets a space, because `Code` draws nothing for it. */
export const Source = ({
  elements: { Code },
  language,
  source,
  wrap,
}: SourceProps) => (
  <Code
    language={language}
    source={source.replaceAll(/^$/gmu, " ")}
    wrap={wrap}
  />
);

/**
 * A command with an action at its right. The action always has the width of the
 * "copied" label, so that a long command doesn't wrap anew after a press. Its last
 * space reaches into the padding, which lines it up with the one in the edge.
 */
export const Command = ({
  action,
  elements,
  id,
  language,
  source,
}: CommandProps) => {
  const { Box } = elements;

  return (
    <Box columnGap={1} justifyContent="space-between" key={id}>
      <Box flexShrink={1}>
        <Source
          elements={elements}
          language={language}
          source={source}
          wrap="wrap"
        />
      </Box>
      <Box
        flexShrink={0}
        justifyContent="flex-end"
        marginRight={-1}
        minWidth={COPIED.length}
      >
        {action}
      </Box>
    </Box>
  );
};

/** A comment or an empty line, which needs a space to take up its line. */
export const Note = ({
  elements: { Text },
  text,
}: WithElements & Pick<Line, "text">) => <Text dimColor>{text || " "}</Text>;

/** Claude Code fills the whole label under the pointer, with its outer spaces. */
export const CopyButton = ({
  elements: { Button },
  id,
  label,
  onPress,
}: CopyButtonProps) => (
  <Button
    dimColor
    hover={{ color: "suggestion", dimColor: false }}
    key={id}
    label={` ⧉ ${label} `}
    onPress={onPress}
    plain
  />
);

/** Takes the place of a pressed button, and is filled as the button was. */
export const CopiedLabel = ({ elements: { Text } }: WithElements) => (
  <Text color="success" inverse>
    {COPIED}
  </Text>
);
