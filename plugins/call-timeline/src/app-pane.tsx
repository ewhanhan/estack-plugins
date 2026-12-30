import {
  APP_LAYOUTS,
  AppCall,
  ExpandedAppCall,
  APP_INDENT,
} from "./app-call.tsx";
import { measureAppGrid } from "./app-grid.ts";
import { FILTERS } from "./calls.ts";
import { Header } from "./pane-header.tsx";
import { CallList } from "./pane-list.tsx";
import type { TimelineProps } from "./pane.tsx";

/**
 * All that the pane shows in the apps. They write in letters of different widths, draw
 * no focus or scrollbar beside the calls, and scroll the pane as a whole. So here each
 * call fills the line it is on, and only the names of the tools have a width.
 */
export const AppTimeline = ({
  calls,
  columns,
  expanded,
  filter,
  layout,
  now,
  onFilter,
  onReveal,
  onToggle,
  parts,
}: Omit<TimelineProps, "rows">) => {
  const { Box, Text } = parts;
  const { none, test } = FILTERS[filter];
  const shown = calls.filter(test);
  const grid = measureAppGrid(shown, columns, now);

  return (
    <Box flexDirection="column" rowGap={1} width="100%">
      <Header
        calls={calls}
        filter={filter}
        now={now}
        onFilter={onFilter}
        parts={parts}
      />
      {shown.length === 0 ? (
        <Text dimColor>{none}</Text>
      ) : (
        <CallList
          callerIndent={APP_INDENT}
          calls={shown}
          drawCall={({ details, ...listed }) =>
            details === null ? (
              <AppCall
                {...listed}
                grid={grid}
                layout={layout}
                now={now}
                parts={parts}
              />
            ) : (
              <ExpandedAppCall
                {...listed}
                columns={columns}
                details={details}
                grid={grid}
                layout={layout}
                now={now}
                parts={parts}
              />
            )
          }
          expanded={expanded}
          gap={APP_LAYOUTS[layout].gap}
          onReveal={onReveal}
          onToggle={onToggle}
          parts={parts}
        />
      )}
    </Box>
  );
};
