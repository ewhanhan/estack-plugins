import type { EngineInterface, RenderInput } from "claude-code";

import { oneLine } from "./row-parts.ts";

const LABEL = "Suggesting…";

/**
 * Says that the model is being asked, in the place of the heading. Only the
 * terminal and the desktop app can run the spinner. Phones have a `Progress` of
 * their own, which is a still text anywhere else, so VS Code gets the same words
 * without the motion. So does the terminal in screen reader mode, where a line
 * that is drawn again and again gets in the way.
 *
 * The path of the spinner is the one in the build, beside `register.js`. Claude
 * Code reads it from the source, so it has to be written out here.
 */
export const drawLoading = async (
  $: EngineInterface,
  e: RenderInput<"AbovePrompt">
) => {
  const { isScreenReader = false } = await $.session.info();

  if (
    !isScreenReader &&
    (e.surface === "terminal" || e.surface === "desktop")
  ) {
    const { Client } = $.ui.resolve(e);

    return (
      <Client key="spinner" module="./spinner.js" props={{ label: LABEL }} />
    );
  }

  if (e.surface === "mobile") {
    const { Progress } = $.ui.resolve(e);

    return <Progress color="claude" label={LABEL} />;
  }

  const { Text } = $.ui.resolve(e);

  return (
    <Text {...oneLine} color="claude">
      ✻ {LABEL}
    </Text>
  );
};
