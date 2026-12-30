import type { Elements, RenderChildren } from "claude-code";

import type { Call, Subject } from "../plugin/types/index.d.ts";
import { measure } from "./calls.ts";
import { COLUMN_GAP, readDuration, readFact, WORD_GAP } from "./grid.ts";
import type { Grid } from "./grid.ts";
import { MARKS, readIcon } from "./marks.ts";
import { measureBar } from "./timing.ts";
import { shortenName } from "./tools.ts";

type SummaryParts = Pick<Elements["terminal"], "Box" | "Text">;

type Wrap = "truncate-end" | "truncate-start" | "wrap";

/** Where a subject is cut when its line is too short. A path keeps its end. */
export const CUTS: Readonly<Record<Subject["kind"], Wrap>> = {
  path: "truncate-start",
  text: "truncate-end",
};

type SubjectTextProps = {
  readonly parts: Pick<SummaryParts, "Text">;
  readonly subject: Subject;
  readonly wrap: Wrap;
};

const SubjectText = ({
  parts: { Text },
  subject: { kind, text },
  wrap,
}: SubjectTextProps) => {
  const nameStart = kind === "path" ? text.lastIndexOf("/") + 1 : 0;

  return (
    <Text wrap={wrap}>
      <Text dimColor>{text.slice(0, nameStart)}</Text>
      {text.slice(nameStart)}
    </Text>
  );
};

type ColumnProps = {
  readonly children: RenderChildren;
  readonly parts: Pick<SummaryParts, "Box">;
  readonly width: number;
};

const Column = ({ children, parts: { Box }, width }: ColumnProps) => (
  <Box flexShrink={0} justifyContent="flex-end" width={width}>
    {children}
  </Box>
);

export type SummaryProps = {
  readonly call: Call;
  readonly grid: Grid;
  readonly now: number;
  readonly parts: SummaryParts;
  /** What happens to a subject that is too long for its line. */
  readonly wrap: Wrap;
};

/** The line that tells what a call is about, and below it what went wrong. */
export const Summary = ({ call, grid, now, parts, wrap }: SummaryProps) => {
  const { Box, Text } = parts;
  const { agentId, phase, subject, tool } = call;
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
            <SubjectText parts={parts} subject={subject} wrap={wrap} />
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
          <Column parts={parts} width={grid.factColumns}>
            <Text color={color} dimColor={isQuiet}>
              {readFact(phase)}
            </Text>
          </Column>
        )}
        {grid.durationColumns === 0 ? null : (
          <Column parts={parts} width={grid.durationColumns}>
            <Text dimColor={isQuiet} tabular>
              {readDuration(call, now)}
            </Text>
          </Column>
        )}
      </Box>
      {problem === "" ? null : (
        <Box columnGap={WORD_GAP}>
          <Text color="error">▎</Text>
          <Text color="error" wrap="truncate-end">
            {problem}
          </Text>
        </Box>
      )}
    </Box>
  );
};
