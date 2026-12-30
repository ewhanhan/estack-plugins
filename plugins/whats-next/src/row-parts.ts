import type { Elements } from "claude-code";

import type { Suggestion } from "../plugin/types/index.d.ts";

export type Parts = Pick<
  Elements["desktop"],
  "Box" | "Button" | "Markdown" | "Text"
>;

export type Actions = {
  readonly dismiss: () => Promise<void>;
  readonly pick: (prompt: string) => Promise<void>;
  readonly toggle: () => Promise<void>;
};

/** The least width of a card, to fit a few words on a line. */
export const CARD_COLUMNS = 24;

/** The frame of a card. Cards beside each other share the width evenly. */
export const cardFrame = {
  borderColor: "promptBorder",
  borderDimColor: true,
  borderStyle: "round",
  flexDirection: "column",
  flexGrow: 1,
  minWidth: CARD_COLUMNS,
  width: 0,
} as const;

/** Keeps a label on one line. A label that is too long ends in "…". */
export const oneLine = {
  maxLines: 1,
  size: "footnote",
  wrap: "truncate-end",
} as const;

/** Whether a suggestion has more to show than its name. */
export const hasFullPrompt = ({ name, prompt }: Suggestion) => name !== prompt;

/** The button that picks a suggestion: 1, 2 or 3. */
export const pickButton = (
  { name, prompt }: Suggestion,
  index: number,
  pick: Actions["pick"]
) => ({
  hotkey: String(index + 1),
  key: `suggestion-${index}`,
  label: name,
  onPress: async () => {
    await pick(prompt);
  },
});

/** Shows or hides the full prompts. Its key follows those of three suggestions. */
export const toggleButton = (
  isExpanded: boolean,
  toggle: Actions["toggle"]
) => ({
  dimColor: true,
  hotkey: "4",
  key: "toggle",
  label: isExpanded ? "Less" : "More",
  onPress: toggle,
});

/** The button that hides the suggestions. */
export const dismissButton = (dismiss: Actions["dismiss"]) =>
  ({
    dimColor: true,
    hotkey: "0",
    key: "dismiss",
    label: "Dismiss",
    onPress: dismiss,
    role: "dismiss",
  }) as const;
