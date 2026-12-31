import type { BoxProps, RenderSurface } from "claude-code";

import type { Suggestion } from "../plugin/types/index.d.ts";
import { drawClickLayer } from "./card-click.tsx";
import {
  dismissButton,
  hasFullPrompt,
  oneLine,
  pickButton,
  toggleButton,
  underlineOnHover,
} from "./row-parts.ts";
import type { Actions, Content, FilledContent, Parts } from "./row-parts.ts";

type AppSurface = Exclude<RenderSurface, "terminal">;

type Look = {
  readonly heading: BoxProps;
  readonly isQuiet: boolean;
  readonly prompt: BoxProps;
  readonly row: BoxProps;
  readonly rows: BoxProps;
};

const LOOKS: Readonly<Record<AppSurface, Look>> = {
  desktop: {
    heading: { paddingLeft: "md" },
    isQuiet: false,
    prompt: { marginLeft: "lg", paddingLeft: "xs" },
    row: {
      borderColor: "#0000",
      borderStyle: "round",
      paddingLeft: 0,
      paddingRight: "md",
      paddingY: "sm",
    },
    rows: {},
  },
  mobile: {
    heading: {},
    isQuiet: false,
    prompt: { paddingLeft: "xs" },
    row: {},
    rows: { paddingTop: "md", rowGap: "md" },
  },
  vscode: {
    heading: {},
    isQuiet: true,
    prompt: { flexDirection: "column" },
    row: {
      borderColor: "promptBorder",
      borderStyle: "round",
      paddingX: 1.25,
      paddingY: 0.3,
    },
    rows: { paddingTop: 0.3, rowGap: 0.35 },
  },
};

const grayOnHover = { hover: { backgroundColor: "#80808020" } } as const;

const nameLine = { ...oneLine, size: "body" } as const;

const quietButton = <Props extends { readonly hotkey: string }>({
  hotkey: _hotkey,
  ...props
}: Props) => ({ ...props, plain: true }) as const;

const drawDismiss = (
  { Button, Text }: Pick<Parts, "Button" | "Text">,
  { isQuiet }: Look,
  dismiss: Actions["dismiss"]
) => {
  const props = dismissButton(dismiss);

  return (
    <Button {...(isQuiet ? quietButton(props) : props)} dimColor>
      <Text {...oneLine}>Dismiss</Text>
    </Button>
  );
};

const drawWaiting = (
  parts: Parts,
  look: Look,
  { loading }: Extract<Content, { readonly state: "waiting" }>,
  dismiss: Actions["dismiss"]
) => {
  const { Box } = parts;

  return (
    <Box columnGap="lg" flexWrap="nowrap">
      <Box flexDirection="column" flexGrow={1} minWidth={0} rowGap="sm">
        <Box
          alignItems="center"
          columnGap="xs"
          flexWrap="wrap"
          minWidth={0}
          rowGap="md"
        >
          <Box {...look.heading}>{loading}</Box>
        </Box>
      </Box>
      {drawDismiss(parts, look, dismiss)}
    </Box>
  );
};

