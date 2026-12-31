import type { ElementTable, RenderChildren } from "claude-code";

import type { Call, Subject } from "../plugin/types/index.d.ts";
import type { AppGrid } from "./app-grid.ts";
import { measure } from "./calls.ts";
import { MARKS, readIcon } from "./marks.ts";
import { readDuration, readFact, readProblem } from "./pane-facts.ts";
import { splitPath } from "./paths.ts";
import { BAR_COLUMNS, measureBar } from "./timing.ts";
import { nameTool } from "./tools.ts";

type SummaryParts = Pick<ElementTable, "Box" | "Text">;

const ICON_COLUMNS = 2;
const GAP = 1;
const TEXT_INDENT = ICON_COLUMNS + GAP;
const BAR_ROWS = 0.3;
const FILL_LINE = { flexGrow: 1, flexShrink: 1, minWidth: 0, width: 0 };

type SubjectTextProps = {
  readonly isWhole: boolean;
  readonly parts: Pick<SummaryParts, "Text">;
  readonly subject: Subject;
};

const SubjectText = ({
  isWhole,
  parts: { Text },
  subject: { kind, text },
}: SubjectTextProps) => {
  const { folder, name } =
    kind === "path" ? splitPath(text) : { folder: "", name: text };

  const space = name === "" ? "" : "  ";

  return (
    <Text wrap={isWhole ? "wrap" : "truncate-end"}>
      {isWhole ? <Text dimColor>{folder}</Text> : null}
      {name}
      {isWhole || folder === "" ? null : (
        <Text dimColor>{`${space}${folder}`}</Text>
      )}
    </Text>
  );
};

type EndProps = {
  readonly children: RenderChildren;
  readonly minColumns: number;
  readonly parts: Pick<SummaryParts, "Box">;
};

const End = ({ children, minColumns, parts: { Box } }: EndProps) => (
  <Box flexShrink={0} justifyContent="flex-end" minWidth={minColumns}>
    {children}
  </Box>
);

type AppSummaryProps = {
  readonly call: Call;
  readonly grid: AppGrid;
  readonly isExpanded: boolean;
  readonly now: number;
  readonly parts: SummaryParts;
};

/**
 * The lines that tell what a call is about, and below them what went wrong.
 *
 * The apps can only cut a line at its end, so the name of a file comes before its
 * folder. An expanded call shows the path as it is written, on lines of its own, because
 * it is nowhere else.
 *
 * The apps break a line within a word only in a column. So what may be a long word, such
 * as a path, is in one.
 */
export const AppSummary = ({
  call,
  grid,
  isExpanded,
  now,
  parts,
}: AppSummaryProps) => {
  const { Box, Text } = parts;
  const { phase, subject, tool } = call;
  const { color, isQuiet } = MARKS[phase.kind];
  const isWhole = isExpanded && subject.kind === "path";
  const isBelow = grid.hasSubjectBelow || isWhole;
  const problem = readProblem(phase);
  const fact = readFact(phase);
  const duration = readDuration(call, now);
  const bar = measureBar(measure(call, now), grid.longestMs);

  const about = (
    <SubjectText isWhole={isWhole} parts={parts} subject={subject} />
  );

  return (
    <Box flexDirection="column">
      <Box columnGap={GAP}>
        <Box flexShrink={0} width={ICON_COLUMNS}>
          <Text color={color}>{readIcon(phase, now)}</Text>
        </Box>
        <Box
          {...(isBelow
            ? FILL_LINE
            : { flexShrink: 0, width: grid.nameColumns })}
        >
          <Text dimColor={isQuiet} wrap="truncate-end">
            {isBelow ? nameTool(tool) : nameTool(tool, grid.nameColumns)}
          </Text>
        </Box>
        {isBelow ? null : <Box {...FILL_LINE}>{about}</Box>}
        {grid.hasBars ? (
          <Box alignSelf="center" flexShrink={0} width={BAR_COLUMNS}>
            {bar === 0 ? null : (
              <Box
                backgroundColor={isQuiet ? "promptBorder" : color}
                height={BAR_ROWS}
                width={bar}
              />
            )}
          </Box>
        ) : null}
        {fact === "" && grid.factColumns === 0 ? null : (
          <End minColumns={grid.factColumns} parts={parts}>
            <Text {...(isQuiet ? { dimColor: true } : { color })}>{fact}</Text>
          </End>
        )}
        {duration === "" && grid.durationColumns === 0 ? null : (
          <End minColumns={grid.durationColumns} parts={parts}>
            <Text dimColor={isQuiet} tabular>
              {duration}
            </Text>
          </End>
        )}
      </Box>
      {isBelow && subject.text !== "" ? (
        <Box flexDirection="column" paddingLeft={TEXT_INDENT}>
          {about}
        </Box>
      ) : null}
      {problem === "" ? null : (
        <Box paddingLeft={TEXT_INDENT}>
          <Text color="error" wrap="truncate-end">
            {problem}
          </Text>
        </Box>
      )}
    </Box>
  );
};

/**
 * What a call says in one line of text. Screen readers read it, and VS Code and the
 * mobile apps draw it in place of the boxes in a button.
 */
export const describeCall = (call: Call, now: number) =>
  [
    readIcon(call.phase, now),
    nameTool(call.tool),
    call.subject.text,
    readFact(call.phase),
    readDuration(call, now),
    readProblem(call.phase),
  ]
    .filter((text) => text !== "")
    .join(" ");
