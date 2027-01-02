/**
 * Orders that drawings leave for the session, which does them one after another.
 *
 * Claude Code can ask for a place again before its drawing is done. Then it cuts off all that
 * this drawing has started, even when that uses the `$` of `session.start`. So a drawing
 * starts nothing. It adds an order, and a loop that `session.start` has started takes it.
 *
 * When the session starts again, only the newest loop goes on.
 */
export const createQueue = <Order>() => {
  const orders: Order[] = [];
  let bell = Promise.withResolvers<null>();
  let loops = 0;

  return {
    add: (order: Order) => {
      orders.push(order);
      bell.resolve(null);
    },
    take: async function* take() {
      loops += 1;
      const loop = loops;
      const isNewest = () => loop === loops;
      bell.resolve(null);

      while (isNewest()) {
        const order = orders.shift();

        if (order === undefined) {
          bell = Promise.withResolvers<null>();
          // oxlint-disable-next-line no-await-in-loop -- The next order comes later.
          await bell.promise;
        } else {
          yield order;
        }
      }
    },
  };
};
