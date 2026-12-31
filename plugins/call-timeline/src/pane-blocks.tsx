import type { ElementTable } from "claude-code";

import type { Block } from "./blocks.ts";
import { keepTogether } from "./text.ts";

export type DetailParts = Pick<
  ElementTable,
  "Box" | "Code" | "Image" | "Link" | "Markdown" | "Text"
>;

const MAX_IMAGE_ROWS = 20;
const OPEN_LABEL = keepTogether("Open picture");

type Size = { readonly height: number; readonly width: number };

/**
 * Fits a picture in a room that many columns wide, and keeps its shape. It is
 * drawn at its own size when there is room.
 */
export const fitImage = ({ height, width }: Size, room: number, cell: Size) => {
  const scale = Math.min(
    1,
    (room * cell.width) / width,
    (MAX_IMAGE_ROWS * cell.height) / height
  );

  return {
    columns: Math.max(1, Math.round((width * scale) / cell.width)),
    rows: Math.max(1, Math.round((height * scale) / cell.height)),
  };
};

type DetailProps = {
  readonly block: Block;
  /** The size of a cell, for the shape of pictures. */
  readonly cellPixels: Size;
  /** The width there is for it. */
  readonly columns: number;
  readonly parts: DetailParts;
};

/** One part of what an expanded call shows. */
export const Detail = ({
  block,
  cellPixels,
  columns,
  parts: { Box, Code, Image, Link, Markdown, Text },
}: DetailProps) => {
  switch (block.kind) {
    case "code": {
      const { kind: _kind, ...props } = block;

      return <Code {...props} />;
    }

    case "diff": {
      return <Code format="diff" path={block.path} source={block.source} />;
    }

    case "image": {
      const { caption, drawing, href } = block;

      return (
        <Box flexDirection="column">
          {drawing === null ? null : (
            <Image
              {...fitImage(drawing, columns, cellPixels)}
              alt={drawing.alt}
              source={{ png: drawing.png }}
            />
          )}
          <Text>
            <Text dimColor>{caption}</Text>
            {href === null ? null : <Text dimColor> · </Text>}
            {href === null ? null : (
              <Link href={href}>
                <Text color="suggestion">{OPEN_LABEL}</Text>
              </Link>
            )}
          </Text>
        </Box>
      );
    }

    case "note": {
      return <Text dimColor>{block.text}</Text>;
    }

    case "output": {
      return <Text>{block.text}</Text>;
    }

    case "prose": {
      return <Markdown text={block.text} />;
    }

    default: {
      return block satisfies never;
    }
  }
};
