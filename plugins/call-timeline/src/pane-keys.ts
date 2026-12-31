/** The id of the pane. */
export const PANE = "call-timeline";

/** The key of the filter above the calls. */
export const FILTER = "filter";

/**
 * The key of a call's button, which is another one while the call is expanded.
 * Claude Code moves the focus to a key once it is drawn, so a key that is new makes
 * it wait for the new list.
 */
export const callKey = (id: string, isExpanded: boolean) =>
  `${isExpanded ? "expanded" : "call"}-${id}`;

/** The key of the button that opens another conversation. Only one call has it. */
export const CONVERSATION = "conversation";

/** The key of all that the list has for a call. It changes for the same reason. */
export const entryKey = (id: string, isExpanded: boolean) =>
  `${isExpanded ? "expanded-entry" : "entry"}-${id}`;
