import type { TextProps } from "claude-code";

import type { Row, Suggestion } from "../plugin/types/index.d.ts";
import {
  CARD_COLUMNS,
  CARD_ROWS,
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

/** The room for the row, in columns and rows of the terminal. */
type Room = {
  readonly bodyColumns: number;
  readonly maxRows: number;
};

/**
 * Draws the suggestions in the terminal: as cards side by side, each with its
 * name as a button above its full prompt. Minimized, only the names stay, in the
 * top line, where the buttons that minimize and dismiss keep their place. A
 * prompt that is the same as its name isn't repeated.
 *
 * A row that is taller than its room scrolls, and a number key works only while
 * its button is in view. So the cards never wrap: a terminal that is too narrow
 * or too short for them gets the suggestions as a list. There the top line and
 * each name take one line, and the prompts share the lines that are left. A
 * prompt that needs more ends in "…", or is left out when there is no line for
 * it. The prompts are Texts there, because a Markdown can't be cut to a number
 * of lines. In a card, a prompt that is too long scrolls instead, which keeps the
 * names in view.
 *
 * The buttons are plain, as in `1: name`, because the terminal doesn't show the
 * key of any other kind. A name is cut off or wraps only inside a Box, which also
 * puts a space before the button. The texts are moved in by the same space, so
 * that everything lines up. The icon has a Box of its own that keeps its width, so
 * that a long name is cut off or wraps beside it. In a card, the prompt starts
 * under the name, not under the icon, to line up with a name that wraps. `dimColor` on a button doesn't
 * reach a text in a Box, so the dim labels have it themselves.
 */
export const drawTerminalRow = (
  { Box, Button, Markdown, Text }: Parts,
  { bodyColumns, maxRows }: Room,
  { isExpanded, suggestions }: Row,
  { dismiss, pick, toggle }: Actions
) => {
  const promptCount = suggestions.filter(hasFullPrompt).length;
  const hasMore = promptCount > 0;
  const isOpen = isExpanded && hasMore;

  const hasRoomForCards =
    bodyColumns >= suggestions.length * (CARD_COLUMNS + 1) &&
    maxRows > CARD_ROWS;

  const promptLines = Math.floor(
    (maxRows - 1 - suggestions.length) / promptCount
  );

  const toggleProps = toggleButton(isExpanded, toggle);

  const heading = (
    <Box minWidth={0} paddingLeft={1}>
      <Text {...oneLine}>
        <Text color="claude">✻</Text> <Text dimColor>Suggested next</Text>
      </Text>
    </Box>
  );

  const drawName = (
    suggestion: Suggestion,
    index: number,
    style: TextProps
  ) => {
    const { color, icon } = KIND_ICONS[suggestion.kind];

    return (
      <Button {...pickButton(suggestion, index, pick)} plain>
        <Box columnGap={1}>
          <Box flexShrink={0}>
            <Text color={color}>{icon}</Text>
          </Box>
          <Text {...style}>{suggestion.name}</Text>
        </Box>
      </Button>
    );
  };

  const topLine = (
    <Box
      alignItems="center"
      columnGap={2}
      flexWrap={isOpen ? "nowrap" : "wrap"}
      minWidth={0}
    >
      {isOpen
        ? heading
        : suggestions.map((suggestion, index) =>
            drawName(suggestion, index, oneLine)
          )}
      <Box columnGap={2} flexGrow={1} flexShrink={0} justifyContent="flex-end">
        {hasMore ? (
          <Button {...toggleProps} plain>
            <Box>
              <Text {...oneLine} dimColor>
                {`${isExpanded ? "▴" : "▾"} ${toggleProps.label}`}
              </Text>
            </Box>
          </Button>
        ) : null}
        <Button {...dismissButton(dismiss)} plain>
          <Box>
            <Text {...oneLine} dimColor>
              ✕ Dismiss
            </Text>
          </Box>
        </Button>
      </Box>
    </Box>
  );

  const cards = (
    <Box flexWrap="wrap" gap={1}>
      {suggestions.map((suggestion, index) => (
        <Box {...cardFrame} key={`card-${index}`}>
          <Box minWidth={0} paddingRight={1}>
            {drawName(suggestion, index, { ...cardName, weight: "semibold" })}
          </Box>
          {hasFullPrompt(suggestion) ? (
            <Box flexDirection="column" paddingLeft={6} paddingRight={1}>
              <Markdown dimColor text={suggestion.prompt} />
            </Box>
          ) : null}
        </Box>
      ))}
    </Box>
  );

  const list = (
    <Box flexDirection="column">
      {suggestions.map((suggestion, index) => (
        <Box flexDirection="column" key={`item-${index}`} minWidth={0}>
          {drawName(suggestion, index, {
            ...oneLine,
            ...cardName,
            weight: "semibold",
          })}
          {hasFullPrompt(suggestion) && promptLines > 0 ? (
            <Box paddingLeft={4} paddingRight={1}>
              <Text dimColor maxLines={promptLines}>
                {suggestion.prompt}
              </Text>
            </Box>
          ) : null}
        </Box>
      ))}
    </Box>
  );

  return (
    <Box flexDirection="column" minWidth={0}>
      {topLine}
      {isOpen && hasRoomForCards ? cards : null}
      {isOpen && !hasRoomForCards ? list : null}
    </Box>
  );
};
