import type { ButtonProps } from "claude-code";

import type { WithElements } from "./code-card.tsx";
import type { Settings } from "./settings.ts";

type CopyButtonProps = WithElements &
  Pick<ButtonProps, "onPress"> &
  Pick<Settings, "showLabels"> & {
    readonly id: string;
    readonly isCopied: boolean;
    readonly label: string;
  };

const write = (icon: string, label: string, showLabels: boolean) =>
  showLabels ? ` ${icon} ${label} ` : ` ${icon} `;

/**
 * A button that turns into "copied" after a press.
 *
 * Claude Code fills the whole label under the pointer, with its outer spaces.
 * "Copied" is filled in the same way. The button always has at least the width of
 * "copied", so that a long command beside it doesn't wrap anew after a press.
 */
export const CopyButton = ({
  elements: { Box, Button, Text },
  id,
  isCopied,
  label,
  onPress,
  showLabels,
}: CopyButtonProps) => {
  const copied = write("✓", "copied", showLabels);

  return (
    <Box justifyContent="flex-end" minWidth={copied.length}>
      {isCopied ? (
        <Text color="success" inverse>
          {copied}
        </Text>
      ) : (
        <Button
          dimColor
          hover={{ color: "suggestion", dimColor: false }}
          key={id}
          label={write("⧉", label, showLabels)}
          onPress={onPress}
          plain
        />
      )}
    </Box>
  );
};
