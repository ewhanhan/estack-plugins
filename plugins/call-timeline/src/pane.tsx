import type { Elements, RenderElement } from "claude-code";

import type { Filter } from "../plugin/types/index.d.ts";
import { FILTERS } from "./calls.ts";
import { measureExpanded, measureGrid } from "./grid.ts";
import { fitLayout } from "./layout.ts";
import type { Layout } from "./layout.ts";
import type { DetailParts } from "./pane-blocks.tsx";
import {
  CALLER_INDENT_COLUMNS,
  CallCard,
  CallRow,
  CARD_ROWS,
  EDGE_COLUMNS,
  ExpandedCall,
  INDENT_COLUMNS,
} from "./pane-call.tsx";
import type { CallProps } from "./pane-call.tsx";
import { CALLER_ROWS } from "./pane-caller.tsx";
import { Header } from "./pane-header.tsx";
import { CallList } from "./pane-list.tsx";
import type { CallListProps } from "./pane-list.tsx";

const FRAME_WIDTH = 1;
const HEADER_ROWS = 2;
const MORE_ROWS = 1;
const SCROLLBAR_COLUMNS = 1;

const COLLAPSED_CALLS: Readonly<
  Record<Layout, (props: CallProps) => RenderElement>
> = { cards: CallCard, rows: CallRow };

export type TimelineProps = Pick<
  CallListProps,
  "calls" | "expanded" | "onReveal" | "onToggle"
> & {
  readonly columns: number;
  readonly filter: Filter;
  /** The layout that the person chose. A low terminal pane shows rows all the same. */
  readonly layout: Layout;
  readonly now: number;
  readonly onFilter: (filter: Filter) => Promise<void>;
  readonly parts: DetailParts & Pick<Elements["terminal"], "Button" | "Select">;
  readonly rows: number;
};

/**
 * All that the pane shows in a terminal: the filter and the totals, which stay in place,
 * above the calls, which scroll.
 */
export const Timeline = ({
  calls,
  columns,
  expanded,
  filter,
  layout,
  now,
  onFilter,
  onReveal,
  onToggle,
  parts,
  rows,
}: TimelineProps) => {
  const { Box, Text } = parts;
  const { none, test } = FILTERS[filter];
  const shown = calls.filter(test);
  const textColumns = Math.max(1, columns - SCROLLBAR_COLUMNS - EDGE_COLUMNS);
  const grid = measureGrid(shown, textColumns, now);
  const hasSubagents = shown.some(({ agent }) => agent !== null);

  const shownLayout = fitLayout(layout, {
    cardRows: hasSubagents ? CALLER_ROWS + CARD_ROWS : CARD_ROWS,
    listRows: rows - HEADER_ROWS - MORE_ROWS,
  });

  const CollapsedCall = COLLAPSED_CALLS[shownLayout];

  return (
    <Box flexDirection="column" width={columns}>
      <Box paddingLeft={INDENT_COLUMNS}>
        <Header
          calls={calls}
          filter={filter}
          now={now}
          onFilter={onFilter}
          parts={parts}
        />
      </Box>
      <Text color="subtle" maxLines={1}>
        {"─".repeat(columns)}
      </Text>
      <Box
        flexDirection="column"
        overflowY="scroll"
        paddingRight={SCROLLBAR_COLUMNS}
      >
        {shown.length === 0 ? (
          <Box paddingLeft={INDENT_COLUMNS}>
            <Text dimColor>{none}</Text>
          </Box>
        ) : (
          <CallList
            callerIndent={CALLER_INDENT_COLUMNS}
            calls={shown}
            drawCall={({ details, ...listed }) =>
              details === null ? (
                <CollapsedCall
                  {...listed}
                  grid={grid}
                  now={now}
                  parts={parts}
                />
              ) : (
                <ExpandedCall
                  {...listed}
                  {...details}
                  grid={measureExpanded(listed.call, grid, now)}
                  now={now}
                  parts={parts}
                />
              )
            }
            expanded={expanded}
            gap={0}
            onReveal={onReveal}
            onToggle={onToggle}
            parts={parts}
          />
        )}
      </Box>
    </Box>
  );
};

/** The timeline in a frame, for where nothing around it has one. */
export const FramedTimeline = ({
  columns,
  parts,
  rows,
  ...rest
}: TimelineProps) => {
  const { Box } = parts;

  return (
    <Box
      borderColor="subtle"
      borderStyle="round"
      flexDirection="column"
      width={columns}
    >
      <Timeline
        {...rest}
        columns={Math.max(1, columns - 2 * FRAME_WIDTH)}
        parts={parts}
        rows={rows - 2 * FRAME_WIDTH}
      />
    </Box>
  );
};
