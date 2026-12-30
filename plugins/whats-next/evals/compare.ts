import type { Rating } from "./judge.ts";

export const OUTCOMES = ["better", "worse", "split", "even"] as const;

type Outcome = (typeof OUTCOMES)[number];

/**
 * Compares two versions on the same turn, from the places that the judges gave
 * them, with the judges in the same order in both. `ours` is better or worse
 * only when every judge says so, and split when they contradict each other. All
 * else is even, and so is a turn that nobody rated.
 */
export const compare = (
  ours: readonly Pick<Rating, "place">[],
  theirs: readonly Pick<Rating, "place">[]
) => {
  const leads = ours.map(({ place }, judge) =>
    Math.sign((theirs[judge]?.place ?? place) - place)
  );

  if (leads.includes(1) && leads.includes(-1)) {
    return "split" satisfies Outcome;
  }

  if (leads.length === 0 || leads.includes(0)) {
    return "even" satisfies Outcome;
  }

  return (leads.includes(1) ? "better" : "worse") satisfies Outcome;
};
