import type { EngineInterface } from "claude-code";
import { z } from "zod";

import { MAX_PNG_BYTES } from "./pictures.ts";
import type { Use } from "./tool.ts";
import { imageSchema } from "./tools.ts";
import { rememberUse } from "./uses.ts";

const pictureSchema = imageSchema.extend({
  originalSize: z.number().max(MAX_PNG_BYTES),
});

const withoutOriginalSchema = z.object({
  answer: z.object({
    isError: z.literal(false),
    result: z.object({
      file: z.union([
        pictureSchema.extend({ base64: z.literal("") }),
        pictureSchema.extend({
          type: z.enum(["image/gif", "image/jpeg", "image/webp"]),
        }),
      ]),
      type: z.literal("image"),
    }),
    text: z.string(),
  }),
  input: z.object({ file_path: z.string().regex(/\.png$/iu) }),
});

const readIfUnchanged = async (
  $: EngineInterface,
  path: string,
  expectedSize: number
) => {
  try {
    const { size } = await $.fs.stat(path);

    if (size !== expectedSize) {
      return null;
    }

    const { base64 } = await $.fs.read(path, { as: "bytes" });

    return base64;
  } catch {
    return null;
  }
};

/**
 * Puts the original of a PNG file in the place of what Claude Code has of it. That is a
 * smaller JPEG when the picture is large, and a terminal draws only PNG. Behind an app
 * it is nothing at all, once the call isn't one of the newest.
 *
 * The file can be another picture by now. So it has to have the size that it had when
 * Claude read it, or the copy stays. The original is remembered with the call, because
 * the pane is drawn again every second while calls run.
 */
export const restorePicture = async (
  $: EngineInterface,
  id: string,
  use: Use
) => {
  const { data: found } = withoutOriginalSchema.safeParse(use);

  if (found === undefined) {
    return use;
  }

  const { answer, input } = found;
  const { file } = answer.result;

  const base64 = await readIfUnchanged($, input.file_path, file.originalSize);

  if (base64 === null) {
    return use;
  }

  const restored: Use = {
    answer: {
      ...answer,
      result: { file: { ...file, base64, type: "image/png" }, type: "image" },
    },
    input,
  };

  rememberUse(id, restored);

  return restored;
};
