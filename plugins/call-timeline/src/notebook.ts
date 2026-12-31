const CELL_BREAK = /\n(?=<cell id=")/u;

const CELL_START =
  /^<cell id="[^"]*">(?:<cell_type>\w+<\/cell_type>)?(?:<language>[^<]*<\/language>)?/u;

const CELL_END = /<\/cell id="[^"]*">\s*/u;
const LANGUAGE = /^<cell id="[^"]*"><language>(?<name>[^<]*)<\/language>/mu;

/**
 * Reads the cells of a notebook from the text that Claude gets of it, where each is
 * between tags and what it printed comes after it. Only that text is always there:
 * behind an app, Claude Code empties the cells of a saved result. It names the language
 * unless that is Python.
 */
export const readCells = (text: string) => ({
  language: LANGUAGE.exec(text)?.groups?.["name"] ?? "python",
  source: text
    .split(CELL_BREAK)
    .map((cell) =>
      cell.replace(CELL_START, "").replace(CELL_END, "\n\n").trimEnd()
    )
    .filter((cell) => cell !== "")
    .join("\n\n"),
});
