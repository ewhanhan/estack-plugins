import { describe, expect, it } from "vite-plus/test";

import { findListDiagrams, splitMessage } from "./fences.ts";

const DIAGRAM = ["```mermaid", "pie", '  "Dogs" : 3', "```"];
const SOURCE = 'pie\n  "Dogs" : 3';

const indent = (lines: readonly string[], spaces: number) =>
  lines.map((line) => " ".repeat(spaces) + line);

const listTexts = (lines: readonly string[]) => {
  const message = lines.join("\n");

  return splitMessage(message, findListDiagrams(message)).flatMap((part) =>
    part.kind === "markdown" ? [[part.indent, part.text]] : []
  );
};

describe(findListDiagrams, () => {
  it.each([
    ["an item", ["- One:", "", ...indent(DIAGRAM, 2)], 2],
    ["a numbered item", ["10. Ten:", "", ...indent(DIAGRAM, 4)], 4],
    ["an item of an item", ["- One", "  - Two:", "", ...indent(DIAGRAM, 4)], 4],
    [
      "the line of its item",
      [`- ${DIAGRAM[0]}`, ...indent(DIAGRAM.slice(1), 2)],
      2,
    ],
    ["an item, with more spaces", ["- One:", "", ...indent(DIAGRAM, 4)], 4],
    [
      "tildes",
      ["- One:", "", "  ~~~ Mermaid", "  pie", '    "Dogs" : 3', "  ~~~~"],
      2,
    ],
    ["an item, with tabs", ["- One:", "", ...DIAGRAM.map((l) => `\t${l}`)], 4],
    [
      "an item, with a tab in it",
      ["- One:", "  ```mermaid", "  pie", '\t"Dogs" : 3', "  ```"],
      2,
    ],
    [
      "an item after other code",
      ["- One:", "  ```ts", "  a", "  ```", ...indent(DIAGRAM, 2)],
      2,
    ],
  ])("finds a diagram in %s", (_, lines, columns) => {
    const found = findListDiagrams(lines.join("\n"));

    expect(found).toMatchObject([{ indent: columns, source: SOURCE }]);
  });

  it.each([
    ["outside a list", DIAGRAM],
    ["after a list", ["- One", "", "Two:", "", ...DIAGRAM]],
    ["that isn't closed", ["- One:", ...indent(DIAGRAM.slice(0, -1), 2)]],
    [
      "that isn't closed, with an empty line",
      ["- One:", ...indent(DIAGRAM.slice(0, -1), 2), "", ""],
    ],
    [
      "that has only a shorter fence at its end",
      ["- One:", "  ````mermaid", ...indent(DIAGRAM.slice(1), 2)],
    ],
    [
      "under a number that is part of the text above it",
      ["Text", "10. Ten:", "", ...indent(DIAGRAM, 4)],
    ],
    [
      "that ends with its item",
      ["- One:", "  ```mermaid", "  pie", "Two", "```"],
    ],
    [
      "that is an example in a longer fence",
      ["- One:", "  ````md", ...indent(DIAGRAM, 2), "  ````"],
    ],
    ["in a line of text", ["- One: ```mermaid```", "- ```mermaid``` too"]],
    ["in another language", ["- One:", "  ```mermaid-js", "  pie", "  ```"]],
  ])("finds no diagram %s", (_, lines) => {
    expect(findListDiagrams(lines.join("\n"))).toStrictEqual([]);
  });

  it("finds only the diagram in the list when there is one outside, too", () => {
    const message = [...DIAGRAM, "", "- One:", ...indent(DIAGRAM, 2)];

    expect(findListDiagrams(message.join("\n"))).toMatchObject([
      { indent: 2, source: SOURCE },
    ]);
  });

  it("finds a diagram in lines that end as in Windows", () => {
    const message = ["- One:", ...indent(DIAGRAM, 2), "- Two"].join("\r\n");
    const [found] = findListDiagrams(message);

    expect(found?.source).toBe(SOURCE);
    expect(message.slice(found?.end)).toBe("\r\n- Two");
  });

  it("gives the place of a diagram in the message", () => {
    const message = ["- One:", "", ...indent(DIAGRAM, 2), "", "Two"].join("\n");

    const places = findListDiagrams(message).map(({ end, start }) =>
      message.slice(start, end)
    );

    expect(places).toStrictEqual([indent(DIAGRAM, 2).join("\n").trimStart()]);
  });
});

