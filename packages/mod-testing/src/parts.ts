import { z } from "zod";

import type { Surface } from "./app.ts";

const pictureSchema = z.object({ png: z.string() });

const optionSchema = z.object({
  label: z.string().optional(),
  value: z.string(),
});

const propsSchema = z.object({
  columns: z.number().optional(),
  display: z.string().optional(),
  format: z.string().optional(),
  href: z.string().optional(),
  key: z.string().optional(),
  label: z.string().optional(),
  language: z.string().optional(),
  module: z.string().optional(),
  options: z.array(optionSchema).default([]),
  placeholder: z.string().optional(),
  rows: z.number().optional(),
  source: z.union([z.string(), pictureSchema.transform(() => "")]).default(""),
  startLine: z.number().optional(),
  submitLabel: z.string().optional(),
  text: z.string().default(""),
  value: z.string().optional(),
});

const wordsSchema = z.string().transform((text) => ({
  children: [],
  press: null,
  props: propsSchema.parse({ text }),
  type: "words",
}));

/**
 * A part of what a mod draws, in the form in which Claude Code sends it to an app. Words
 * between the parts become parts too.
 */
export const partSchema = z.object({
  get children() {
    return z.array(z.union([wordsSchema, partSchema])).default([]);
  },
  press: z
    .object({ handle: z.number(), plugin: z.string() })
    .nullable()
    .default(null),
  props: propsSchema.prefault({}),
  type: z.string(),
});

/**
 * A part of what a mod draws, and all that is in it. Words are parts of the type `words`,
 * and have them in `props.text`. A button has its name in `props.label`, and code has its
 * text in `props.source`. What can't be pressed has null for `press`.
 */
export type Part = z.infer<typeof partSchema>;

/** Lists a part and all that is in it, from the top down. */
export const listParts = (part: Part): readonly Part[] => [
  part,
  ...part.children.flatMap(listParts),
];

/** Finds the part with a key. Undefined when there is none now. */
export const findPart = (part: Part, key: string) =>
  listParts(part).find(({ props }) => props.key === key);

type ReadProps = (props: Part["props"]) => readonly (string | undefined)[];

const OWN_WORDS: ReadonlyMap<string, ReadProps> = new Map([
  ["Button", ({ label }) => [label]],
  ["Code", ({ source }) => [source]],
  [
    "Input",
    ({ label, placeholder, submitLabel, value = "" }) => [
      label,
      value === "" ? placeholder : value,
      submitLabel,
    ],
  ],
  ["Link", ({ href, label = href }) => [label]],
  ["Markdown", ({ text }) => [text]],
  [
    "Select",
    ({ label, options, value }) => {
      const [first] = options;
      const chosen = options.find((option) => option.value === value) ?? first;

      return [label, chosen?.label ?? chosen?.value];
    },
  ],
  ["words", ({ text }) => [text]],
]);

const BLOCKS = new Set(["Box", "Image", "Svg"]);

const BREAK = "\f";

const hasWords = (text: string) => text.trim() !== "";

const joinTexts = (part: Part, surface: Surface): string => {
  const { children, props, type } = part;

  if (props.display === "none") {
    return "";
  }

  const isInline = !listParts(part).some((each) => BLOCKS.has(each.type));
  const isOnlyLabel = type === "Button" && surface === "vscode";
  const drawn = isOnlyLabel ? [] : children;

  const inside = drawn
    .map((child) => {
      const text = joinTexts(child, surface);

      return isInline || child.type === "words"
        ? text
        : `${BREAK}${text}${BREAK}`;
    })
    .join("");

  const own = OWN_WORDS.get(type)?.(props).join(BREAK);

  return own === undefined || hasWords(inside) ? inside : own;
};

/**
 * Reads what a part says to a person, from the top down. Words in one `Text`, on one
 * button, or right next to each other in a `Box` belong together. Everything else begins on
 * a line of its own, also when the app draws it beside something. So do the texts of a card,
 * which is a button with a `Box` or a picture in it.
 *
 * A button can have one text as its label, and another one inside. In the desktop app, what
 * is inside counts, or the label if there are no words in it. VS Code draws only the label.
 */
export const readText = (part: Part, surface: Surface) =>
  joinTexts(part, surface).split(BREAK).filter(hasWords).join("\n");
