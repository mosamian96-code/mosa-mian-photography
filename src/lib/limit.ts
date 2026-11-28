/**
 * Runs at most `max` of the given tasks at the same time; the rest wait their turn
 * in the order they asked. Returns a wrapper: `limit(() => work())` resolves or
 * rejects with whatever `work()` does.
 */
export function createLimit(max: number) {
  let active = 0;
  const waiting: (() => void)[] = [];

  return async function limit<T>(task: () => Promise<T>): Promise<T> {
    if (active >= max) await new Promise<void>((resolve) => waiting.push(resolve));
    active++;
    try {
      return await task();
    } finally {
      active--;
      waiting.shift()?.();
    }
  };
}
