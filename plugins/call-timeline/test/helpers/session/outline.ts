import { CONVERSATION } from "../../../src/pane-keys.ts";
import { listParts } from "./parts.ts";
import type { Part } from "./parts.ts";
import { FOLDER } from "./session.ts";

const SHOWN_LINES = 8;
const MOST_NATURAL_SPACES = 20;

const SESSION = String.raw`[\da-f]{8}`;
const HOME = new RegExp(`${FOLDER}/${SESSION}`, "gu");

const HOME_AS_NAME = new RegExp(
  `${FOLDER.replaceAll("/", "-")}-${SESSION}`,
  "gu"
);

const RESULTS_FOLDER = /\/[\da-f-]{36}\/tool-results/gu;
const RESULT_ID = /blob-\d+-\w+/gu;
const TASK_ID = /\(task \w+/gu;

/** Takes out what is another one in every session. */
export const hideChanging = (text: string) =>
  text
    .replaceAll(HOME, "/session")
    .replaceAll(HOME_AS_NAME, "-session")
    .replaceAll(RESULTS_FOLDER, "/(id)/tool-results")
    .replaceAll(RESULT_ID, "blob-(id)")
    .replaceAll(TASK_ID, "(task (id)");

/** Leaves out most of a long text, which would only hide what matters. */
export const shortenLines = (lines: readonly string[]) => {
  const left = lines.length - 2 * SHOWN_LINES;

  return left <= 1
    ? lines
    : [
        ...lines.slice(0, SHOWN_LINES),
        `(${left} lines)`,
        ...lines.slice(-SHOWN_LINES),
      ];
};

const writeBlock = (name: string, text: string) => [
  `[${name}]`,
  ...shortenLines(text.trimEnd().split("\n")).map((line) => `| ${line}`),
];

const writeText = ({ children, props }: Part): string =>
  props.text + children.map(writeText).join("");

const writeCode = ({ format, language, source, startLine }: Part["props"]) => {
  const spaces = source.length - source.trimEnd().length;

  const facts = [
    format ?? language ?? "code",
    ...(startLine === undefined ? [] : [`from line ${startLine}`]),
    ...(spaces > MOST_NATURAL_SPACES ? ["fills the card"] : []),
  ];

  return writeBlock(facts.join(", "), source);
};

const listTexts = (part: Part): readonly string[] =>
  part.type === "Text" ? [writeText(part)] : part.children.flatMap(listTexts);

/**
 * How long a call took, in its line. It is another one each time, and it isn't there when
 * the call was very short.
 */
export const DURATION = / \d+\.\ds(?= |$)/u;

/**
 * Reads the line of a call from its button. Claude Code passes on to VS Code only the
 * label, because that is what VS Code draws.
 */
export const readLine = (button: Part) => {
  const texts = listTexts(button).filter((text) => text !== "");

  return texts.length === 0 ? (button.props.label ?? "") : texts.join(" ");
};

const sortWords = (text: string) => text.split(" ").toSorted().join(" ");

const writeLine = (button: Part) => {
  const { key, label = "" } = button.props;

  if (key === CONVERSATION) {
    return [];
  }

  const line = readLine(button).replace(DURATION, "");
  const spoken = label.replace(DURATION, "");

  return sortWords(line) === sortWords(spoken)
    ? [line]
    : [line, `[as text: ${spoken}]`];
};

const writePart = (part: Part): readonly string[] => {
  const { children, props, type } = part;

  switch (type) {
    case "Button": {
      return writeLine(part);
    }

    case "Code": {
      return writeCode(props);
    }

    case "Image": {
      return [`[picture, ${props.columns} × ${props.rows}]`];
    }

    case "Markdown": {
      return writeBlock("markdown", props.text);
    }

    case "Text":
    case "words": {
      return [writeText(part)];
    }

    default: {
      return children.flatMap(writePart);
    }
  }
};

/**
 * Writes down what an expanded call shows, line by line, for a person to read. The line of
 * the call comes first, without its duration. The desktop app draws it, and a screen reader
 * reads the label of the button. When the two don't have the same words, both are there.
 *
 * It leaves out "Open subagent", which goes away some time after the subagent has finished.
 */
export const outline = (entry: Part) =>
  hideChanging(writePart(entry).join("\n"));

/** Whether a call shows anything below its line. */
export const hasDetails = (entry: Part) =>
  listParts(entry).some(({ children }) => {
    const button = children.findIndex(({ type }) => type === "Button");

    return (
      button !== -1 && children.slice(button + 1).flatMap(writePart).length > 0
    );
  });
