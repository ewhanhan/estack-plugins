import type { Atom, StateDollar } from "claude-code";

type Kept<T> = Atom<T> & { value?: T };

/**
 * Stands in for the module `claude-code` in the unit tests, because the real one exists
 * only in a session. `vite.config.ts` puts it in place. Each atom keeps its own value,
 * so all hooks in a test file share them, as they share the state of a session.
 */
export const atom = <T>(ref: Atom<T>["ref"], initial: T) => ({ initial, ref });

/** Gives the value of an atom. */
export const read = async <T>(
  _$: StateDollar,
  { initial, value = initial }: Kept<T>
) => await Promise.resolve(value);

/** Changes the value of an atom, and gives the new one. */
export const update = async <T>(
  _$: StateDollar,
  kept: Kept<T>,
  change: (value: T) => T
) => {
  kept.value = change(kept.value ?? kept.initial);

  return await Promise.resolve(kept.value);
};
