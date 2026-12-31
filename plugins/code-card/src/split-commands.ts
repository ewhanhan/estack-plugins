import { forEachChild, parse } from "unbash";
import type { Script, SyntaxNode } from "unbash";

export type Line = {
  readonly kind: "command" | "note";
  readonly text: string;
};

type Range = Pick<SyntaxNode, "end" | "pos">;

const SHELLS = new Set(["bash", "sh", "shell", "zsh"]);

const SETS_STATE = new Set([
  "alias",
  "declare",
  "eval",
  "export",
  "local",
  "read",
  "readonly",
  "set",
  "setopt",
  "shopt",
  "trap",
  "typeset",
  "unset",
]);

const LAST_RESULTS = new Set(["$?", "$!"]);
const PROMPT_END = /[$%❯]$/u;
const NOTE = /^\s*(?:#|$)/u;
const PLACEHOLDER = /(?<!<)<[a-z][^<>"'`\\\n]*>/giu;

const listNodes = (node: SyntaxNode): readonly SyntaxNode[] => {
  const nodes = [node];

  forEachChild(node, (child) => {
    nodes.push(...(child.type === "Script" ? [child] : listNodes(child)));
  });

  return nodes;
};

const keepsBlockWhole = (node: SyntaxNode) => {
  if (node.type === "Script") {
    return node.shebang !== undefined || (node.errors ?? []).length > 0;
  }

  if (node.type === "Command") {
    return (
      node.name === undefined ||
      SETS_STATE.has(node.name.value) ||
      PROMPT_END.test(node.name.value)
    );
  }

  if (node.type === "SimpleExpansion") {
    return LAST_RESULTS.has(node.text);
  }

  if (node.type === "HereDoc") {
    return node.closing === undefined;
  }

  return node.type === "Function";
};

const listCommandRanges = (script: Script, nodes: readonly SyntaxNode[]) => [
  ...script.commands,
  ...nodes.flatMap((node) =>
    node.type === "HereDoc" && node.closing !== undefined
      ? [{ end: node.closing.end, pos: node.pos }]
      : []
  ),
];

const hideLineBreaks = (source: string, ranges: readonly Range[]) => {
  let hidden = source;

  for (const { end, pos } of ranges) {
    hidden =
      hidden.slice(0, pos) +
      hidden.slice(pos, end).replaceAll("\n", " ") +
      hidden.slice(end);
  }

  return hidden;
};

const cutLines = (source: string, hidden: string) => {
  const lines: Line[] = [];
  let start = 0;

  for (const line of hidden.split("\n")) {
    lines.push({
      kind: NOTE.test(line) ? "note" : "command",
      text: source.slice(start, start + line.length),
    });
    start += line.length + 1;
  }

  return lines;
};

const hidePlaceholders = (source: string) =>
  source.replaceAll(PLACEHOLDER, (text) => "x".repeat(text.length));

/**
 * Splits a shell block into its commands, and the comments and empty lines
 * between them. Commands on the same line stay together.
 *
 * Gives null for a block to copy as a whole: one in another language, one with a
 * single command, or one where a command may do something else without the
 * others. That is when the block sets a variable or an option, defines a
 * function, reads the result of the last command, or shows prompts with their
 * output. It is also when the parser finds a mistake, as it can in zsh code,
 * because it knows only bash. To keep a block whole costs little, but half a
 * command can do harm.
 *
 * `cd` and `source` are exceptions. They are too common before commands that
 * people want one by one.
 *
 * The parser reports where each command starts and ends. A line break outside of
 * all commands is where the block is split. Three things need care:
 *
 * - The text of a heredoc is reported apart from its command.
 * - Positions in a nested script, such as `$(…)`, can count from another text. The
 *   command around it covers it, so only its errors are looked at.
 * - The parser would read a placeholder such as `<name>` as two redirections, so
 *   it gets a word of the same length instead.
 */
export const splitCommands = (language: string, source: string) => {
  if (!SHELLS.has(language)) {
    return null;
  }

  const script = parse(hidePlaceholders(source));
  const nodes = listNodes(script);

  if (nodes.some(keepsBlockWhole)) {
    return null;
  }

  const lines = cutLines(
    source,
    hideLineBreaks(source, listCommandRanges(script, nodes))
  );

  return lines.filter(({ kind }) => kind === "command").length > 1
    ? lines
    : null;
};
