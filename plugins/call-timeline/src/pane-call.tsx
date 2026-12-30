import type { Elements, RenderChildren } from "claude-code";

import type { Call, Phase, Subject } from "../plugin/types/index.d.ts";
import type { Block } from "./blocks.ts";
import { measure } from "./calls.ts";
import { MARKS, readIcon } from "./marks.ts";
import { Detail } from "./pane-blocks.tsx";
import type { DetailParts } from "./pane-blocks.tsx";
import { BAR_COLUMNS, formatDuration, measureBar } from "./timing.ts";
import { shortenName } from "./tools.ts";

type Parts = Pick<Elements["terminal"], "Box" | "Button" | "Text">;

const MAX_NAME_COLUMNS = 16;
const DURATION_COLUMNS = 7;
const SHORTEST_SHOWN_MS = 100;

const FOCUS_COLUMNS = 1;
const BORDER_COLUMNS = 1;
const PADDING_COLUMNS = 1;

/** How far the text of a call is from the left edge of the list. */
export const INDENT_COLUMNS = FOCUS_COLUMNS + BORDER_COLUMNS + PADDING_COLUMNS;

/**
 * The key of a call's button, which is another one while the call is expanded.
 * Claude Code moves the focus to a key once it is drawn, so a key that is new makes
 * it wait for the new list.
 */
export const callKey = (id: string, isExpanded: boolean) =>
  `${isExpanded ? "expanded" : "call"}-${id}`;

/** The key of all that an expanded call shows. */
export const expandedKey = (id: string) => `card-${id}`;

const readFact = (phase: Phase) => {
  if (phase.kind === "running") {
    return "";
  }

  return phase.kind === "waiting" || phase.kind === "denied"
    ? phase.kind
    : phase.note;
};

/** Measures what these calls share in a list that many columns wide. */
export const measureGrid = (
  calls: readonly Call[],
  listColumns: number,
  now: number
) => ({
  listColumns,
  factColumns: Math.max(0, ...calls.map(({ phase }) => readFact(phase).length)),
  longestMs: Math.max(0, ...calls.map((call) => measure(call, now))),
  nameColumns: Math.min(
    MAX_NAME_COLUMNS,
    Math.max(0, ...calls.map(({ tool }) => shortenName(tool).length))
  ),
});

/** What the listed calls share, so that they line up and their bars compare. */
export type Grid = ReturnType<typeof measureGrid>;

const measureText = ({ listColumns }: Grid) =>
  Math.max(1, listColumns - INDENT_COLUMNS - PADDING_COLUMNS - BORDER_COLUMNS);

type SubjectTextProps = {
  readonly parts: Pick<Parts, "Text">;
  readonly subject: Subject;
};

const SubjectText = ({
  parts: { Text },
  subject: { kind, text },
}: SubjectTextProps) => {
  const nameStart = kind === "path" ? text.lastIndexOf("/") + 1 : 0;

  return (
    <Text
      maxLines={1}
      wrap={kind === "path" ? "truncate-start" : "truncate-end"}
    >
      <Text dimColor>{text.slice(0, nameStart)}</Text>
      {text.slice(nameStart)}
    </Text>
  );
};

type SummaryProps = {
  readonly call: Call;
  readonly grid: Grid;
  readonly now: number;
  readonly parts: Pick<Parts, "Box" | "Text">;
};

