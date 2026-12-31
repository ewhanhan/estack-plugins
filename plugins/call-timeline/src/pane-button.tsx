import type { ElementTable, RenderChildren } from "claude-code";

import type { Call } from "../plugin/types/index.d.ts";
import type { Conversation } from "./conversation.ts";
import { callKey } from "./pane-keys.ts";

type CallButtonProps = {
  readonly call: Call;
  readonly children: RenderChildren;
  /** Whether the keyboard starts here when the person goes to the pane. */
  readonly hasAutoFocus: boolean;
  readonly isExpanded: boolean;
  /** What to call it where its children aren't drawn. Otherwise that is their text. */
  readonly label?: string;
  readonly onToggle: () => Promise<void>;
  readonly parts: Pick<ElementTable, "Button">;
};

/** What expands a call when it is pressed, or collapses it. */
export const CallButton = ({
  call,
  children,
  hasAutoFocus,
  isExpanded,
  label,
  onToggle,
  parts: { Button },
}: CallButtonProps) => (
  <Button
    key={callKey(call.id, isExpanded)}
    {...(hasAutoFocus && { autoFocus: true })}
    {...(label !== undefined && { label })}
    onPress={onToggle}
    plain
  >
    {children}
  </Button>
);

/** What the button of an expanded call says, by the conversation that it opens. */
export const labelConversation = ({ agentId }: Conversation) =>
  agentId === undefined ? "← Back to Claude" : "Open subagent →";
