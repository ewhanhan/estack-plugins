import type { RenderElement, RenderNode, RenderSurface } from "claude-code";

type Props = NonNullable<Extract<RenderElement, { type: "Box" }>["props"]>;

const NAMED_SPACES = new Map<Props[string], number>([
  ["xs", 1],
  ["sm", 1],
  ["md", 2],
  ["lg", 3],
  ["xl", 4],
]);

const readSpace = (space: Props[string] = 0) =>
  NAMED_SPACES.get(space) ?? Number(space);

const readPadding = ({
  padding,
  paddingLeft,
  paddingRight,
  paddingX = padding,
}: Props) =>
  readSpace(paddingLeft ?? paddingX) + readSpace(paddingRight ?? paddingX);

const readText = (node: RenderNode): string => {
  // oxlint-disable-next-line anti-slop/no-runtime-typeof -- That is what tells text from an element.
  if (typeof node === "string") {
    return node;
  }

  return "children" in node ? (node.children ?? []).map(readText).join("") : "";
};

const isWrapped = (node: RenderNode) =>
  // oxlint-disable-next-line anti-slop/no-runtime-typeof -- That is what tells text from an element.
  typeof node !== "string" &&
  node.type === "Text" &&
  (node.props?.["wrap"] ?? "wrap") === "wrap";

const measureLongestWord = (text: string) =>
  Math.max(...text.split(/[^\S\u00A0]|[/-]/u).map((word) => word.length));

type Room = {
  readonly columns: number;
  readonly surface: RenderSurface;
};

/**
 * Lists the boxes of a drawing whose content has to be wider than they are, and says so
 * when the drawing has to be wider than the pane. It adds up the widths that the mod
 * asks for. A named space counts as the columns that a terminal and VS Code give it, and
 * the edge of a box as one in a terminal. In an app it is only a thin line. A box that may
 * shrink counts as its content, which would stick out of it.
 *
 * Text counts as 0, because it can break or be cut. Only in a row in an app does it
 * never break within a word, so there a text that wraps counts as its longest word.
 */
export const findTooWide = (
  drawing: RenderElement,
  { columns, surface }: Room
) => {
  const isApp = surface !== "terminal";
  const problems: string[] = [];

  const measure = (node: RenderNode): number => {
    // oxlint-disable-next-line anti-slop/no-runtime-typeof -- That is what tells text from an element.
    if (typeof node === "string") {
      return 0;
    }

    if (node.type === "Image") {
      return node.props.columns;
    }

    if (node.type === "Button") {
      return Math.max(0, ...(node.children ?? []).map(measure));
    }

    if (node.type !== "Box") {
      return 0;
    }

    const { children = [], props = {} } = node;
    const { borderStyle, columnGap, flexDirection, flexShrink, gap } = props;
    const isRow = flexDirection !== "column";

    const widths = children.map((child) =>
      isRow && isApp && isWrapped(child)
        ? measureLongestWord(readText(child))
        : measure(child)
    );

    const gaps = readSpace(columnGap ?? gap) * Math.max(0, widths.length - 1);

    const content = isRow
      ? widths.reduce((sum, width) => sum + width, gaps)
      : Math.max(0, ...widths);

    const edges = borderStyle === undefined || isApp ? 0 : 2;
    const needed = content + readPadding(props) + edges;
    const asked = Number(props["width"]);

    if (needed > asked) {
      problems.push(`${needed} columns in a box of ${asked}`);
    }

    const least = readSpace(props["minWidth"]);
    const isFixed = !Number.isNaN(asked) && Number(flexShrink ?? 0) === 0;

    return (
      Math.max(least, isFixed ? asked : needed) + readSpace(props["marginLeft"])
    );
  };

  const needed = measure(drawing);

  return needed > columns
    ? [...problems, `${needed} columns in a pane of ${columns}`]
    : problems;
};
