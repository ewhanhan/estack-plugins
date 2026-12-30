import type { Elements, RenderChildren } from "claude-code";

import type { Call, Phase } from "../plugin/types/index.d.ts";
import type { Block } from "./blocks.ts";
import { MARKS } from "./marks.ts";
import { Detail } from "./pane-blocks.tsx";
import type { DetailParts } from "./pane-blocks.tsx";
import { callKey } from "./pane-keys.ts";
import { CUTS, Summary } from "./pane-summary.tsx";
import type { SummaryProps } from "./pane-summary.tsx";
import type { Destination } from "./reveal.ts";

type Parts = Pick<Elements["terminal"], "Box" | "Button" | "Text">;

const FOCUS_COLUMNS = 1;
const BORDER_COLUMNS = 1;
const PADDING_COLUMNS = 1;

/** How far the text of a call is from the left edge of the list. */
export const INDENT_COLUMNS = FOCUS_COLUMNS + BORDER_COLUMNS + PADDING_COLUMNS;

/** How far the line that says who made the calls is from that edge. */
export const CALLER_INDENT_COLUMNS = INDENT_COLUMNS - PADDING_COLUMNS;

/** How much narrower the text of a call is than the list. */
export const EDGE_COLUMNS = INDENT_COLUMNS + PADDING_COLUMNS + BORDER_COLUMNS;

/** How high the tallest card is, which is one that says what went wrong. */
export const CARD_ROWS = 4;

type CallButtonProps = {
  readonly call: Call;
  readonly children: RenderChildren;
  /** Whether the keyboard starts here when the person goes to the pane. */
  readonly hasAutoFocus: boolean;
  readonly isExpanded: boolean;
  /** What to call it where its children aren't drawn. Otherwise that is their text. */
  readonly label?: string;
  readonly onToggle: () => Promise<void>;
  readonly parts: Pick<Parts, "Button">;
};

/** What expands a call when it is pressed, or collapses it. */
export const CallButton = ({
  call,
  children,
  hasAutoFocus,
  isExpanded,
  label,
  onToggle,
  parts: { Button },
}: CallButtonProps) => (
  <Button
    key={callKey(call.id, isExpanded)}
    {...(hasAutoFocus && { autoFocus: true })}
    {...(label !== undefined && { label })}
    onPress={onToggle}
    plain
  >
    {children}
  </Button>
);

const cardEdge = ({ kind }: Phase) => {
  const { color, isQuiet } = MARKS[kind];

  return { borderColor: isQuiet ? "subtle" : color, borderStyle: "round" };
};

export type CallProps = Pick<
  CallButtonProps,
  "call" | "hasAutoFocus" | "onToggle"
> &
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

type ExpandedCallProps = Pick<
  CallProps,
  "call" | "grid" | "hasAutoFocus" | "now" | "onToggle"
> & {
  readonly blocks: readonly Block[];
  readonly destination: Destination;
  readonly onReveal: () => Promise<void>;
  readonly parts: DetailParts & Parts;
};

/** What the button of an expanded call says, by where it leads. */
export const REVEAL_LABELS: Readonly<Record<Destination, string>> = {
  call: "Show in conversation →",
  main: "← Back to Claude",
  start: "Show where it started →",
  subagent: "Open subagent →",
};

const RevealButton = ({
  destination,
  onReveal,
  parts: { Box, Button, Text },
}: Pick<ExpandedCallProps, "destination" | "onReveal" | "parts">) => (
  <Button key="reveal" onPress={onReveal} plain>
    <Box
      borderColor="subtle"
      borderStyle="round"
      hover={{ borderColor: "suggestion" }}
      key="reveal-edge"
      paddingX={PADDING_COLUMNS}
    >
      <Text color="suggestion">{REVEAL_LABELS[destination]}</Text>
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
  destination,
  grid,
  hasAutoFocus,
  now,
  onReveal,
  onToggle,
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
          {blocks.map((block) => (
            <Detail block={block} columns={grid.textColumns} parts={parts} />
          ))}
          <Box marginLeft={-FOCUS_COLUMNS}>
            <RevealButton
              destination={destination}
              onReveal={onReveal}
              parts={parts}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
