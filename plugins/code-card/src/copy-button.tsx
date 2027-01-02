import type { ButtonProps } from "claude-code";

import type { WithElements } from "./code-card.tsx";
import type { Settings } from "./settings.ts";

type CopyButtonProps = WithElements &
  Pick<ButtonProps, "onPress"> &
  Pick<Settings, "showLabels" | "useNerdFont"> & {
    readonly id: string;
    readonly label: string;
  };

type CopiedMarkProps = WithElements & Pick<Settings, "showLabels">;

const COPY_ICON = "⧉";
const NERD_FONT_COPY_ICON = "\u{F0C5}";

const write = (icon: string, label: string, showLabels: boolean) =>
  showLabels ? ` ${icon} ${label} ` : ` ${icon} `;

const writeCopied = (showLabels: boolean) => write("✓", "copied", showLabels);

/**
 * A copy button. It has at least the width of the mark that takes its place after a press,
 * so that a long command beside it doesn't wrap anew.
 */
export const CopyButton = ({
  elements: { Box, Button },
  id,
  label,
  onPress,
  showLabels,
  useNerdFont,
}: CopyButtonProps) => {
  const icon = useNerdFont ? NERD_FONT_COPY_ICON : COPY_ICON;

  return (
    <Box justifyContent="flex-end" minWidth={writeCopied(showLabels).length}>
      <Button
        dimColor
        hover={{ color: "suggestion", dimColor: false }}
        key={id}
        label={write(icon, label, showLabels)}
        onPress={onPress}
        plain
      />
    </Box>
  );
};

/**
 * What is in the place of a copy button for a moment after a press. Claude Code fills the
 * whole label of a button under the pointer, with its outer spaces, and this looks the same.
 */
export const CopiedMark = ({
  elements: { Text },
  showLabels,
}: CopiedMarkProps) => (
  <Text color="success" inverse>
    {writeCopied(showLabels)}
  </Text>
);
