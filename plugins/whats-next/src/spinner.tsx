import type { ClientModule } from "claude-code";

const MARKS = ["·", "✢", "*", "✶", "✻", "✽", "✽", "✻", "✶", "*", "✢", "·"];
const FRAME_MS = 120;
const FRAMES_PER_LETTER = 2;
const LIT_LETTERS = 3;
const STEPS_BETWEEN_LIGHTS = 8;

/**
 * Looks like the line that Claude Code shows while Claude works: a mark that
 * grows and shrinks, and a light that runs through the label from right to left.
 * It stands still for a person who asked for less motion.
 *
 * It is a file of its own in the build, because Claude Code runs a `Client`
 * apart from the hooks. So it imports nothing, or the build would add a third
 * file for what both use. `claudeShimmer` is the color that Claude Code uses for
 * that light. Its types don't list it, but a tree can name any color of the theme.
 */
export const Spinner: ClientModule<{ readonly label: string }, number> = (
  { label },
  surface
) => {
  const { Text } = surface.elements;

  if (surface.state === undefined) {
    let frame = 0;
    surface.setState(frame);
    // oxlint-disable-next-line unicorn/no-array-method-this-argument -- This is a timer, not the method of an array.
    surface.every(FRAME_MS, () => {
      if (!surface.isMotionReduced) {
        frame += 1;
        surface.setState(frame);
      }
    });
  }

  const frame = surface.state ?? 0;
  const step = Math.floor(frame / FRAMES_PER_LETTER);
  const from = label.length - (step % (label.length + STEPS_BETWEEN_LIGHTS));
  const start = Math.max(from, 0);
  const end = Math.max(from + LIT_LETTERS, 0);
  const isStill = surface.isMotionReduced;

  return (
    <Text color="claude" maxLines={1} size="footnote" wrap="truncate-end">
      {isStill ? "✻" : MARKS[frame % MARKS.length]}{" "}
      {isStill ? (
        label
      ) : (
        <Text>
          {label.slice(0, start)}
          <Text color="claudeShimmer">{label.slice(start, end)}</Text>
          {label.slice(end)}
        </Text>
      )}
    </Text>
  );
};
