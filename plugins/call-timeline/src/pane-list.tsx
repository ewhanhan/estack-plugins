import type {
  ElementTable,
  RenderElement,
  RenderSurface,
  Space,
} from "claude-code";

import type { Call, Filter } from "../plugin/types/index.d.ts";
import type { Block } from "./blocks.ts";
import { changesCaller } from "./calls.ts";
import type { Conversation } from "./conversation.ts";
import type { Layout } from "./layout.ts";
import type { DetailParts } from "./pane-blocks.tsx";
import { Caller } from "./pane-caller.tsx";
import { entryKey } from "./pane-keys.ts";

type Details = {
  readonly blocks: readonly Block[];
  /** The conversation that the button of the call opens. Null when it has none. */
  readonly otherConversation: Conversation | null;
};

/** A call in the list, and what the person can do with it. */
export type ListedCall = {
  readonly call: Call;
  /** Whether the keyboard starts here when the person goes to the pane. */
  readonly hasAutoFocus: boolean;
  readonly onToggle: () => Promise<void>;
};

/** An expanded call in the list, with what it shows and what its button opens. */
export type ExpandedListedCall = Details &
  ListedCall &
  Pick<CallListProps, "onOpen">;

type CallListProps = {
  readonly calls: readonly Call[];
  /** The terminal and the apps each draw a call in their own way. */
  readonly drawCollapsed: (listed: ListedCall) => RenderElement;
  readonly drawExpanded: (listed: ExpandedListedCall) => RenderElement;
  readonly expanded: (Details & { readonly id: string }) | null;
  /** Whether the line that says who made a call is in the list, and not in its entry. */
  readonly hasCallersApart: boolean;
  /** The space before the line that says who made the calls. */
  readonly callerIndent: Space;
  /** The space between the calls. */
  readonly gap: Space;
  readonly onOpen: (conversation: Conversation) => Promise<void>;
  /** Expands the call, or collapses it. */
  readonly onToggle: (call: Call) => Promise<void>;
  readonly parts: Pick<ElementTable, "Box" | "Text">;
};

/** What the pane is given, whichever way it is laid out. */
export type TimelineProps = Pick<
  CallListProps,
  "expanded" | "onOpen" | "onToggle"
> & {
  /** The calls that the totals are about. */
  readonly all: readonly Call[];
  readonly columns: number;
  readonly filter: Filter;
  /** The layout that the person chose. A low terminal pane shows rows all the same. */
  readonly layout: Layout;
  readonly now: number;
  readonly onFilter: (filter: Filter) => Promise<void>;
  readonly parts: DetailParts & Pick<ElementTable, "Button" | "Select">;
  readonly rows: number;
  /** The calls that the filter shows. */
  readonly shown: readonly Call[];
  readonly surface: RenderSurface;
};

/**
 * The calls, oldest first. The keyboard starts at the newest.
 *
 * Where someone else makes the calls from there on, a line says who. An expanded call
 * of a subagent always has that line, because the list scrolls to it, and the line
 * above the calls before it can be out of view.
 *
 * That line is in the entry of the call, so that scrolling to the call shows it too. Only
 * VS Code needs it apart: it draws a button as one of a list, with its sign beside the
 * lines of its text, when it is the first thing in its entry.
 */
export const CallList = ({
  callerIndent,
  calls,
  drawCollapsed,
  drawExpanded,
  expanded,
  gap,
  hasCallersApart,
  onOpen,
  onToggle,
  parts,
}: CallListProps) => {
  const { Box } = parts;

  return (
    <Box flexDirection="column" rowGap={gap}>
      {calls.flatMap((call, index) => {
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

        const caller = hasCaller ? (
          <Box flexDirection="column" paddingLeft={callerIndent}>
            <Caller
              agent={call.agent}
              parts={parts}
              wrap={isExpanded ? "wrap" : "truncate-end"}
            />
          </Box>
        ) : null;

        const entry = (
          <Box flexDirection="column" key={entryKey(call.id, isExpanded)}>
            {hasCallersApart ? null : caller}
            {isExpanded
              ? drawExpanded({
                  ...listed,
                  blocks: expanded.blocks,
                  onOpen,
                  otherConversation: expanded.otherConversation,
                })
              : drawCollapsed(listed)}
          </Box>
        );

        return hasCallersApart ? [caller, entry] : [entry];
      })}
    </Box>
  );
};
