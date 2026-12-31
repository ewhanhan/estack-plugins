import { z } from "zod";

const contentSchema = z.discriminatedUnion("type", [
  z.object({
    data: z.string(),
    mimeType: z.string(),
    type: z.literal("image"),
  }),
  z.object({ text: z.string(), type: z.literal("text") }),
]);

/** What a tool of a connected server answers, in the form in which such a server says it. */
export const toolAnswerSchema = z
  .object({
    content: z.array(contentSchema).readonly(),
    isError: z.boolean().optional(),
  })
  .readonly();

export type ToolAnswer = z.infer<typeof toolAnswerSchema>;