const Summary = ({ call, grid, now, parts }: SummaryProps) => {
  const { Box, Text } = parts;
  const { agentId, phase, subject, tool } = call;
  const { color, isQuiet } = MARKS[phase.kind];
  const ms = measure(call, now);
  const problem = "problem" in phase ? phase.problem : "";

  return (
    <Box flexDirection="column" width={measureText(grid)}>
      <Box columnGap={1}>
        <Box flexShrink={0}>
          <Text color={color}>{readIcon(phase, now)}</Text>
        </Box>
        <Box flexShrink={0} width={grid.nameColumns}>
          <Text dimColor={isQuiet} maxLines={1} wrap="truncate-end">
            {shortenName(tool)}
          </Text>
        </Box>
        <Box columnGap={1} flexGrow={1} flexShrink={1} minWidth={0}>
          {agentId === null ? null : <Text dimColor>↳</Text>}
          <SubjectText parts={parts} subject={subject} />
        </Box>
        <Box flexShrink={0} width={BAR_COLUMNS}>
          <Text color={color} dimColor={isQuiet}>
            {"━".repeat(measureBar(ms, grid.longestMs))}
          </Text>
        </Box>
        <Box flexShrink={0} justifyContent="flex-end" width={grid.factColumns}>
          <Text color={color} dimColor={isQuiet}>
            {readFact(phase)}
          </Text>
        </Box>
        <Box flexShrink={0} justifyContent="flex-end" width={DURATION_COLUMNS}>
          <Text dimColor={isQuiet} tabular>
            {ms < SHORTEST_SHOWN_MS ? "" : formatDuration(ms)}
          </Text>
        </Box>
      </Box>
      {problem === "" ? null : (
        <Box columnGap={1}>
          <Text color="error">▎</Text>
          <Text color="error" maxLines={1} wrap="truncate-end">
            {problem}
          </Text>
        </Box>
      )}
    </Box>
  );
};

type CallButtonProps = {
  readonly call: Call;
  readonly children: RenderChildren;
  /** Whether the keyboard starts here when the person goes to the pane. */
  readonly hasAutoFocus: boolean;
  readonly isExpanded: boolean;
  readonly onToggle: () => Promise<void>;
  readonly parts: Pick<Parts, "Button">;
};

const CallButton = ({
  call,
  children,
  hasAutoFocus,
  isExpanded,
  onToggle,
  parts: { Button },
}: CallButtonProps) => (
  <Button
    key={callKey(call.id, isExpanded)}
    {...(hasAutoFocus && { autoFocus: true })}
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
        <Summary call={call} grid={grid} now={now} parts={parts} />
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
        <Summary call={call} grid={grid} now={now} parts={parts} />
      </CallButton>
    </Box>
  );
};

type ExpandedCallProps = Pick<
  CallProps,
  "call" | "grid" | "hasAutoFocus" | "now" | "onToggle"
> & {
  readonly blocks: readonly Block[];
  readonly onReveal: () => Promise<void>;
  readonly parts: DetailParts & Parts;
};

/**
 * A call with what it did below it. Only its first lines can be pressed, because a
 * button can hold boxes and text, but no code. The padding at the left of those is
 * where Claude Code marks the focus.
 */
export const ExpandedCall = ({
  blocks,
  call,
  grid,
  hasAutoFocus,
  now,
  onReveal,
  onToggle,
  parts,
}: ExpandedCallProps) => {
  const { Box, Button, Text } = parts;

  return (
    <Box key={expandedKey(call.id)} paddingLeft={FOCUS_COLUMNS}>
      <Box {...cardEdge(call.phase)} flexDirection="column">
        <CallButton
          call={call}
          hasAutoFocus={hasAutoFocus}
          isExpanded
          onToggle={onToggle}
          parts={parts}
        >
          <Summary call={call} grid={grid} now={now} parts={parts} />
        </CallButton>
        <Box
          flexDirection="column"
          paddingTop={1}
          paddingX={PADDING_COLUMNS}
          rowGap={1}
          width={measureText(grid) + 2 * PADDING_COLUMNS}
        >
          {blocks.map((block) => (
            <Detail block={block} columns={measureText(grid)} parts={parts} />
          ))}
          {call.agentId === null ? (
            <Button key="reveal" onPress={onReveal} plain>
              <Text color="suggestion">Show in conversation →</Text>
            </Button>
          ) : null}
        </Box>
      </Box>
    </Box>
  );
};
