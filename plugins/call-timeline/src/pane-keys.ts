/** The id of the pane. */
export const PANE = "call-timeline";

/**
 * The key of a call's button, which is another one while the call is expanded.
 * Claude Code moves the focus to a key once it is drawn, so a key that is new makes
 * it wait for the new list.
 */
export const callKey = (id: string, isExpanded: boolean) =>
  `${isExpanded ? "expanded" : "call"}-${id}`;

/** The key of all that an expanded call shows. */
export const expandedKey = (id: string) => `card-${id}`;