const drawSuggestions = (
  parts: Parts,
  look: Look,
  content: FilledContent,
  { dismiss, pick, toggle }: Actions
) => {
  const { Box, Button, Client, Text } = parts;
  const { row, state } = content;
  const { isExpanded, suggestions } = row;
  const hasMore = suggestions.some(hasFullPrompt);
  const hasRows = isExpanded && hasMore;
  const rowHover = Client === null ? {} : grayOnHover;
  const nameHover = hasRows && Client === null ? underlineOnHover : {};
  const toggleProps = toggleButton(isExpanded, toggle);
  const dismissing = drawDismiss(parts, look, dismiss);

  const drawName = (suggestion: Suggestion, index: number) => {
    const props = pickButton(suggestion, index, pick);

    return (
      <Button {...(look.isQuiet && hasRows ? quietButton(props) : props)} plain>
        <Text {...nameLine} {...nameHover}>
          {suggestion.name}
        </Text>
      </Button>
    );
  };

  const heading = (
    <Box {...look.heading}>
      {state === "refreshing" ? (
        content.loading
      ) : (
        <Text size="footnote">
          <Text color="claude">✻</Text> <Text dimColor>Suggested next</Text>
        </Text>
      )}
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
      {hasRows
        ? null
        : suggestions.map((suggestion, index) => drawName(suggestion, index))}
      {hasRows || state === "refreshing" ? heading : null}
      {hasMore || look.isQuiet ? (
        <Box columnGap="xs" flexGrow={1} justifyContent="flex-end">
          {hasMore ? (
            <Button
              {...(look.isQuiet ? quietButton(toggleProps) : toggleProps)}
              dimColor
              plain
            >
              <Text {...oneLine}>{toggleProps.label}</Text>
            </Button>
          ) : null}
          {look.isQuiet ? dismissing : null}
        </Box>
      ) : null}
    </Box>
  );

  const rows = (
    <Box {...look.rows} flexDirection="column">
      {suggestions.map((suggestion, index) => (
        <Box
          {...look.row}
          {...rowHover}
          flexDirection="column"
          key={`row-${index}`}
          minWidth={0}
        >
          <Box minWidth={0}>{drawName(suggestion, index)}</Box>
          {hasFullPrompt(suggestion) ? (
            <Box {...look.prompt}>
              <Text dimColor size="footnote">
                {suggestion.prompt}
              </Text>
            </Box>
          ) : null}
          {drawClickLayer(parts, index)}
        </Box>
      ))}
    </Box>
  );

  const column = (
    <Box flexDirection="column" flexGrow={1} minWidth={0} rowGap="xs">
      {topLine}
      {hasRows ? rows : null}
    </Box>
  );

  return look.isQuiet ? (
    column
  ) : (
    <Box columnGap="lg" flexWrap="nowrap">
      {column}
      {dismissing}
    </Box>
  );
};

/**
 * Draws the suggestions in the desktop app, in VS Code and on phones: one below
 * the other, each with its name as a button above its full prompt. Minimized,
 * only the names stay, in the top line. A prompt that is the same as its name
 * isn't repeated.
 *
 * It follows the look of the desktop app's own questions, where the key comes
 * first, then the answer, with a smaller gray text below. The buttons are plain,
 * because that app puts the key of any other kind after the name. The prompt is a
 * Text, because a Markdown has no `size`. So it is shown as written, which is also
 * how it gets into the prompt box.
 *
 * In the desktop app, the prompt starts where the name does, after the key, and
 * the heading starts where the keys do. On phones, the name starts further left.
 *
 * In VS Code, each suggestion has a frame, spaced like the options of the
 * extension's own questions. A step name is a whole line there, so the spacing is
 * in parts of one. The frame names its color, because the old look of the
 * extension has none for it. A plain Button is quiet text there only without a key,
 * which VS Code has no use for. Minimized, the names stay buttons, because quiet
 * ones don't line up on a second line. The prompt is in a column, because VS Code
 * breaks a long path or link only there, which would run through the frame.
 *
 * A row turns gray under the mouse where a click anywhere on it works. The border
 * around it can't be seen: the desktop app rounds the corners only of a Box that
 * has one. The gray lets the ground through, which keeps the text readable in
 * every theme. The app's own gray for borders gets too dark for that when the
 * person asks for more contrast.
 *
 * The desktop app puts the dismiss button in the corner of the frame around the
 * row only when everything else is in one Box beside it. In VS Code, that would
 * keep the space below the button empty, so there it ends the top line. A long name
 * ends in "…" in the desktop app only with `minWidth` on the Boxes around it.
 * VS Code wraps Boxes beside each other unless told not to.
 *
 * While new ones are asked for, the loading line takes the place of the heading,
 * or stands after the names when they are alone. Before the first ones, that line
 * and the button that dismisses are all there is.
 */
export const drawAppRow = (
  parts: Parts,
  surface: AppSurface,
  content: Content,
  actions: Actions
) => {
  const look = LOOKS[surface];

  return content.state === "waiting"
    ? drawWaiting(parts, look, content, actions.dismiss)
    : drawSuggestions(parts, look, content, actions);
};
