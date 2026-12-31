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
import type { TimelineProps } from "./pane-list.tsx";

/**
 * All that the pane shows in the apps. They write in letters of different widths, draw
 * no focus or scrollbar beside the calls, and scroll the pane as a whole. So here each
 * call fills the line it is on, and `measureAppGrid` says what lines up.
 */
export const AppTimeline = ({
  all,
  columns,
  expanded,
  filter,
  layout,
  now,
  onFilter,
  onOpen,
  onToggle,
  parts,
  shown,
  surface,
}: Omit<TimelineProps, "rows">) => {
  const { Box, Text } = parts;
  const grid = measureAppGrid(shown, columns, now);

  return (
    <Box flexDirection="column" rowGap={1} width="100%">
      <Header
        calls={all}
        filter={filter}
        now={now}
        onFilter={onFilter}
        parts={parts}
        wrap="wrap"
      />
      {shown.length === 0 ? (
        <Text dimColor>{FILTERS[filter].none}</Text>
      ) : (
        <CallList
          callerIndent={APP_INDENT}
          calls={shown}
          drawCollapsed={(listed) => (
            <AppCall
              {...listed}
              grid={grid}
              layout={layout}
              now={now}
              parts={parts}
            />
          )}
          drawExpanded={(listed) => (
            <ExpandedAppCall
              {...listed}
              columns={columns}
              grid={grid}
              layout={layout}
              now={now}
              parts={parts}
              surface={surface}
            />
          )}
          expanded={expanded}
          gap={APP_LAYOUTS[layout].gap}
          hasCallersApart={surface === "vscode"}
          onOpen={onOpen}
          onToggle={onToggle}
          parts={parts}
        />
      )}
    </Box>
  );
};
