import type { Elements, RenderElement, Space } from "claude-code";

import type { Call } from "../plugin/types/index.d.ts";
import type { Block } from "./blocks.ts";
import { changesCaller } from "./calls.ts";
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
  /** What an expanded call shows, and goes to. Null when it is collapsed. */
  readonly details:
    | (Details & { readonly onReveal: () => Promise<void> })
    | null;
  /** Whether the keyboard starts here when the person goes to the pane. */
  readonly hasAutoFocus: boolean;
  readonly onToggle: () => Promise<void>;
};

export type CallListProps = {
  readonly calls: readonly Call[];
  /** Draws a call. The terminal and the apps each do that in their own way. */
  readonly drawCall: (listed: ListedCall) => RenderElement;
  readonly expanded: (Details & { readonly id: string }) | null;
  /** The space before the line that says who made the calls. */
  readonly callerIndent: Space;
  /** The space between the calls. */
  readonly gap: Space;
  /** Goes where the button of the expanded call leads. */
  readonly onReveal: (call: Call, destination: Destination) => Promise<void>;
  /** Expands the call, or collapses it. */
  readonly onToggle: (call: Call) => Promise<void>;
  readonly parts: Pick<Elements["terminal"], "Box" | "Text">;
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
  drawCall,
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
        const details =
          call.id === expanded?.id
            ? {
                blocks: expanded.blocks,
                destination: expanded.destination,
                onReveal: async () => {
                  await onReveal(call, expanded.destination);
                },
              }
            : null;

        const isExpanded = details !== null;

        const hasCaller =
          changesCaller(call, calls[index - 1]) ||
          (isExpanded && call.agent !== null);

        return (
          <Box flexDirection="column" key={entryKey(call.id, isExpanded)}>
            {hasCaller ? (
              <Box paddingLeft={callerIndent}>
                <Caller
                  agent={call.agent}
                  parts={parts}
                  wrap={isExpanded ? "wrap" : "truncate-end"}
                />
              </Box>
            ) : null}
            {drawCall({
              call,
              details,
              hasAutoFocus: call === calls.at(-1),
              onToggle: async () => {
                await onToggle(call);
              },
            })}
          </Box>
        );
      })}
    </Box>
  );
};
