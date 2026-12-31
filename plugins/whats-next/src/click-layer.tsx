import type { ClientModule } from "claude-code";

type Point = { readonly x: number; readonly y: number };

const isWithin = (at: number, size: number, pressedAt: number) =>
  at >= 0 && at < Math.max(size, pressedAt + 1);

/**
 * Draws nothing, and tells the hooks when it is clicked: the left button goes
 * down on it, and comes up on it too. Until then, it keeps the pointer. So a
 * person who changed their mind can still move off the card and let go.
 *
 * Its state is where the left button went down. A variable would lose that,
 * because Claude Code can run this again between the two halves of a click, such
 * as when the window gets the focus. Then a new listener replaces the first one.
 *
 * That point can be past the last column or row, because the desktop app counts
 * only the whole ones. So the layer reaches at least as far as that point.
 *
 * It is a file of its own in the build and imports nothing, for the same reasons
 * as the spinner.
 */
export const ClickLayer: ClientModule<null, Point | null> = (
  _props,
  surface
) => {
  const { Box } = surface.elements;

  surface.onPointer(({ button, type, x, y }) => {
    if (type === "down") {
      surface.setState(button === "left" ? { x, y } : null);
    } else if (type === "up") {
      const pressed = surface.state ?? null;

      if (
        pressed !== null &&
        isWithin(x, surface.columns, pressed.x) &&
        isWithin(y, surface.rows, pressed.y)
      ) {
        surface.post("click");
      }

      surface.setState(null);
    }
  });

  return <Box />;
};
