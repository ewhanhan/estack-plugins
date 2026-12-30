import type { Elements } from "claude-code";

import type { Filter } from "../plugin/types/index.d.ts";
import { FILTERS } from "./calls.ts";
import { measureGrid } from "./grid.ts";
import { fitLayout } from "./layout.ts";
import { CARD_ROWS, EDGE_COLUMNS, INDENT_COLUMNS } from "./pane-call.tsx";
import { CALLER_ROWS } from "./pane-caller.tsx";
import { Header } from "./pane-header.tsx";
import { CallList } from "./pane-list.tsx";
import type { CallListProps } from "./pane-list.tsx";

const FRAME_WIDTH = 1;
const HEADER_ROWS = 2;
const MORE_ROWS = 1;
const SCROLLBAR_COLUMNS = 1;

type TimelineProps = Pick<
  CallListProps,
  "calls" | "expanded" | "now" | "onReveal" | "onToggle"
> & {
  readonly columns: number;
  readonly filter: Filter;
  /** The layout that the person chose. A low pane shows rows all the same. */
  readonly layout: CallListProps["layout"];
  readonly onFilter: (filter: Filter) => Promise<void>;
  readonly parts: CallListProps["parts"] & Pick<Elements["terminal"], "Select">;
  readonly rows: number;
};

/**
 * All that the pane shows: the filter and the totals, which stay in place, above the
 * calls, which scroll.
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
            calls={shown}
            expanded={expanded}
            grid={grid}
            layout={shownLayout}
            now={now}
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
