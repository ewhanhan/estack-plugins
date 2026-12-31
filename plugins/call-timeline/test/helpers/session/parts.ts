import { z } from "zod";

const pictureSchema = z.object({ png: z.string() });

const propsSchema = z.object({
  columns: z.number().optional(),
  format: z.string().optional(),
  key: z.string().optional(),
  label: z.string().optional(),
  language: z.string().optional(),
  rows: z.number().optional(),
  source: z.union([z.string(), pictureSchema.transform(() => "")]).default(""),
  startLine: z.number().optional(),
  text: z.string().default(""),
});

const wordsSchema = z.string().transform((text) => ({
  children: [],
  press: null,
  props: propsSchema.parse({ text }),
  type: "words",
}));

/**
 * A part of the pane, in the form in which Claude Code sends it to an app. Words between
 * the parts become parts too.
 */
export const partSchema = z.object({
  get children() {
    return z.array(z.union([wordsSchema, partSchema])).default([]);
  },
  press: z
    .object({ handle: z.number(), plugin: z.string() })
    .nullable()
    .default(null),
  props: propsSchema.default(propsSchema.parse({})),
  type: z.string(),
});

/** A part of the pane, and all that is in it. */
export type Part = z.infer<typeof partSchema>;

/** Lists a part and all that is in it, from the top down. */
export const listParts = (part: Part): readonly Part[] => [
  part,
  ...part.children.flatMap(listParts),
];

/** Finds the part with a key. Undefined when the pane has none now. */
export const findPart = (part: Part, key: string) =>
  listParts(part).find(({ props }) => props.key === key);
