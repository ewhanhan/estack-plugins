import type { Elements } from "claude-code";

import { oneLine } from "./row-parts.ts";
import type { Parts } from "./row-parts.ts";

const LABEL = "Suggesting…";

/**
 * Says that the model is being asked, with the motion of Claude Code's own line.
 * Only the terminal and the desktop app can run it.
 *
 * The path is the one in the build, beside `register.js`. Claude Code reads it
 * from the source, so it has to be written out here.
 */
export const drawSpinner = ({
  Client,
}: Pick<Elements["terminal" | "desktop"], "Client">) => (
  <Client key="spinner" module="./spinner.js" props={{ label: LABEL }} />
);

/**
 * Says the same with the `Progress` that phones have of their own. It is a still
 * text anywhere else.
 */
export const drawProgress = ({
  Progress,
}: Pick<Elements["mobile"], "Progress">) => (
  <Progress color="claude" label={LABEL} />
);

/**
 * Says the same without any motion: for VS Code, which can run neither of the two
 * above, and for screen reader mode, where a line that is drawn again and again
 * gets in the way.
 */
export const drawStillLine = ({ Text }: Pick<Parts, "Text">) => (
  <Text {...oneLine} color="claude">
    ✻ {LABEL}
  </Text>
);