describe(splitMessage, () => {
  it("keeps all text, each part under its own item", () => {
    const message = [
      "Steps:",
      "",
      "- One",
      "  - Two:",
      "",
      ...indent(DIAGRAM, 4),
      "",
      "    After two.",
      "",
      "  After one.",
      "- Three",
      "",
      ...indent(DIAGRAM, 2),
      "",
      "End.",
    ].join("\n");

    const parts = splitMessage(message, findListDiagrams(message)).map((part) =>
      part.kind === "markdown"
        ? [part.indent, part.text]
        : [part.indent, `diagram ${part.index}`]
    );

    expect(parts).toStrictEqual([
      [0, "Steps:\n\n- One\n  - Two:"],
      [4, "diagram 0"],
      [4, "After two."],
      [2, "After one."],
      [0, "- Three"],
      [2, "diagram 1"],
      [0, "End."],
    ]);
  });

  it.each([
    ["all have a 1", ["1. One", "1. Two"], "3. Three\n1. Four"],
    ["starts later", ["4. One", "4. Two"], "6. Four\n1. Five"],
    ["leaves one out", ["1. One", "3. Two"], "3. Four\n1. Five"],
  ])("counts on in a list whose numbers %s", (_, before, after) => {
    const items = [...before, ...indent(DIAGRAM, 3)];
    const written = after.replace(/^\d/u, "1");

    expect(listTexts([...items, written]).at(-1)).toStrictEqual([0, after]);
  });

  it("leaves the numbers of a list alone that starts in an item", () => {
    const lines = ["- One:", ...indent(DIAGRAM, 2), "- 5. Five"];

    expect(listTexts(lines).at(-1)).toStrictEqual([0, "- 5. Five"]);
  });

  it("starts again in a list after a line of text, and in one with other marks", () => {
    const first = ["1. One", ...indent(DIAGRAM, 3)];

    expect(listTexts([...first, "Text", "", "1. Two"]).at(-1)).toStrictEqual([
      0,
      "Text\n\n1. Two",
    ]);
    expect(listTexts([...first, "1) Two"]).at(-1)).toStrictEqual([0, "1) Two"]);
  });

  it("counts from the start of the list that a diagram is in", () => {
    const first = ["1. One", ...indent(DIAGRAM, 3), "Text", ""];
    const second = ["1. New one", ...indent(DIAGRAM, 3), "1. New two"];

    expect(listTexts([...first, ...second]).at(-1)).toStrictEqual([
      0,
      "2. New two",
    ]);
  });

  it("keeps the content of an item whose number gets longer", () => {
    const nine = Array.from({ length: 9 }, () => "1. Item");
    const last = ["1. Ten", "", "   More", "1. Eleven"];
    const texts = listTexts([...nine, ...indent(DIAGRAM, 3), ...last]);

    expect(texts.at(-1)).toStrictEqual([0, "10. Ten\n\n    More\n1. Eleven"]);
  });

  it.each([
    ["a dash", ["Look:", "- "], "Look:\n\n-"],
    ["a star", ["Look:", "* "], "Look:\n\n*"],
    ["a number", ["Look:", "1. "], "Look:\n\n1."],
    ["a dash in an item", ["- Look:", "  - "], "- Look:\n\n  -"],
    ["a dash under an empty line", ["Look:", "", "- "], "Look:\n\n-"],
    ["a dash under another item", ["- Look:", "- "], "- Look:\n-"],
  ])(
    "keeps %s as a mark when a diagram is all there is in its item",
    (_, before, text) => {
      const mark = before.at(-1) ?? "";
      const [first = "", ...rest] = DIAGRAM;

      const diagram = [
        ...before.slice(0, -1),
        mark + first,
        ...indent(rest, mark.length),
      ];

      expect(listTexts(diagram)).toStrictEqual([[0, text]]);

      expect(
        listTexts(["- One:", ...indent(DIAGRAM, 2), "", "Two.", "", ...diagram])
      ).toStrictEqual([
        [0, "- One:"],
        [0, `Two.\n\n${text}`],
      ]);
    }
  );

  it.each([
    ["code", ["    ```ts", "  a", "      b", "    ```"], "```ts\na\n  b\n```"],
    [
      "text",
      ["    Some text", "  goes on", "here."],
      "Some text\ngoes on\nhere.",
    ],
  ])(
    "keeps %s in one part when its first line has the most spaces",
    (_, lines, text) => {
      expect(
        listTexts([
          "- One:",
          ...indent(DIAGRAM, 2),
          ...lines,
          "",
          "  After it.",
        ])
      ).toStrictEqual([
        [0, "- One:"],
        [4, text],
        [2, "After it."],
      ]);
    }
  );

  it("keeps text after the list in one part, too", () => {
    const text = ["", " Some text", "goes on."];

    expect(
      listTexts(["- One:", ...indent(DIAGRAM, 2), ...text]).slice(1)
    ).toStrictEqual([[1, "Some text\ngoes on."]]);
  });

  it("puts a table at the left edge, as Claude Code does", () => {
    const table = ["| A | B |", "| --- | --- |", "| 1 | 2 |"];

    expect(
      listTexts([
        "- One",
        "  - Two:",
        ...indent(DIAGRAM, 4),
        "    Look:",
        "",
        ...indent(table, 4),
        "",
        "    After it.",
      ])
    ).toStrictEqual([
      [0, "- One\n  - Two:"],
      [4, "Look:"],
      [0, table.join("\n")],
      [4, "After it."],
    ]);
  });

  it("ends a table where code starts", () => {
    const rest = ["| A |", "| --- |", "```ts", "a", "```"];

    expect(
      listTexts(["- One:", ...indent(DIAGRAM, 2), ...indent(rest, 2)]).slice(1)
    ).toStrictEqual([
      [0, "| A |\n| --- |"],
      [2, "```ts\na\n```"],
    ]);
  });

  it("leaves a table alone that is only an example", () => {
    const code = ["```md", "| A | B |", "| --- | --- |", "```"];

    expect(
      listTexts(["- One:", ...indent(DIAGRAM, 2), ...indent(code, 2)]).at(-1)
    ).toStrictEqual([2, code.join("\n")]);
  });

  it("keeps the spaces of code after a diagram", () => {
    const message = [
      "- One:",
      ...indent(DIAGRAM, 2),
      "  ```py",
      "  if a:",
      "",
      "      b()",
      "  ```",
    ].join("\n");

    expect(
      splitMessage(message, findListDiagrams(message)).at(-1)
    ).toStrictEqual({
      indent: 2,
      kind: "markdown",
      text: "```py\nif a:\n\n    b()\n```",
    });
  });
});
