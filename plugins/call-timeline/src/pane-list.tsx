import type { Elements, RenderElement } from "claude-code";

import type { Call } from "../plugin/types/index.d.ts";
import type { Block } from "./blocks.ts";
import type { Grid } from "./grid.ts";
import type { Layout } from "./layout.ts";
import type { DetailParts } from "./pane-blocks.tsx";
import { CallCard, CallRow, ExpandedCall } from "./pane-call.tsx";
import type { CallProps } from "./pane-call.tsx";

const COLLAPSED_CALLS: Readonly<
  Record<Layout, (props: CallProps) => RenderElement>
> = { cards: CallCard, rows: CallRow };

export type CallListProps = {
  readonly calls: readonly Call[];
  /** The call that is expanded, with what it shows. */
  readonly expanded: {
    readonly blocks: readonly Block[];
    readonly id: string;
  } | null;
  readonly grid: Grid;
  readonly layout: Layout;
  readonly now: number;
  /** Shows the call in the conversation. */
  readonly onReveal: (call: Call) => Promise<void>;
  /** Expands the call, or collapses it. */
  readonly onToggle: (call: Call) => Promise<void>;
  readonly parts: DetailParts & Pick<Elements["terminal"], "Button">;
};

/** The calls, oldest first. The keyboard starts at the newest. */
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
      {calls.map((call) => {
        const shared = {
          call,
          grid,
          now,
          parts,
          hasAutoFocus: call === calls.at(-1),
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
  );
};
