import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import type { Suggestion } from "../plugin/types/index.d.ts";
import type { Count } from "../src/suggestions.ts";
import type { Rating } from "./judge.ts";
import type { Reply } from "./mod/hooks/register.ts";
import type { Turn } from "./play.ts";

const FOLDER = fileURLToPath(new URL("results", import.meta.url));

/** Where a turn is in the run. `repeat` and `message` count from 1. */
export type Position = {
  readonly conversation: string;
  readonly message: number;
  readonly repeat: number;
};

/**
 * One turn that was played. `answers` and each judge's `ratings` are in the
 * order of the run's versions, and so are `matches`: whether each offers what the
 * person sent `next`, or null when `next` is. A turn that is left out isn't in the
 * tables. In any other, `suggestions` is null when the reply couldn't be read.
 */
export type TurnResult = Position &
  Readonly<Pick<Turn, "isClosing" | "next" | "talk">> & {
    readonly answers: readonly {
      readonly reply: Reply;
      readonly suggestions: readonly Suggestion[] | null;
    }[];
    readonly isLeftOut: boolean;
    readonly verdicts: readonly {
      readonly isReversed: boolean;
      readonly judge: string;
      readonly matches: readonly boolean[] | null;
      readonly ratings: readonly Rating[];
    }[];
  };

/** `message` is null when the whole conversation is left out. */
export type LeftOut = Omit<Position, "message"> & {
  readonly message: number | null;
  readonly reason: string;
};

/** A whole run. Everything that is printed at the end comes from here. */
export type Results = {
  readonly count: Count;
  readonly leftOut: readonly LeftOut[];
  readonly turns: readonly TurnResult[];
  readonly versions: readonly {
    readonly name: string;
    readonly prompt: string;
  }[];
};

/** Saves a run in a file of its own, and returns the path. */
export const saveResults = async (results: Results) => {
  const time = new Date().toISOString().replaceAll(":", "-");
  const file = path.join(FOLDER, `${time}.json`);

  await mkdir(FOLDER, { recursive: true });
  await writeFile(file, `${JSON.stringify(results, undefined, 2)}\n`);

  return file;
};
