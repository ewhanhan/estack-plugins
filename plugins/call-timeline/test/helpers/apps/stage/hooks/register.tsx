import type { Register, RenderElement } from "claude-code";

const PANE = "stage";
const HANDLES = new Set(["image", "part", "press"]);

const ignore = () => null;

/**
 * A mod for `test/helpers/apps/terminal.ts`. Its command `/stage` opens a pane that shows a drawing
 * from a file. The buttons and the lists in it have to belong to the mod that shows
 * them, so it makes them again, and they do nothing. Beside the drawing it writes how
 * much room Claude Code gives the pane.
 */
export const register: Register = (on) => {
  on("session.start", async ($, event, next) => {
    await $.command.register({
      name: "stage",
      description: "Show the drawing in the folder that STAGE_FOLDER names",
    });

    return await next(event);
  });

  on("command.run", { command: "stage" }, async ($) => {
    const title = (await $.env.get("STAGE_TITLE")) ?? "";
    await $.ui.open({ id: PANE, title });

    return { text: "" };
  });

  on("ui.render", { component: "Pane", requestId: PANE }, async ($, event) => {
    const { Button, Select } = $.ui.resolve(event);
    const folder = (await $.env.get("STAGE_FOLDER")) ?? "";
    const { bodyColumns: columns, placement, scroll } = event.props;

    await $.fs.write(
      `${folder}/room.json`,
      JSON.stringify({ columns, placement, rows: scroll.bodyRows })
    );

    // oxlint-disable-next-line unicorn/consistent-function-scoping -- The table of elements is only known here.
    const revive = (key: string, value: RenderElement | null) => {
      if (HANDLES.has(key)) {
        return null;
      }

      if (value?.type === "Button") {
        const { children = [], props } = value;

        return h(Button, { ...props, onPress: ignore }, ...children);
      }

      return value?.type === "Select"
        ? h(Select, { ...value.props, onSelect: ignore })
        : value;
    };

    const drawing = await $.fs.read(`${folder}/drawing.json`);

    // SAFETY: `test/helpers/apps/terminal.ts` writes a drawing there.
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- See above.
    return JSON.parse(drawing, revive) as RenderElement;
  });
};
