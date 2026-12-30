import type { TextProps } from "claude-code";

import type { Row, Suggestion } from "../plugin/types/index.d.ts";
import {
  CARD_COLUMNS,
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

const quote = (text: string) => text.replaceAll(/^/gmu, "> ");

/**
 * Draws the suggestions in a terminal of that many columns: as cards side by
 * side, each with its name as a button above its full prompt. Minimized, only
 * the names stay, in the top line, where the buttons that minimize and dismiss
 * keep their place. A prompt that is the same as its name isn't repeated.
 *
 * A window that is too short for the row cuts off its end, and a number key
 * works only while its button is visible. So the cards never wrap: a terminal
 * that is too narrow for them keeps the names in the top line, and gets the
 * prompts as a numbered list under it.
 *
 * The buttons are plain, as in `1: name`, because the terminal doesn't show the
 * key of any other kind. A name is cut off or wraps only inside a Box, which also
 * puts a space before the button. The texts are moved in by the same space, so
 * that everything lines up. The icon has a Box of its own that keeps its width, so
 * that a long name is cut off or wraps beside it. `dimColor` on a button doesn't
 * reach a text in a Box, so the dim labels have it themselves.
 */
export const drawTerminalRow = (
  { Box, Button, Markdown, Text }: Parts,
  columns: number,
  { isExpanded, suggestions }: Row,
  { dismiss, pick, toggle }: Actions
) => {
  const hasMore = suggestions.some(hasFullPrompt);
  const isOpen = isExpanded && hasMore;
  const hasRoom = columns >= suggestions.length * (CARD_COLUMNS + 1);
  const hasCards = isOpen && hasRoom;
  const hasList = isOpen && !hasRoom;
  const toggleProps = toggleButton(isExpanded, toggle);

  const heading = (
    <Box paddingLeft={1}>
      <Text color="claude">{"✻ "}</Text>
      <Text dimColor size="footnote">
        Suggested next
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
    <Box alignItems="center" columnGap={2} flexWrap="wrap" minWidth={0}>
      {hasCards
        ? heading
        : suggestions.map((suggestion, index) =>
            drawName(suggestion, index, oneLine)
          )}
      <Box columnGap={2} flexGrow={1} justifyContent="flex-end">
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
            <Box flexDirection="column" paddingLeft={4} paddingRight={1}>
              <Markdown dimColor text={suggestion.prompt} />
            </Box>
          ) : null}
        </Box>
      ))}
    </Box>
  );

  const list = (
    <Box flexDirection="column" rowGap={1}>
      {suggestions.map((suggestion, index) =>
        hasFullPrompt(suggestion) ? (
          <Box columnGap={2} key={`prompt-${index}`} paddingLeft={1}>
            <Text dimColor>{String(index + 1)}</Text>
            <Box flexShrink={1} minWidth={0}>
              <Markdown dimColor text={quote(suggestion.prompt)} />
            </Box>
          </Box>
        ) : null
      )}
    </Box>
  );

  return (
    <Box flexDirection="column" minWidth={0}>
      {topLine}
      {hasCards ? cards : null}
      {hasList ? list : null}
    </Box>
  );
};
