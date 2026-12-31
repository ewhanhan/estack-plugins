/** Makes a new value from the one there is. */
export type Change<T> = (value: T) => T;

type Write<T> = (change: Change<T>) => Promise<T>;

const applyAll = <T>(changes: readonly Change<T>[], value: T) => {
  let changed = value;

  for (const change of changes) {
    changed = change(changed);
  }

  return changed;
};

/**
 * Makes a function that changes a value which many hooks change at the same time. The
 * changes that come while a write is under way are made together, in the next write.
 * Like `update`, that function resolves to the value once it has the change.
 *
 * With `update` alone, a hook whose write comes second tries again. The more hooks
 * write, the more often they all try, until `update` gives up and throws.
 */
export const createBatch = <T>() => {
  let waiting: Change<T>[] = [];
  let next: Promise<T> | null = null;
  let current: Promise<unknown> = Promise.resolve();

  const writeWaiting = async (write: Write<T>) => {
    await Promise.allSettled([current]);
    const changes = waiting;
    waiting = [];
    next = null;

    const written = write((value) => applyAll(changes, value));
    current = written;

    return await written;
  };

  return async (change: Change<T>, write: Write<T>) => {
    waiting.push(change);
    next ??= writeWaiting(write);

    return await next;
  };
};
