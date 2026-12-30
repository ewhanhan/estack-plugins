import type { RenderPropsOf, TextProps } from "claude-code";

import type { Row, Suggestion } from "../plugin/types/index.d.ts";
import { drawClickLayer } from "./card-click.tsx";
import { measureMarkdown, measureText, shareLines } from "./lines.ts";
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
import type { Actions, Content, FilledContent, Parts } from "./row-parts.ts";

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

const measureCard = (suggestion: Suggestion, cardColumns: number) => {
  const textColumns = cardColumns - FRAME - PROMPT_INDENT.cards - PROMPT_END;
  const name = measureText(suggestion.name, textColumns);

  if (!hasFullPrompt(suggestion)) {
    return name;
  }

  const prompt = measureMarkdown(suggestion.prompt, textColumns);

  return {
    lines: name.lines + prompt.lines,
    splitsWord: name.splitsWord || prompt.splitsWord,
  };
};

const measureCards = (
  { bodyColumns, maxRows }: Room,
  suggestions: Row["suggestions"]
) => {
  const gaps = suggestions.length - 1;
  const share = (bodyColumns - gaps) / suggestions.length;
  const cardWidths = [Math.floor(share), Math.ceil(share)];

  const cards = suggestions.flatMap((suggestion) =>
    cardWidths.map((columns) => measureCard(suggestion, columns))
  );

  return {
    canFit:
      bodyColumns >= suggestions.length * (CARD_COLUMNS + 1) &&
      cards.every(({ lines }) => maxRows >= TOP_LINE + FRAME + lines),
    splitsWord: cards.some(({ splitsWord }) => splitsWord),
  };
};

const measureList = (
  { bodyColumns, maxRows }: Room,
  suggestions: Row["suggestions"]
) => {
  const textColumns = bodyColumns - PROMPT_INDENT.list - PROMPT_END;

  const needs = suggestions.map((suggestion) =>
    hasFullPrompt(suggestion)
      ? measureText(suggestion.prompt, textColumns).lines
      : 0
  );

  const free = maxRows - TOP_LINE - suggestions.length;
  const promptLines = shareLines(needs, free);

  return {
    cutsPrompt: needs.some((need, index) => need > (promptLines[index] ?? 0)),
    promptLines,
  };
};

const chooseLayout = (room: Room, { isExpanded, suggestions }: Row) => {
  if (!isExpanded || !suggestions.some(hasFullPrompt)) {
    return "names";
  }

  const { canFit, splitsWord } = measureCards(room, suggestions);

  if (!canFit) {
    return "list";
  }

  return splitsWord && !measureList(room, suggestions).cutsPrompt
    ? "list"
    : "cards";
};

const drawDismiss = (
  { Box, Button, Text }: Parts,
  dismiss: Actions["dismiss"]
) => (
  <Button {...dismissButton(dismiss)} plain>
    <Box>
      <Text {...oneLine} dimColor>
        ✕ Dismiss
      </Text>
    </Box>
  </Button>
);

const drawWaiting = (
  parts: Parts,
  { loading }: Extract<Content, { readonly state: "waiting" }>,
  dismiss: Actions["dismiss"]
) => {
  const { Box } = parts;

  return (
    <Box alignItems="center" columnGap={2} flexWrap="wrap" minWidth={0}>
      <Box minWidth={0} paddingLeft={1}>
        {loading}
      </Box>
      <Box flexGrow={1} flexShrink={0} justifyContent="flex-end">
        {drawDismiss(parts, dismiss)}
      </Box>
    </Box>
  );
};

const drawSuggestions = (
  parts: Parts,
  room: Room,
  content: FilledContent,
  { dismiss, pick, toggle }: Actions
) => {
  const { Box, Button, Markdown, Text } = parts;
  const { row, state } = content;
  const { isExpanded, suggestions } = row;
  const layout = chooseLayout(room, row);
  const toggleProps = toggleButton(isExpanded, toggle);

  const heading = (
    <Box minWidth={0} paddingLeft={1}>
      {state === "refreshing" ? (
        content.loading
      ) : (
        <Text {...oneLine}>
          <Text color="claude">✻</Text> <Text dimColor>Suggested next</Text>
        </Text>
      )}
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
        : null}
      {layout !== "names" || state === "refreshing" ? heading : null}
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
        {drawDismiss(parts, dismiss)}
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
          {drawClickLayer(parts, index)}
        </Box>
      ))}
    </Box>
  );

  const drawList = () => {
    const { promptLines } = measureList(room, suggestions);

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
              {drawClickLayer(parts, index)}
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

/**
 * Draws the suggestions in the terminal: as cards side by side, each with its
 * name as a button above its full prompt. Minimized, only the names stay, in the
 * top line, where the buttons that minimize and dismiss keep their place. A
 * prompt that is the same as its name isn't repeated.
 *
 * A click anywhere on a suggestion picks it, in cards and in a list, because each
 * has a layer over it that takes the clicks. The names alone need none, because
 * there the buttons are all there is to click.
 *
 * A row that is taller than its room scrolls, and a number key works only while
 * its button is in view. So the suggestions are in cards only when all of the
 * cards fit, with their full prompts. Otherwise they are in a list. There the top
 * line and each name take one line, and the prompts share the lines that are
 * left. A prompt that needs more ends in "…", or is left out when there is no
 * line for it. The prompts are Texts there, because a Markdown can't be cut to a
 * number of lines.
 *
 * Cards that fit can still split a word, such as a folder in a path. Then the
 * list is easier to read, so it is used instead, but only when it shows every
 * prompt in full. When the width can't be shared evenly, some cards are a column
 * wider than others, so each is measured at both widths.
 *
 * The buttons are plain, as in `1: name`, because the terminal doesn't show the
 * key of any other kind. A name is cut off or wraps only inside a Box, which also
 * puts a space before the button. The texts are moved in by the same space, so
 * that everything lines up. The icon has a Box of its own that keeps its width, so
 * that a long name is cut off or wraps beside it. In a card, the prompt starts
 * under the name, not under the icon, to line up with a name that wraps.
 * `dimColor` on a button doesn't reach a text in a Box, so the dim labels have it
 * themselves.
 *
 * While new ones are asked for, the loading line takes the place of the heading,
 * or stands after the names when they are alone. Before the first ones, that line
 * and the button that dismisses are all there is.
 */
export const drawTerminalRow = (
  parts: Parts,
  room: Room,
  content: Content,
  actions: Actions
) =>
  content.state === "waiting"
    ? drawWaiting(parts, content, actions.dismiss)
    : drawSuggestions(parts, room, content, actions);
