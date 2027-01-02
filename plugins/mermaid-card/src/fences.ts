import { fromMarkdown } from "mdast-util-from-markdown";
import { gfmTableFromMarkdown } from "mdast-util-gfm-table";
import { gfmTable } from "micromark-extension-gfm-table";

import { createCache } from "./cache.ts";

/**
 * A diagram that is in an item of a list, by its place in the message. One that `opensList`
 * is the first thing in the first item.
 */
export type Fence = {
  readonly end: number;
  readonly indent: number;
  readonly opensList: boolean;
  readonly source: string;
  readonly start: number;
};

/** A part of a message, with the columns that put it under the text of its item. */
export type Part<Diagram extends Fence> = { readonly indent: number } & (
  | {
      readonly fence: Diagram;
      readonly index: number;
      readonly kind: "diagram";
    }
  | { readonly kind: "markdown"; readonly text: string }
);

type Block = ReturnType<typeof fromMarkdown>["children"][number];

type List = Extract<Block, { type: "list" }>;

type Place = { readonly end: number; readonly start: number };

type Item = { readonly content: number; readonly number: number | null };

type Lists = {
  readonly blocks: readonly Place[];
  readonly diagrams: readonly Fence[];
  readonly items: ReadonlyMap<number, Item>;
  readonly tables: readonly Place[];
};

type Line = Place & {
  readonly goesOn: boolean;
  readonly isTable: boolean;
  readonly item: Item | undefined;
  readonly text: string;
};

type Piece = {
  readonly content: number;
  readonly indent: number;
  readonly isTable: boolean;
  readonly lines: string[];
  readonly wider: number;
};

