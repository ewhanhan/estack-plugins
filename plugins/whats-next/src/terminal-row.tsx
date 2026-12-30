import type { RenderPropsOf, TextProps } from "claude-code";

import type { Row, Suggestion } from "../plugin/types/index.d.ts";
import { countLines, countMarkdownLines, shareLines } from "./lines.ts";
import {
  CARD_COLUMNS,
  cardFrame,
  dismissButton,
  hasFullPrompt,
  KIND_ICONS,
  oneLine,
  pickButton,
  toggleButton,
  underlineOnHover,
} from "./row-parts.ts";
import type { Actions, Parts } from "./row-parts.ts";

/** The room for the row, in columns and rows of the terminal. */
type Room = Pick<RenderPropsOf["AbovePrompt"], "bodyColumns" | "maxRows">;

type Layout = "names" | "cards" | "list";

const NAME_STYLES: Readonly<Record<Layout, TextProps>> = {
  names: oneLine,
  cards: { ...underlineOnHover, weight: "semibold" },
  list: { ...oneLine, ...underlineOnHover, weight: "semibold" },
};

const TOP_LINE = 1;
const FRAME = 2;
const PROMPT_INDENT = { cards: 6, list: 4 } as const;
const PROMPT_END = 1;

const fitInCards = (
  { bodyColumns, maxRows }: Room,
  suggestions: Row["suggestions"]
) => {
  const gaps = suggestions.length - 1;
  const cardColumns = Math.floor((bodyColumns - gaps) / suggestions.length);
  const textColumns = cardColumns - FRAME - PROMPT_INDENT.cards - PROMPT_END;

  const textLines = suggestions.map((suggestion) => {
    const { name, prompt } = suggestion;
    const nameLines = countLines(name, textColumns);

    return hasFullPrompt(suggestion)
      ? nameLines + countMarkdownLines(prompt, textColumns)
      : nameLines;
  });

  return (
    bodyColumns >= suggestions.length * (CARD_COLUMNS + 1) &&
    maxRows >= TOP_LINE + FRAME + Math.max(...textLines)
  );
};

const chooseLayout = (room: Room, { isExpanded, suggestions }: Row) => {
  if (!isExpanded || !suggestions.some(hasFullPrompt)) {
    return "names";
  }

  return fitInCards(room, suggestions) ? "cards" : "list";
};

/**
 * Draws the suggestions in the terminal: as cards side by side, each with its
 * name as a button above its full prompt. Minimized, only the names stay, in the
 * top line, where the buttons that minimize and dismiss keep their place. A
 * prompt that is the same as its name isn't repeated.
 *
 * A row that is taller than its room scrolls, and a number key works only while
 * its button is in view. So the suggestions are in cards only when all of the
 * cards fit, with their full prompts. Otherwise they are in a list. There the top
 * line and each name take one line, and the prompts share the lines that are
 * left. A prompt that needs more ends in "…", or is left out when there is no
 * line for it. The prompts are Texts there, because a Markdown can't be cut to a
 * number of lines.
 *
 * The buttons are plain, as in `1: name`, because the terminal doesn't show the
 * key of any other kind. A name is cut off or wraps only inside a Box, which also
 * puts a space before the button. The texts are moved in by the same space, so
 * that everything lines up. The icon has a Box of its own that keeps its width, so
 * that a long name is cut off or wraps beside it. In a card, the prompt starts
 * under the name, not under the icon, to line up with a name that wraps.
 * `dimColor` on a button doesn't reach a text in a Box, so the dim labels have it
 * themselves.
 */
export const drawTerminalRow = (
  { Box, Button, Markdown, Text }: Parts,
  room: Room,
  row: Row,
  { dismiss, pick, toggle }: Actions
) => {
  const { isExpanded, suggestions } = row;
  const layout = chooseLayout(room, row);
  const toggleProps = toggleButton(isExpanded, toggle);

  const heading = (
    <Box minWidth={0} paddingLeft={1}>
      <Text {...oneLine}>
        <Text color="claude">✻</Text> <Text dimColor>Suggested next</Text>
      </Text>
    </Box>
  );

  const drawName = (suggestion: Suggestion, index: number) => {
    const { color, icon } = KIND_ICONS[suggestion.kind];

    return (
      <Button {...pickButton(suggestion, index, pick)} plain>
        <Box columnGap={1}>
          <Box flexShrink={0}>
            <Text color={color}>{icon}</Text>
          </Box>
          <Text {...NAME_STYLES[layout]}>{suggestion.name}</Text>
        </Box>
      </Button>
    );
  };

  const topLine = (
    <Box
      alignItems="center"
      columnGap={2}
      flexWrap={layout === "names" ? "wrap" : "nowrap"}
      minWidth={0}
    >
      {layout === "names"
        ? suggestions.map((suggestion, index) => drawName(suggestion, index))
        : heading}
      <Box columnGap={2} flexGrow={1} flexShrink={0} justifyContent="flex-end">
        {suggestions.some(hasFullPrompt) ? (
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

  const drawCards = () => (
    <Box flexWrap="wrap" gap={1}>
      {suggestions.map((suggestion, index) => (
        <Box {...cardFrame} key={`card-${index}`}>
          <Box minWidth={0} paddingRight={1}>
            {drawName(suggestion, index)}
          </Box>
          {hasFullPrompt(suggestion) ? (
            <Box
              flexDirection="column"
              paddingLeft={PROMPT_INDENT.cards}
              paddingRight={PROMPT_END}
            >
              <Markdown dimColor text={suggestion.prompt} />
            </Box>
          ) : null}
        </Box>
      ))}
    </Box>
  );

  const drawList = () => {
    const textColumns = room.bodyColumns - PROMPT_INDENT.list - PROMPT_END;

    const needs = suggestions.map((suggestion) =>
      hasFullPrompt(suggestion) ? countLines(suggestion.prompt, textColumns) : 0
    );

    const free = room.maxRows - TOP_LINE - suggestions.length;
    const promptLines = shareLines(needs, free);

    return (
      <Box flexDirection="column">
        {suggestions.map((suggestion, index) => {
          const maxLines = promptLines[index] ?? 0;

          return (
            <Box flexDirection="column" key={`item-${index}`} minWidth={0}>
              {drawName(suggestion, index)}
              {hasFullPrompt(suggestion) && maxLines > 0 ? (
                <Box paddingLeft={PROMPT_INDENT.list} paddingRight={PROMPT_END}>
                  <Text dimColor maxLines={maxLines}>
                    {suggestion.prompt}
                  </Text>
                </Box>
              ) : null}
            </Box>
          );
        })}
      </Box>
    );
  };

  return (
    <Box flexDirection="column" minWidth={0}>
      {topLine}
      {layout === "cards" ? drawCards() : null}
      {layout === "list" ? drawList() : null}
    </Box>
  );
};
