import type { ElementTable, Space } from "claude-code";

import type { Phase } from "../plugin/types/index.d.ts";
import type { AppGrid } from "./app-grid.ts";
import { AppSummary, describeCall } from "./app-summary.tsx";
import type { Block } from "./blocks.ts";
import type { Layout } from "./layout.ts";
import { MARKS } from "./marks.ts";
import { Detail } from "./pane-blocks.tsx";
import type { DetailParts } from "./pane-blocks.tsx";
import { CallButton, labelConversation } from "./pane-button.tsx";
import { CONVERSATION } from "./pane-keys.ts";
import type { ExpandedListedCall, ListedCall } from "./pane-list.tsx";

const EDGES_COLUMNS = 4;
const HUNK_START = /^@@ -\d+(?:,\d+)? \+\d+(?:,\d+)? @@/mu;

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

const writeOutputAsCode = (block: Block) =>
  block.kind === "output"
    ? ({
        kind: "code",
        language: HUNK_START.test(block.text) ? "diff" : "log",
        source: block.text,
      } satisfies Block)
    : block;

type ExpandedAppCallProps = AppCallProps &
  ExpandedListedCall & {
    readonly columns: number;
    readonly parts: DetailParts;
  };

/**
 * A call with what it did below it. Only its first lines and the button at its end can
 * be pressed, because a button can hold boxes and text, but no code.
 *
 * Output is drawn as code too, because the desktop app gives code a button to copy it,
 * and colors. For most output, the language of log files fits best.
 *
 * The desktop app pads a box with an edge, unless the box says how much. Here that is
 * nothing, so that the button reaches the edge.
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
  ...button
}: ExpandedAppCallProps) => {
  const { Box, Button } = parts;
  const detailColumns = Math.max(1, columns - EDGES_COLUMNS);

  return (
    <Box
      {...readEdge(call.phase)}
      flexDirection="column"
      marginY={APP_LAYOUTS[layout].expandedMargin}
      padding={0}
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
      <Box
        flexDirection="column"
        paddingBottom="md"
        paddingX={APP_INDENT}
        rowGap={1}
      >
        {blocks.map((block) => (
          <Detail
            block={writeOutputAsCode(block)}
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
