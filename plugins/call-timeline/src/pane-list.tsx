import type { ElementTable, RenderElement, Space } from "claude-code";

import type { Call, Filter } from "../plugin/types/index.d.ts";
import type { Block } from "./blocks.ts";
import { changesCaller } from "./calls.ts";
import type { Layout } from "./layout.ts";
import type { DetailParts } from "./pane-blocks.tsx";
import { Caller } from "./pane-caller.tsx";
import { entryKey } from "./pane-keys.ts";
import type { Destination } from "./reveal.ts";

type Details = {
  readonly blocks: readonly Block[];
  /** Where the button of the call leads. */
  readonly destination: Destination;
};

/** A call in the list, and what the person can do with it. */
export type ListedCall = {
  readonly call: Call;
  /** Whether the keyboard starts here when the person goes to the pane. */
  readonly hasAutoFocus: boolean;
  readonly onToggle: () => Promise<void>;
};

/** An expanded call in the list, with what it shows and where its button leads. */
export type ExpandedListedCall = Details &
  ListedCall & { readonly onReveal: () => Promise<void> };

type CallListProps = {
  readonly calls: readonly Call[];
  /** The terminal and the apps each draw a call in their own way. */
  readonly drawCollapsed: (listed: ListedCall) => RenderElement;
  readonly drawExpanded: (listed: ExpandedListedCall) => RenderElement;
  readonly expanded: (Details & { readonly id: string }) | null;
  /** The space before the line that says who made the calls. */
  readonly callerIndent: Space;
  /** The space between the calls. */
  readonly gap: Space;
  /** Goes where the button of the expanded call leads. */
  readonly onReveal: (call: Call, destination: Destination) => Promise<void>;
  /** Expands the call, or collapses it. */
  readonly onToggle: (call: Call) => Promise<void>;
  readonly parts: Pick<ElementTable, "Box" | "Text">;
};

/** What the pane is given, whichever way it is laid out. */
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
  readonly parts: DetailParts & Pick<ElementTable, "Button" | "Select">;
  readonly rows: number;
};

/**
 * The calls, oldest first. The keyboard starts at the newest.
 *
 * Where someone else makes the calls from there on, a line says who. An expanded call
 * of a subagent always has that line, because the list scrolls to it, and the line
 * above the calls before it can be out of view.
 */
export const CallList = ({
  callerIndent,
  calls,
  drawCollapsed,
  drawExpanded,
  expanded,
  gap,
  onReveal,
  onToggle,
  parts,
}: CallListProps) => {
  const { Box } = parts;

  return (
    <Box flexDirection="column" rowGap={gap}>
      {calls.map((call, index) => {
        const isExpanded = call.id === expanded?.id;

        const hasCaller =
          changesCaller(call, calls[index - 1]) ||
          (isExpanded && call.agent !== null);

        const listed = {
          call,
          hasAutoFocus: call === calls.at(-1),
          onToggle: async () => {
            await onToggle(call);
          },
        };

        return (
          <Box flexDirection="column" key={entryKey(call.id, isExpanded)}>
            {hasCaller ? (
              <Box flexDirection="column" paddingLeft={callerIndent}>
                <Caller
                  agent={call.agent}
                  parts={parts}
                  wrap={isExpanded ? "wrap" : "truncate-end"}
                />
              </Box>
            ) : null}
            {isExpanded
              ? drawExpanded({
                  ...listed,
                  blocks: expanded.blocks,
                  destination: expanded.destination,
                  onReveal: async () => {
                    await onReveal(call, expanded.destination);
                  },
                })
              : drawCollapsed(listed)}
          </Box>
        );
      })}
    </Box>
  );
};
