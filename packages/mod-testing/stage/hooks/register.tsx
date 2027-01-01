import type { Elements, Register, RenderElement } from "claude-code";

import type { Site } from "../../src/mod.ts";
import { CLIENTS } from "./clients.tsx";

type Drawing = { readonly site: Site; readonly tree: RenderElement };

const PANE = "stage";
const HANDLES = new Set(["image", "part", "press"]);

let asked = 0;

const nameRoom = () => {
  asked += 1;

  return `room-${String(asked).padStart(4, "0")}.json`;
};

const ignore = () => null;

const parse = (
  text: string,
  {
    Button,
    Client,
    Select,
  }: Pick<Elements["terminal"], "Button" | "Client" | "Select">
) => {
  const revive = (key: string, value: RenderElement | null) => {
    if (HANDLES.has(key)) {
      return null;
    }

    if (value?.type === "Button") {
      const { children = [], props } = value;

      return h(Button, { ...props, onPress: ignore }, ...children);
    }

    if (value?.type === "Client") {
      const { module, ...props } = value.props;

      return CLIENTS[module]?.(Client, props);
    }

    return value?.type === "Select"
      ? h(Select, { ...value.props, onSelect: ignore })
      : value;
  };

  // SAFETY: `src/pictures/terminal.ts` wrote the text.
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- See above.
  return JSON.parse(text, revive) as Drawing;
};

/**
 * A mod for `src/pictures/terminal.ts`. It shows a drawing from a file, above the prompt box
 * or in a pane that its command `/stage` opens. The buttons, the lists and the `Client`s in
 * it have to belong to the mod that shows them, so it makes them again, and the buttons and
 * the lists do nothing.
 *
 * Beside the drawing it writes how much room Claude Code gives it, in a new file each time.
 * Claude Code can ask it to draw again before it has answered. So in a single file, the older
 * room could be written last.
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

  on(
    "ui.render",
    { component: "Pane", requestId: PANE, surface: "terminal" },
    async ($, event) => {
      const file = nameRoom();
      const folder = (await $.env.get("STAGE_FOLDER")) ?? "";
      const { bodyColumns: columns, placement, scroll } = event.props;

      await $.fs.write(
        `${folder}/${file}`,
        JSON.stringify({ columns, placement, rows: scroll.bodyRows })
      );

      const text = await $.fs.read(`${folder}/drawing.json`);

      return parse(text, $.ui.resolve(event)).tree;
    }
  );

  on(
    "ui.render",
    { component: "AbovePrompt", surface: "terminal" },
    async ($, event, next) => {
      const file = nameRoom();
      const folder = (await $.env.get("STAGE_FOLDER")) ?? "";
      const text = await $.fs.read(`${folder}/drawing.json`);
      const { site, tree } = parse(text, $.ui.resolve(event));

      if (site.component === "Pane") {
        return await next(event);
      }

      const { bodyColumns: columns, maxRows: rows } = event.props;
      await $.fs.write(`${folder}/${file}`, JSON.stringify({ columns, rows }));

      return tree;
    }
  );
};
