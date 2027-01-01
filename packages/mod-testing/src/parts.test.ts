import { describe, expect, it } from "vite-plus/test";

import { partSchema, readText } from "./parts.ts";

const PAGE = "https://example.com/docs";
const PICTURE = { props: { source: { png: "iVBORw0KGgo=" } }, type: "Image" };
const OPTIONS = [{ label: "All calls", value: "all" }, { value: "failed" }];

const box = (...children: readonly unknown[]) => ({ children, type: "Box" });
const text = (...children: readonly unknown[]) => ({ children, type: "Text" });

const button = (label: string, ...children: readonly unknown[]) => ({
  children,
  props: { label },
  type: "Button",
});

const link = (label?: string, ...children: readonly unknown[]) => ({
  children,
  props: { href: PAGE, label },
  type: "Link",
});

describe(readText, () => {
  it.each([
    {
      shown: "✻ Suggested next",
      tree: text(text("✻"), text(" "), "Suggested ", text("next")),
      what: "the words of one text, also of those inside it",
    },
    {
      shown: "1:\nRun the tests\nMore",
      tree: box(text("1:"), box(text("Run the tests")), button("More")),
      what: "each other part on a line of its own",
    },
    {
      shown: "3 calls\nnow",
      tree: box("3", " calls", text("now")),
      what: "words next to each other in a box as one text",
    },
    {
      shown: "Before\nAfter",
      tree: box(text("Before"), text(" "), text(""), text("After")),
      what: "no line for a text without words",
    },
    {
      shown: "Run the tests",
      tree: button("Run the tests", text("Run the tests")),
      what: "the words of a button once",
    },
    {
      shown: "Deploy 2m",
      tree: button("Deploy it", "Deploy ", text("2m")),
      what: "what is inside a button, not its label",
    },
    {
      shown: "Close",
      tree: button("Close", text(" ")),
      what: "the label of a button without words inside",
    },
    {
      shown: "A cat",
      tree: button("A cat", PICTURE),
      what: "the label of a button with only a picture",
    },
    {
      shown: "Title\nDetail",
      tree: button("Title Detail", box(text("Title"), text("Detail"))),
      what: "each text of a card with a box on its own line",
    },
    {
      shown: "Title\nDetail",
      tree: button("Title Detail", PICTURE, text("Title"), text("Detail")),
      what: "each text of a card with a picture on its own line",
    },
    {
      shown: `See the docs.\nMore\n${PAGE}`,
      tree: box(
        text("See ", link("Docs", text("the docs")), "."),
        link("More"),
        link()
      ),
      what: "a link by what is inside, its label or its address",
    },
    {
      shown: "const a = 1;\n\nconst b = 2;",
      tree: {
        props: { source: "const a = 1;\n\nconst b = 2;" },
        type: "Code",
      },
      what: "code with its empty lines",
    },
    {
      shown: "**Done**",
      tree: { props: { text: "**Done**" }, type: "Markdown" },
      what: "markdown as it's written",
    },
    {
      shown: "Show\nfailed\nAll calls",
      tree: box(
        {
          props: { label: "Show", options: OPTIONS, value: "failed" },
          type: "Select",
        },
        { props: { options: OPTIONS }, type: "Select" }
      ),
      what: "what is chosen, or else the first option",
    },
    {
      shown: "Name\nYour name\nKim\nSend",
      tree: box(
        { props: { label: "Name", placeholder: "Your name" }, type: "Input" },
        {
          props: {
            placeholder: "Your name",
            submitLabel: "Send",
            value: "Kim",
          },
          type: "Input",
        }
      ),
      what: "what is in a field, or else its hint",
    },
    {
      shown: "",
      tree: box(PICTURE, { props: { source: "<svg/>" }, type: "Svg" }),
      what: "nothing in pictures",
    },
    {
      shown: "Shown",
      tree: box(text("Shown"), {
        ...box(text("Hidden")),
        props: { display: "none" },
      }),
      what: "nothing that is hidden",
    },
    {
      shown: "",
      tree: { ...box(text("Hidden")), props: { display: "none" } },
      what: "nothing when all of it is hidden",
    },
    {
      shown: "",
      tree: { ref: 2, type: "engine" },
      what: "nothing when the mod draws nothing",
    },
  ])("reads $what", ({ shown, tree }) => {
    expect(readText(partSchema.parse(tree), "desktop")).toBe(shown);
  });

  it("reads the label of a button in VS Code, which draws only that", () => {
    const part = partSchema.parse(button("Dismiss", text("✕")));

    expect(readText(part, "vscode")).toBe("Dismiss");
    expect(readText(part, "desktop")).toBe("✕");
  });
});
