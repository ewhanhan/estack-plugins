import type { Elements } from "claude-code";

import type { Phase } from "../plugin/types/index.d.ts";
import type { Conversation } from "./conversation.ts";
import { MARKS } from "./marks.ts";
import { Detail } from "./pane-blocks.tsx";
import type { DetailParts } from "./pane-blocks.tsx";
import { CallButton, labelConversation } from "./pane-button.tsx";
import { CONVERSATION } from "./pane-keys.ts";
import type { ExpandedListedCall, ListedCall } from "./pane-list.tsx";
import { fitToTerminal } from "./terminal-blocks.ts";
import { CUTS, Summary } from "./terminal-summary.tsx";
import type { SummaryProps } from "./terminal-summary.tsx";

type Parts = Pick<Elements["terminal"], "Box" | "Button" | "Text">;

const FOCUS_COLUMNS = 1;
const BORDER_COLUMNS = 1;
const PADDING_COLUMNS = 1;
const CELL_PIXELS = { height: 16, width: 8 };

/** How far the text of a call is from the left edge of the list. */
export const INDENT_COLUMNS = FOCUS_COLUMNS + BORDER_COLUMNS + PADDING_COLUMNS;

/** How far the line that says who made the calls is from that edge. */
export const CALLER_INDENT_COLUMNS = INDENT_COLUMNS - PADDING_COLUMNS;

/** How much narrower the text of a call is than the list. */
export const EDGE_COLUMNS = INDENT_COLUMNS + PADDING_COLUMNS + BORDER_COLUMNS;

/** How high the tallest card is, which is one that says what went wrong. */
export const CARD_ROWS = 4;

const cardEdge = ({ kind }: Phase) => {
  const { color, isQuiet } = MARKS[kind];

  return { borderColor: isQuiet ? "subtle" : color, borderStyle: "round" };
};

export type CallProps = ListedCall &
  Pick<SummaryProps, "grid" | "now"> & { readonly parts: Parts };

/** A call as a card, which can be pressed anywhere, its edge included. */
export const CallCard = ({
  call,
  grid,
  hasAutoFocus,
  now,
  onToggle,
  parts,
}: CallProps) => {
  const { Box } = parts;

  return (
    <CallButton
      call={call}
      hasAutoFocus={hasAutoFocus}
      isExpanded={false}
      onToggle={onToggle}
      parts={parts}
    >
      <Box {...cardEdge(call.phase)} paddingX={PADDING_COLUMNS}>
        <Summary
          call={call}
          grid={grid}
          now={now}
          parts={parts}
          wrap={CUTS[call.subject.kind]}
        />
      </Box>
    </CallButton>
  );
};

/** A call as a row, which lines up with the cards of the expanded calls. */
export const CallRow = ({
  call,
  grid,
  hasAutoFocus,
  now,
  onToggle,
  parts,
}: CallProps) => {
  const { Box } = parts;

  return (
    <Box paddingLeft={INDENT_COLUMNS - FOCUS_COLUMNS}>
      <CallButton
        call={call}
        hasAutoFocus={hasAutoFocus}
        isExpanded={false}
        onToggle={onToggle}
        parts={parts}
      >
        <Summary
          call={call}
          grid={grid}
          now={now}
          parts={parts}
          wrap={CUTS[call.subject.kind]}
        />
      </CallButton>
    </Box>
  );
};

type ExpandedCallProps = CallProps &
  ExpandedListedCall & { readonly parts: DetailParts };

type ConversationButtonProps = Pick<ExpandedCallProps, "onOpen" | "parts"> & {
  readonly conversation: Conversation;
};

const ConversationButton = ({
  conversation,
  onOpen,
  parts: { Box, Button, Text },
}: ConversationButtonProps) => (
  <Button
    key={CONVERSATION}
    onPress={async () => {
      await onOpen(conversation);
    }}
    plain
  >
    <Box
      borderColor="subtle"
      borderStyle="round"
      hover={{ borderColor: "suggestion" }}
      key="conversation-edge"
      paddingX={PADDING_COLUMNS}
    >
      <Text color="suggestion">{labelConversation(conversation)}</Text>
    </Box>
  </Button>
);

/**
 * A call with what it did below it. Only its first lines and the button at its end can
 * be pressed, because a button can hold boxes and text, but no code. The padding at the
 * left of both is where Claude Code marks the focus.
 *
 * A path is shown whole, because it is nowhere else. Any other subject is part of
 * what is shown below it.
 */
export const ExpandedCall = ({
  blocks,
  call,
  grid,
  hasAutoFocus,
  now,
  onOpen,
  onToggle,
  otherConversation,
  parts,
}: ExpandedCallProps) => {
  const { Box } = parts;

  return (
    <Box paddingLeft={FOCUS_COLUMNS}>
      <Box {...cardEdge(call.phase)} flexDirection="column">
        <CallButton
          call={call}
          hasAutoFocus={hasAutoFocus}
          isExpanded
          onToggle={onToggle}
          parts={parts}
        >
          <Summary
            call={call}
            grid={grid}
            now={now}
            parts={parts}
            wrap={call.subject.kind === "path" ? "wrap" : CUTS.text}
          />
        </CallButton>
        <Box
          flexDirection="column"
          paddingTop={1}
          paddingX={PADDING_COLUMNS}
          rowGap={1}
          width={grid.textColumns + 2 * PADDING_COLUMNS}
        >
          {fitToTerminal(blocks, grid.textColumns).map((block) => (
            <Detail
              block={block}
              cellPixels={CELL_PIXELS}
              columns={grid.textColumns}
              parts={parts}
            />
          ))}
          {otherConversation === null ? null : (
            <Box marginLeft={-FOCUS_COLUMNS}>
              <ConversationButton
                conversation={otherConversation}
                onOpen={onOpen}
                parts={parts}
              />
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
};
