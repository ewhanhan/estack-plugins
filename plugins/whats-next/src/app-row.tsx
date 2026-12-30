import type { TextProps } from "claude-code";

import type { Row, Suggestion } from "../plugin/types/index.d.ts";
import {
  cardFrame,
  cardName,
  dismissButton,
  hasFullPrompt,
  KIND_ICONS,
  oneLine,
  pickButton,
  toggleButton,
} from "./row-parts.ts";
import type { Actions, Parts } from "./row-parts.ts";

/**
 * Draws the suggestions in the desktop app, in VS Code and on phones: as cards
 * side by side, each with its name as a button above its full prompt. Minimized,
 * only the names stay, in the top line. A prompt that is the same as its name
 * isn't repeated. Cards that don't fit beside each other wrap.
 *
 * The buttons are the app's own, in the frame that the app draws around the row.
 * The desktop app puts the dismiss button in the corner of that frame only when
 * everything else is in one Box beside it. It also moves what is above and below
 * a row of buttons 4px closer to it, which the larger `rowGap` and `paddingTop`
 * make up for. A long name ends in "…" there only with `minWidth` on the Boxes
 * around it. The icon is a Text in the button, because with a Box or an Svg in it,
 * VS Code and phones draw the label alone.
 */
export const drawAppRow = (
  { Box, Button, Markdown, Text }: Parts,
  { isExpanded, suggestions }: Row,
  { dismiss, pick, toggle }: Actions
) => {
  const hasMore = suggestions.some(hasFullPrompt);
  const hasCards = isExpanded && hasMore;
  const toggleProps = toggleButton(isExpanded, toggle);

  const drawName = (
    suggestion: Suggestion,
    index: number,
    style: TextProps = {}
  ) => {
    const { color, icon } = KIND_ICONS[suggestion.kind];

    return (
      <Button {...pickButton(suggestion, index, pick)}>
        <Text {...oneLine}>
          <Text color={color}>{icon}</Text>{" "}
          <Text {...style}>{suggestion.name}</Text>
        </Text>
      </Button>
    );
  };

  const heading = (
    <Box>
      <Text size="footnote">
        <Text color="claude">✻</Text> <Text dimColor>Suggested next</Text>
      </Text>
    </Box>
  );

  const topLine = (
    <Box
      alignItems="center"
      columnGap="xs"
      flexWrap="wrap"
      minWidth={0}
      rowGap="md"
    >
      {hasCards
        ? heading
        : suggestions.map((suggestion, index) => drawName(suggestion, index))}
      {hasMore ? (
        <Box columnGap="xs" flexGrow={1} justifyContent="flex-end">
          <Button {...toggleProps}>
            <Text {...oneLine}>{toggleProps.label}</Text>
          </Button>
        </Box>
      ) : null}
    </Box>
  );

  const cards = (
    <Box flexWrap="wrap" gap="xs">
      {suggestions.map((suggestion, index) => (
        <Box
          {...cardFrame}
          key={`card-${index}`}
          paddingBottom="md"
          paddingTop="lg"
          paddingX="md"
          rowGap="sm"
        >
          <Box minWidth={0}>{drawName(suggestion, index, cardName)}</Box>
          {hasFullPrompt(suggestion) ? (
            <Box flexDirection="column">
              <Markdown text={suggestion.prompt} />
            </Box>
          ) : null}
        </Box>
      ))}
    </Box>
  );

  return (
    <Box columnGap="lg">
      <Box flexDirection="column" flexGrow={1} minWidth={0} rowGap="sm">
        {topLine}
        {hasCards ? cards : null}
      </Box>
      <Button {...dismissButton(dismiss)}>
        <Text {...oneLine}>Dismiss</Text>
      </Button>
    </Box>
  );
};
