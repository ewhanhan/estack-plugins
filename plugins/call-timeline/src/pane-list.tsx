import type { Elements, RenderElement } from "claude-code";

import type { Call } from "../plugin/types/index.d.ts";
import type { Block } from "./blocks.ts";
import { changesCaller } from "./calls.ts";
import { measureExpanded } from "./grid.ts";
import type { Grid } from "./grid.ts";
import type { Layout } from "./layout.ts";
import type { DetailParts } from "./pane-blocks.tsx";
import {
  CALLER_INDENT_COLUMNS,
  CallCard,
  CallRow,
  ExpandedCall,
} from "./pane-call.tsx";
import type { CallProps } from "./pane-call.tsx";
import { Caller } from "./pane-caller.tsx";
import { entryKey } from "./pane-keys.ts";
import type { Destination } from "./reveal.ts";

const COLLAPSED_CALLS: Readonly<
  Record<Layout, (props: CallProps) => RenderElement>
> = { cards: CallCard, rows: CallRow };

export type CallListProps = {
  readonly calls: readonly Call[];
  /** The call that is expanded, with what it shows and where its button goes. */
  readonly expanded: {
    readonly blocks: readonly Block[];
    readonly destination: Destination;
    readonly id: string;
  } | null;
  readonly grid: Grid;
  readonly layout: Layout;
  readonly now: number;
  /** Goes where the button of the expanded call leads. */
  readonly onReveal: (call: Call, destination: Destination) => Promise<void>;
  /** Expands the call, or collapses it. */
  readonly onToggle: (call: Call) => Promise<void>;
  readonly parts: DetailParts & Pick<Elements["terminal"], "Button">;
};

/**
 * The calls, oldest first. The keyboard starts at the newest.
 *
 * Where someone else makes the calls from there on, a line says who. An expanded call
 * of a subagent always has that line, because the list scrolls to it, and the line
 * above the calls before it can be out of view.
 */
export const CallList = ({
  calls,
  expanded,
  grid,
  layout,
  now,
  onReveal,
  onToggle,
  parts,
}: CallListProps) => {
  const { Box } = parts;
  const CollapsedCall = COLLAPSED_CALLS[layout];

  return (
    <Box flexDirection="column">
      {calls.map((call, index) => {
        const isExpanded = call.id === expanded?.id;

        const hasCaller =
          changesCaller(call, calls[index - 1]) ||
          (isExpanded && call.agent !== null);

        const shared = {
          call,
          now,
          parts,
          hasAutoFocus: call === calls.at(-1),
          onToggle: async () => {
            await onToggle(call);
          },
        };

        return (
          <Box flexDirection="column" key={entryKey(call.id, isExpanded)}>
            {hasCaller ? (
              <Box paddingLeft={CALLER_INDENT_COLUMNS}>
                <Caller
                  agent={call.agent}
                  parts={parts}
                  wrap={isExpanded ? "wrap" : "truncate-end"}
                />
              </Box>
            ) : null}
            {isExpanded ? (
              <ExpandedCall
                {...shared}
                blocks={expanded.blocks}
                destination={expanded.destination}
                grid={measureExpanded(call, grid, now)}
                onReveal={async () => {
                  await onReveal(call, expanded.destination);
                }}
              />
            ) : (
              <CollapsedCall {...shared} grid={grid} />
            )}
          </Box>
        );
      })}
    </Box>
  );
};
