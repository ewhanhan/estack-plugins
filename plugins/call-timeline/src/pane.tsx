import type { Elements, RenderElement } from "claude-code";

import type { Call, Filter } from "../plugin/types/index.d.ts";
import type { Block } from "./blocks.ts";
import { FILTERS } from "./calls.ts";
import type { Layout } from "./layout.ts";
import type { DetailParts } from "./pane-blocks.tsx";
import {
  CallCard,
  CallRow,
  ExpandedCall,
  INDENT_COLUMNS,
  measureGrid,
} from "./pane-call.tsx";
import type { CallProps } from "./pane-call.tsx";
import { Header } from "./pane-header.tsx";

const FRAME_COLUMNS = 1;
const SCROLLBAR_COLUMNS = 1;

const COLLAPSED_CALLS: Readonly<
  Record<Layout, (props: CallProps) => RenderElement>
> = { cards: CallCard, rows: CallRow };

type TimelineProps = {
  readonly calls: readonly Call[];
  readonly columns: number;
  /** The call that is expanded, with what it shows. */
  readonly expanded: {
    readonly blocks: readonly Block[];
    readonly id: string;
  } | null;
  readonly filter: Filter;
  readonly layout: Layout;
  readonly now: number;
  readonly onFilter: (value: string) => Promise<void>;
  /** Shows the call in the conversation. */
  readonly onReveal: (call: Call) => Promise<void>;
  /** Expands the call, or collapses it. */
  readonly onToggle: (call: Call) => Promise<void>;
  readonly parts: DetailParts & Pick<Elements["terminal"], "Button" | "Select">;
};

/**
 * All that the pane shows, in a frame: the filter and the totals, which stay in
 * place, above the calls, which scroll.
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
}: TimelineProps) => {
  const { Box, Text } = parts;
  const { none, test } = FILTERS[filter];
  const shown = calls.filter(test);
  const innerColumns = Math.max(1, columns - 2 * FRAME_COLUMNS);
  const grid = measureGrid(shown, innerColumns - SCROLLBAR_COLUMNS, now);
  const CollapsedCall = COLLAPSED_CALLS[layout];

  return (
    <Box
      borderColor="subtle"
      borderStyle="round"
      flexDirection="column"
      width={columns}
    >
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
        {"─".repeat(innerColumns)}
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
        ) : null}
        {shown.map((call) => {
          const shared = {
            call,
            grid,
            now,
            parts,
            hasAutoFocus: call === shown.at(-1),
            onToggle: async () => {
              await onToggle(call);
            },
          };

          return call.id === expanded?.id ? (
            <ExpandedCall
              {...shared}
              blocks={expanded.blocks}
              onReveal={async () => {
                await onReveal(call);
              }}
            />
          ) : (
            <CollapsedCall {...shared} />
          );
        })}
      </Box>
    </Box>
  );
};
