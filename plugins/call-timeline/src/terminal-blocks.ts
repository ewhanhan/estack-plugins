import { prose } from "./blocks.ts";
import type { Block } from "./blocks.ts";

const MARGIN = /^[\s>]*/u;
const LIST_MARKERS = /^(?:(?:[*+-]|\d+[.)])\s+)+/u;
const FENCE = /^(?:`{3,}|~{3,})/u;
const CELL_EDGE = /(?<!\\)\|/u;
const DELIMITER = /^:?-+:?$/u;
const BOLD = "**";

const WIDE =
  /[\p{Emoji_Presentation}\p{Script=Han}\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}\u3000-\u303F\uFF01-\uFF60]/gu;

const MIN_CELL_COLUMNS = 3;
const PADDING_COLUMNS = 2;
const LINE_COLUMNS = 1;

type Row = readonly string[];

const readMargin = (line: string) => MARGIN.exec(line)?.[0] ?? "";

const readRow = (line: string) => {
  const cells = line.slice(readMargin(line).length).trim().split(CELL_EDGE);
  const start = cells[0] === "" ? 1 : 0;
  const end = cells.at(-1) === "" ? -1 : cells.length;

  return cells.slice(start, end).map((cell) => cell.trim());
};

const isHead = (line: string, next = "") => {
  if (!line.includes("|") || !next.includes("|")) {
    return false;
  }

  const delimiters = readRow(next);

  return (
    delimiters.length === readRow(line).length &&
    delimiters.every((cell) => DELIMITER.test(cell))
  );
};

const followFence = (open: string, line: string) => {
  const text = line.slice(readMargin(line).length).replace(LIST_MARKERS, "");
  const fence = FENCE.exec(text)?.[0] ?? "";
  const rest = text.slice(fence.length);

  if (open === "") {
    return rest.includes("`") ? "" : fence;
  }

  return fence.startsWith(open) && rest.trim() === "" ? "" : open;
};

const findTables = (lines: readonly string[]) => {
  const tables: { readonly end: number; readonly start: number }[] = [];
  let fence = "";

  for (const [start, line] of lines.entries()) {
    const isBelowTable = start >= (tables.at(-1)?.end ?? 0);
    fence = followFence(fence, line);

    if (isBelowTable && fence === "" && isHead(line, lines[start + 1])) {
      const below = lines.slice(start + 2);
      const rowCount = below.findIndex((row) => !row.includes("|"));

      tables.push({
        end: rowCount === -1 ? lines.length : start + 2 + rowCount,
        start,
      });
    }
  }

  return tables;
};

const measureText = (text: string) => text.replaceAll(WIDE, "00").length;

const measureTable = (head: Row, rows: readonly Row[]) => {
  const widths = head.map((_, index) =>
    Math.max(
      MIN_CELL_COLUMNS,
      ...[head, ...rows].map((cells) => measureText(cells[index] ?? ""))
    )
  );

  return (
    widths.reduce((sum, width) => sum + width, LINE_COLUMNS) +
    widths.length * (PADDING_COLUMNS + LINE_COLUMNS)
  );
};

const writeCell = (name: string, value: string) => {
  const isBold = name.startsWith(BOLD) && name.endsWith(BOLD);
  const label = isBold ? name.slice(BOLD.length, -BOLD.length) : name;
  const line = label === "" ? value : `${BOLD}${label}:${BOLD} ${value}`;

  return line.replaceAll(String.raw`\|`, "|");
};

const writeRows = (head: Row, rows: readonly Row[]) =>
  (rows.length === 0 ? [[]] : rows).flatMap((cells: Row) => [
    "",
    ...head
      .map((name, index) => writeCell(name, cells[index] ?? ""))
      .filter(Boolean),
  ]);

const rewriteTables = (text: string, columns: number) => {
  const lines = text.split("\n");

  for (const { end, start } of findTables(lines).toReversed()) {
    const [first = "", , ...others] = lines.slice(start, end);
    const margin = readMargin(first);
    const head = readRow(first);
    const rows = others.map(readRow);

    if (margin.length + measureTable(head, rows) > columns) {
      lines.splice(
        start,
        end - start,
        ...[...writeRows(head, rows), ""].map((line) => `${margin}${line}`)
      );
    }
  }

  return lines.join("\n");
};

/**
 * Changes what a call shows to what a terminal draws best, in that many columns.
 *
 * Claude Code makes a table of Markdown as wide as it wants to be, up to the width of the
 * whole window. In a pane, which is narrower, its lines then break and it falls apart. So
 * a table that is too wide becomes a paragraph for each row, with the name of the column
 * before each cell. That is longer, so it is cut again.
 */
export const fitToTerminal = (blocks: readonly Block[], columns: number) =>
  blocks.flatMap<Block>((block) => {
    if (block.kind !== "prose") {
      return [block];
    }

    const text = rewriteTables(block.text, columns);

    return text === block.text ? [block] : prose(text);
  });
