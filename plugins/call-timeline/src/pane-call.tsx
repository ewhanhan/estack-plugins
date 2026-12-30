import type { Elements, RenderChildren } from "claude-code";

import type { Call, Phase, Subject } from "../plugin/types/index.d.ts";
import type { Block } from "./blocks.ts";
import { measure } from "./calls.ts";
import { COLUMN_GAP, readDuration, readFact, WORD_GAP } from "./grid.ts";
import type { Grid } from "./grid.ts";
import { MARKS, readIcon } from "./marks.ts";
import { Detail } from "./pane-blocks.tsx";
import type { DetailParts } from "./pane-blocks.tsx";
import { measureBar } from "./timing.ts";
import { shortenName } from "./tools.ts";

type Parts = Pick<Elements["terminal"], "Box" | "Button" | "Text">;

const FOCUS_COLUMNS = 1;
const BORDER_COLUMNS = 1;
const PADDING_COLUMNS = 1;

/** How far the text of a call is from the left edge of the list. */
export const INDENT_COLUMNS = FOCUS_COLUMNS + BORDER_COLUMNS + PADDING_COLUMNS;

/** How much narrower the text of a call is than the list. */
export const EDGE_COLUMNS = INDENT_COLUMNS + PADDING_COLUMNS + BORDER_COLUMNS;

/**
 * The key of a call's button, which is another one while the call is expanded.
 * Claude Code moves the focus to a key once it is drawn, so a key that is new makes
 * it wait for the new list.
 */
export const callKey = (id: string, isExpanded: boolean) =>
  `${isExpanded ? "expanded" : "call"}-${id}`;

/** The key of all that an expanded call shows. */
export const expandedKey = (id: string) => `card-${id}`;

type SubjectProps = {
  readonly parts: Pick<Parts, "Text">;
  readonly subject: Subject;
};

const splitSubject = ({ kind, text }: Subject) => {
  const nameStart = kind === "path" ? text.lastIndexOf("/") + 1 : 0;

  return { folder: text.slice(0, nameStart), name: text.slice(nameStart) };
};

const CutSubject = ({ parts: { Text }, subject }: SubjectProps) => {
  const { folder, name } = splitSubject(subject);

  return (
    <Text wrap={subject.kind === "path" ? "truncate-start" : "truncate-end"}>
      <Text dimColor>{folder}</Text>
      {name}
    </Text>
  );
};

const WholeSubject = ({ parts: { Text }, subject }: SubjectProps) => {
  const { folder, name } = splitSubject(subject);

  return (
    <Text>
      <Text dimColor>{folder}</Text>
      {name}
    </Text>
  );
};

type SummaryProps = {
  readonly call: Call;
  /** What the call is about. */
  readonly children: RenderChildren;
  readonly grid: Grid;
  readonly now: number;
  readonly parts: Pick<Parts, "Box" | "Text">;
};

const Summary = ({
  call,
  children,
  grid,
  now,
  parts: { Box, Text },
}: SummaryProps) => {
  const { agentId, phase, tool } = call;
  const { color, isQuiet } = MARKS[phase.kind];
  const problem = "problem" in phase ? phase.problem : "";

  return (
    <Box flexDirection="column" width={grid.textColumns}>
      <Box columnGap={COLUMN_GAP}>
        <Box columnGap={WORD_GAP} flexGrow={1} flexShrink={1} minWidth={0}>
          <Box flexShrink={0}>
            <Text color={color}>{readIcon(phase, now)}</Text>
          </Box>
          <Box flexShrink={0} width={grid.nameColumns}>
            <Text dimColor={isQuiet} wrap="truncate-end">
              {shortenName(tool)}
            </Text>
          </Box>
          {agentId === null ? null : <Text dimColor>↳</Text>}
          <Box flexShrink={1} minWidth={0}>
            {children}
          </Box>
        </Box>
        {grid.barColumns === 0 ? null : (
          <Box flexShrink={0} width={grid.barColumns}>
            <Text color={color} dimColor={isQuiet}>
              {"━".repeat(measureBar(measure(call, now), grid.longestMs))}
            </Text>
          </Box>
        )}
        {grid.factColumns === 0 ? null : (
          <Box
            flexShrink={0}
            justifyContent="flex-end"
            width={grid.factColumns}
          >
            <Text color={color} dimColor={isQuiet}>
              {readFact(phase)}
            </Text>
          </Box>
        )}
        {grid.durationColumns === 0 ? null : (
          <Box
            flexShrink={0}
            justifyContent="flex-end"
            width={grid.durationColumns}
          >
            <Text dimColor={isQuiet} tabular>
              {readDuration(call, now)}
            </Text>
          </Box>
        )}
      </Box>
      {problem === "" ? null : (
        <Box columnGap={1}>
          <Text color="error">▎</Text>
          <Text color="error" wrap="truncate-end">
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
        <Summary call={call} grid={grid} now={now} parts={parts}>
          <CutSubject parts={parts} subject={call.subject} />
        </Summary>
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
        <Summary call={call} grid={grid} now={now} parts={parts}>
          <CutSubject parts={parts} subject={call.subject} />
        </Summary>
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
          <Summary call={call} grid={grid} now={now} parts={parts}>
            {call.subject.kind === "path" ? (
              <WholeSubject parts={parts} subject={call.subject} />
            ) : (
              <CutSubject parts={parts} subject={call.subject} />
            )}
          </Summary>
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
