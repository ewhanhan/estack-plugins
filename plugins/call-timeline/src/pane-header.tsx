import type { ElementTable } from "claude-code";

import type { Call, Filter, Phase } from "../plugin/types/index.d.ts";
import { FILTERS, isFilter, measure } from "./calls.ts";
import { MARKS } from "./marks.ts";
import { FILTER } from "./pane-keys.ts";
import { keepTogether } from "./text.ts";
import { formatDuration } from "./timing.ts";

const COUNTED = [
  "waiting",
  "running",
  "failed",
  "denied",
] as const satisfies readonly Phase["kind"][];

type HeaderProps = {
  /** All calls, because the totals don't change with the filter. */
  readonly calls: readonly Call[];
  readonly filter: Filter;
  readonly now: number;
  readonly onFilter: (filter: Filter) => Promise<void>;
  readonly parts: Pick<ElementTable, "Box" | "Select" | "Text">;
  /** What happens to the totals when they are too long for the line. */
  readonly wrap: "truncate-end" | "wrap";
};

/**
 * The filter, how long all calls ran, and how many need attention. Those that may wait
 * for the person come first, because the end of the line can be cut.
 *
 * The box around the filter keeps VS Code from stretching it over the line, and a
 * terminal from cutting it.
 */
export const Header = ({
  calls,
  filter,
  now,
  onFilter,
  parts: { Box, Select, Text },
  wrap,
}: HeaderProps) => {
  const total = calls.reduce((sum, call) => sum + measure(call, now), 0);

  const counts = COUNTED.flatMap((kind) => {
    const amount = calls.filter(({ phase }) => phase.kind === kind).length;

    return amount === 0 ? [] : [{ amount, kind }];
  });

  return (
    <Box alignItems="center" columnGap={2}>
      <Box flexShrink={0}>
        <Select
          key={FILTER}
          onSelect={(value) => {
            if (isFilter(value)) {
              void onFilter(value);
            }
          }}
          options={Object.entries(FILTERS).map(([value, { label }]) => ({
            label,
            value,
          }))}
          value={filter}
        />
      </Box>
      <Text wrap={wrap}>
        <Text dimColor>{keepTogether(formatDuration(total))}</Text>
        {counts.map(({ amount, kind }) => (
          <Text color={MARKS[kind].color}>
            {keepTogether(" ·")} {keepTogether(`${amount} ${kind}`)}
          </Text>
        ))}
      </Text>
    </Box>
  );
};
