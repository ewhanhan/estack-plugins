import type { Elements, RenderElement, ThemeKey } from "claude-code";

import type { Kind, Row, Suggestion } from "../plugin/types/index.d.ts";

/** What a row is drawn with. `Client` is null where a click layer can't run. */
export type Parts = Pick<
  Elements["desktop"],
  "Box" | "Button" | "Markdown" | "Text"
> & { readonly Client: Elements["desktop"]["Client"] | null };

/** A row that has at least one suggestion. */
export type FilledRow = Row & {
  readonly suggestions: readonly [Suggestion, ...Suggestion[]];
};

/**
 * What there is to draw. `waiting` is before the first suggestions, and
 * `refreshing` is while new ones are asked for and the old ones are still there.
 * `loading` is the line that says so.
 */
export type Content =
  | { readonly state: "waiting"; readonly loading: RenderElement }
  | {
      readonly state: "refreshing";
      readonly loading: RenderElement;
      readonly row: FilledRow;
    }
  | { readonly state: "ready"; readonly row: FilledRow };

export type FilledContent = Extract<Content, { readonly row: FilledRow }>;

export type Actions = {
  readonly dismiss: () => Promise<void>;
  readonly pick: (prompt: string) => Promise<void>;
  readonly toggle: () => Promise<void>;
};

/**
 * The icon before a name in the terminal, in a color of the person's theme. U+FE0E
 * asks for plain text where a character can also be an emoji. The others go
 * without it: after "✎", the terminal prints it as `<U+FE0E>`.
 */
export const KIND_ICONS: Readonly<
  Record<Kind, { readonly color: ThemeKey; readonly icon: string }>
> = {
  add: { color: "suggestion", icon: "✚" },
  design: { color: "suggestion", icon: "◐" },
  data: { color: "suggestion", icon: "⛁" },
  setup: { color: "suggestion", icon: "⚙\uFE0E" },
  fix: { color: "error", icon: "⚒\uFE0E" },
  security: { color: "error", icon: "⛨" },
  speed: { color: "warning", icon: "↯" },
  test: { color: "success", icon: "⚗\uFE0E" },
  run: { color: "success", icon: "▶\uFE0E" },
  look: { color: "planMode", icon: "◎" },
  compare: { color: "planMode", icon: "⚖\uFE0E" },
  plan: { color: "planMode", icon: "≡" },
  search: { color: "planMode", icon: "⌕" },
  docs: { color: "claude", icon: "✎" },
  clean: { color: "claude", icon: "✂\uFE0E" },
  undo: { color: "claude", icon: "↺" },
  commit: { color: "merged", icon: "↑" },
  deploy: { color: "merged", icon: "⇧" },
  go: { color: "suggestion", icon: "→" },
  other: { color: "inactive", icon: "•" },
};

/** The least width of a card in the terminal, to fit a few words on a line. */
export const CARD_COLUMNS = 24;

/**
 * The frame of a card in the terminal, which lights up under the mouse. Cards
 * beside each other share the width evenly.
 */
export const cardFrame = {
  borderColor: "promptBorder",
  borderDimColor: true,
  borderStyle: "round",
  flexDirection: "column",
  flexGrow: 1,
  hover: { borderColor: "suggestion", borderDimColor: false },
  minWidth: CARD_COLUMNS,
  width: 0,
} as const;

/**
 * Underlines a name, like a link, while the mouse is over the Box around it and
 * its prompt, to show that a click picks it. In an app without a click layer, it
 * shows where to click, because only the name works there. VS Code doesn't draw it,
 * but lights up the button itself. Claude Code refuses it when no Box around the
 * name has a `key`.
 */
export const underlineOnHover = { hover: { underline: true } } as const;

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
  hotkey: "4",
  key: "toggle",
  label: isExpanded ? "Less" : "More",
  onPress: toggle,
});

/** The button that hides the suggestions. */
export const dismissButton = (dismiss: Actions["dismiss"]) =>
  ({
    hotkey: "0",
    key: "dismiss",
    label: "Dismiss",
    onPress: dismiss,
    role: "dismiss",
  }) as const;
