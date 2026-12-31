import type { EngineInterface } from "claude-code";

const MAX_BYTES = 16_384;

const dropFirstLine = (text: string) => text.slice(text.indexOf("\n") + 1);

/**
 * Reads the last lines of a file, which can be too large to read whole. Then the first
 * line is left out, because only its end was read.
 */
export const readFileEnd = async ($: EngineInterface, path: string) => {
  const { size } = await $.fs.stat(path);
  const isWhole = size <= MAX_BYTES;

  const text = await $.fs.read(path, {
    length: MAX_BYTES,
    offset: Math.max(0, size - MAX_BYTES),
  });

  return { isWhole, text: isWhole ? text : dropFirstLine(text) };
};
