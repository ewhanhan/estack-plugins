/**
 * Keeps values up to a total size, and drops those first that nobody has asked for the
 * longest. A `Map` lists its keys in the order in which they were added.
 */
export const createCache = <Value>(
  most: number,
  measure: (value: Value) => number
) => {
  const values = new Map<string, Value>();
  let size = 0;

  const remove = (key: string) => {
    const value = values.get(key);

    if (value !== undefined) {
      size -= measure(value);
      values.delete(key);
    }

    return value;
  };

  const add = (key: string, value: Value) => {
    remove(key);
    values.set(key, value);
    size += measure(value);

    for (const oldest of values.keys()) {
      if (size <= most || oldest === key) {
        return;
      }

      remove(oldest);
    }
  };

  return {
    add,
    get: (key: string) => {
      const value = remove(key);

      if (value !== undefined) {
        add(key, value);
      }

      return value;
    },
  };
};
