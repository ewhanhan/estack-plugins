import type { ElementTable, RenderSurface, Space } from "claude-code";

import type { Phase } from "../plugin/types/index.d.ts";
import { CELL_PIXELS, fitToApp } from "./app-blocks.ts";
import type { AppGrid } from "./app-grid.ts";
import { AppSummary, describeCall } from "./app-summary.tsx";
import type { Layout } from "./layout.ts";
import { MARKS } from "./marks.ts";
import { Detail } from "./pane-blocks.tsx";
import type { DetailParts } from "./pane-blocks.tsx";
import { CallButton, labelConversation } from "./pane-button.tsx";
import { CONVERSATION } from "./pane-keys.ts";
import type { ExpandedListedCall, ListedCall } from "./pane-list.tsx";

const EDGES_COLUMNS = 4;

/** How far the text of a call is from the left edge of the list. */
export const APP_INDENT = "md";

const readEdge = ({ kind }: Phase) => {
  const { color, isQuiet } = MARKS[kind];

  return {
    borderColor: isQuiet ? "promptBorder" : color,
    borderStyle: "round",
  };
};

/**
 * How each layout looks: the space between the calls, how much more of it an expanded
 * one has around it, and the edge and the padding of a collapsed one.
 *
 * VS Code draws only the text of a collapsed call, so there a gap between cards would be
 * an empty line between texts. The gap `sm` is none there, and some in the desktop app.
 */
export const APP_LAYOUTS: Readonly<
  Record<
    Layout,
    {
      readonly expandedMargin: number;
      readonly gap: Space;
      readonly hasEdge: boolean;
      readonly paddingY: Space;
    }
  >
> = {
  cards: { expandedMargin: 0, gap: "sm", hasEdge: true, paddingY: "sm" },
  rows: { expandedMargin: 1, gap: 0, hasEdge: false, paddingY: "xs" },
};

type AppCallProps = ListedCall & {
  readonly grid: AppGrid;
  readonly layout: Layout;
  readonly now: number;
  readonly parts: Pick<ElementTable, "Box" | "Button" | "Text">;
};

/** A call as a card or a row, which can be pressed anywhere. */
export const AppCall = ({
  call,
  grid,
  layout,
  now,
  parts,
  ...button
}: AppCallProps) => {
  const { Box } = parts;
  const { hasEdge, paddingY } = APP_LAYOUTS[layout];

  return (
    <CallButton
      {...button}
      call={call}
      isExpanded={false}
      label={describeCall(call, now)}
      parts={parts}
    >
      <Box
        {...(hasEdge && readEdge(call.phase))}
        flexDirection="column"
        paddingX={APP_INDENT}
        paddingY={paddingY}
      >
        <AppSummary
          call={call}
          grid={grid}
          isExpanded={false}
          now={now}
          parts={parts}
        />
      </Box>
    </CallButton>
  );
};

const readRoom = (surface: RenderSurface) =>
  surface === "vscode"
    ? ({
        card: { paddingX: 1, paddingY: 0.5 },
        details: { paddingLeft: APP_INDENT },
      } as const)
    : ({
        card: { padding: 0 },
        details: { paddingBottom: "md", paddingX: APP_INDENT },
      } as const);

type ExpandedAppCallProps = AppCallProps &
  ExpandedListedCall & {
    readonly columns: number;
    readonly parts: DetailParts;
    readonly surface: RenderSurface;
  };

/**
 * A call with what it did below it. Only its first lines and the button at its end can
 * be pressed, because a button can hold boxes and text, but no code.
 *
 * A cell of the desktop app is 8.4 by 20 pixels. It keeps the shape of a picture, so in
 * a box for other cells there would be empty space around it. VS Code draws none.
 *
 * The desktop app pads a box with an edge, unless the box says how much. Here that is
 * nothing, so that the button reaches the edge. VS Code draws only the text of the button,
 * without the space around it. So there the box has some, and what is below the button
 * needs less.
 */
export const ExpandedAppCall = ({
  blocks,
  call,
  columns,
  grid,
  layout,
  now,
  onOpen,
  otherConversation,
  parts,
  surface,
  ...button
}: ExpandedAppCallProps) => {
  const { Box, Button } = parts;
  const { card, details } = readRoom(surface);
  const detailColumns = Math.max(1, columns - EDGES_COLUMNS);

  return (
    <Box
      {...readEdge(call.phase)}
      {...card}
      flexDirection="column"
      marginY={APP_LAYOUTS[layout].expandedMargin}
    >
      <CallButton
        {...button}
        call={call}
        isExpanded
        label={describeCall(call, now)}
        parts={parts}
      >
        <Box flexDirection="column" paddingX={APP_INDENT} paddingY="sm">
          <AppSummary
            call={call}
            grid={grid}
            isExpanded
            now={now}
            parts={parts}
          />
        </Box>
      </CallButton>
      <Box {...details} flexDirection="column" rowGap={1}>
        {fitToApp(blocks, { surface, columns: detailColumns }).map((block) => (
          <Detail
            block={block}
            cellPixels={CELL_PIXELS}
            columns={detailColumns}
            parts={parts}
          />
        ))}
        {otherConversation === null ? null : (
          <Button
            key={CONVERSATION}
            onPress={async () => {
              await onOpen(otherConversation);
            }}
          >
            {labelConversation(otherConversation)}
          </Button>
        )}
      </Box>
    </Box>
  );
};