const LANGUAGE = "mermaid";
const INDENTED_DIAGRAM = /[^`~\n](?:`{3,}|~{3,})[ \t]*mermaid/iu;
const CLOSING = /(?:^|\n)[ \t]*(?:`{3,}|~{3,})[ \t]*$/u;
const TAB = 4;
const MOST_MESSAGES = 20;

const messages = createCache<Lists>(MOST_MESSAGES, () => 1);

const readIndent = (line: string, most = Number.POSITIVE_INFINITY) => {
  let columns = 0;
  let length = 0;

  while (columns < most && (line[length] === " " || line[length] === "\t")) {
    columns += line[length] === "\t" ? TAB - (columns % TAB) : 1;
    length += 1;
  }

  return { columns, length };
};

const countSpaces = (line: string) => readIndent(line).columns;

const removeSpaces = (line: string, most: number) => {
  const { columns, length } = readIndent(line, most);

  return " ".repeat(Math.max(0, columns - most)) + line.slice(length);
};

const isBlank = (line: string) => line.trim() === "";

const readPlace = ({ position }: Pick<Block, "position">) => ({
  end: position?.end.offset ?? 0,
  lines: (position?.end.line ?? 0) - (position?.start.line ?? 0),
  start: position?.start.offset ?? 0,
});

const findLineStart = (message: string, place: number) =>
  message.lastIndexOf("\n", place - 1) + 1;

const readDiagram = (
  message: string,
  block: Extract<Block, { type: "code" }>,
  opensList: boolean
) => {
  const { end, lines, start } = readPlace(block);
  const source = block.value.replaceAll("\r\n", "\n");

  const isClosed =
    CLOSING.test(message.slice(start, end)) &&
    lines > source.split("\n").length;

  if (block.lang?.toLowerCase() !== LANGUAGE || !isClosed) {
    return [];
  }

  const before = message.slice(findLineStart(message, start), start);
  const indent = countSpaces(before.replaceAll(/[^\t]/gu, " "));

  return [{ end, indent, opensList, source, start } satisfies Fence];
};

const readItem = (
  { ordered, start: first }: List,
  item: List["children"][number],
  index: number
) => {
  const { end, start } = readPlace(item);
  const [block] = item.children;

  return {
    content: (block === undefined ? end : readPlace(block).start) - start,
    number: ordered === true ? (first ?? 1) + index : null,
  } satisfies Item;
};

const parseLists = (message: string) => {
  const blocks: Place[] = [];
  const diagrams: Fence[] = [];
  const items = new Map<number, Item>();
  const tables: Place[] = [];

  const readList = (list: List) => {
    for (const [index, item] of list.children.entries()) {
      const line = findLineStart(message, readPlace(item).start);

      if (!items.has(line)) {
        items.set(line, readItem(list, item, index));
      }

      for (const [place, block] of item.children.entries()) {
        if (block.type === "list") {
          readList(block);
        } else {
          blocks.push(readPlace(block));
        }

        if (block.type === "table") {
          tables.push(readPlace(block));
        } else if (block.type === "code") {
          const opensList = index === 0 && place === 0;
          diagrams.push(...readDiagram(message, block, opensList));
        }
      }
    }
  };

  const { children } = fromMarkdown(message, {
    extensions: [gfmTable()],
    mdastExtensions: [gfmTableFromMarkdown()],
  });

  for (const block of children) {
    if (block.type === "list") {
      readList(block);
    } else {
      blocks.push(readPlace(block));
    }
  }

  return { blocks, diagrams, items, tables } satisfies Lists;
};

const readLists = (message: string) => {
  const known = messages.get(message);

  if (known !== undefined) {
    return known;
  }

  const lists = parseLists(message);
  messages.add(message, lists);

  return lists;
};

const isInOne = (places: readonly Place[], { end, start }: Place) =>
  places.some((place) => place.start < end && place.end > start);

const beganBefore = (blocks: readonly Place[], { start }: Place) =>
  blocks.some((block) => block.start < start && block.end > start);

const readLines = (message: string) => {
  const { blocks, items, tables } = readLists(message);
  const lines: Line[] = [];
  let start = 0;

  for (const text of message.split("\n")) {
    const end = start + text.length;

    lines.push({
      end,
      start,
      text,
      goesOn: beganBefore(blocks, { end, start }),
      isTable: isInOne(tables, { end, start }),
      item: items.get(start),
    });

    start = end + 1;
  }

  return lines;
};

/**
 * Finds the Mermaid diagrams that are in a list.
 *
 * Claude Code offers the other ones to mods as a `CodeBlock`, so those aren't here. A fence
 * in a longer one is only text, and one that never closes isn't a diagram yet.
 *
 * Reading the Markdown of a long message takes a moment. So the last messages are kept, and
 * this looks first whether a diagram starts after the beginning of its line. One in a list
 * always does.
 */
export const findListDiagrams = (message: string) =>
  INDENTED_DIAGRAM.test(message) ? readLists(message).diagrams : [];

const startPiece = ({ item, text }: Line, isTable: boolean) => {
  const indent = countSpaces(text);
  const line = text.trimStart();
  const piece = { isTable, content: 0, indent: isTable ? 0 : indent, wider: 0 };
  const number = item?.number ?? null;

  if (item === undefined || number === null) {
    return { ...piece, lines: [line] } satisfies Piece;
  }

  const written = /^\d+/u.exec(line)?.[0] ?? "";
  const mark = line.slice(written.length, written.length + 1);
  const marker = `${number}${mark}`.padEnd(written.length + 1);

  return {
    ...piece,
    content: item.content,
    lines: [marker + line.slice(written.length + 1)],
    wider: marker.length - written.length - 1,
  } satisfies Piece;
};

const addLine = ({ content, indent, lines, wider }: Piece, text: string) => {
  const line = removeSpaces(text, indent);
  const isInItemOfPiece = wider > 0 && countSpaces(line) >= content;
  lines.push(isInItemOfPiece ? " ".repeat(wider) + line : line);
};

const splitPieces = (lines: readonly Line[]) => {
  const pieces: Piece[] = [];

  for (const line of lines) {
    const { text } = line;
    const piece = pieces.at(-1);

    if (isBlank(text)) {
      piece?.lines.push("");
    } else {
      const indent = countSpaces(text);

      const isLast =
        piece !== undefined && (line.goesOn || indent >= piece.indent);

      const outer = isLast && !piece.isTable ? piece.indent : indent;
      const isTable = line.isTable && outer > 0;

      if (isLast && piece.isTable === isTable) {
        addLine(piece, isTable ? text.trimStart() : text);
      } else {
        pieces.push(startPiece(line, isTable));
      }
    }
  }

  return pieces.map(
    ({ indent, lines: texts }) =>
      ({ indent, kind: "markdown", text: texts.join("\n").trimEnd() }) as const
  );
};

const setItemApart = (text: string) => {
  const lines = text.split("\n");

  if (!isBlank(lines.at(-2) ?? "")) {
    lines.splice(-1, 0, "");
  }

  return lines.join("\n");
};

/**
 * Takes a message apart around its diagrams. The first part has all before the first one.
 *
 * What comes after a diagram has the spaces of its item before it, and Markdown would take
 * it for code because of them. So those go away, and the part has them as its `indent`. A
 * line with fewer spaces belongs to a list further out, and starts a part of its own, unless
 * it goes on with the code or the text above it.
 *
 * Claude Code draws each part by itself, and that changes two things. A list would start
 * again with the number that is written in the message, which can be 1 for each item. So
 * the first item of a part gets the number that it has in the whole list. And a table would
 * be as wide as the window, however far to the right it is. So a table is a part without an
 * indent, which is also where Claude Code has the tables of a list.
 *
 * An item that starts with a diagram has only its mark left. Right under a line of text, a
 * mark alone would belong to that text, or make a heading of it. So an empty line goes
 * between them.
 */
export const splitMessage = <Diagram extends Fence>(
  message: string,
  fences: readonly Diagram[]
) => {
  const lines = readLines(message);

  const parts: Part<Diagram>[] = [
    {
      indent: 0,
      kind: "markdown",
      text: message.slice(0, fences[0]?.start).trimEnd(),
    },
  ];

  for (const [index, fence] of fences.entries()) {
    const end = fences[index + 1]?.start ?? message.length;

    const between = lines.flatMap((line) =>
      line.start > fence.end && line.start < end
        ? [
            {
              ...line,
              text: message.slice(line.start, Math.min(line.end, end)),
            },
          ]
        : []
    );

    parts.push(
      { fence, index, indent: fence.indent, kind: "diagram" },
      ...splitPieces(between)
    );
  }

  return parts.map((part, index) => {
    const next = parts[index + 1];

    return part.kind === "markdown" &&
      next?.kind === "diagram" &&
      next.fence.opensList
      ? { ...part, text: setItemApart(part.text) }
      : part;
  });
};
