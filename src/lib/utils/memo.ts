/**
 * Memoize a zero-arg function with lazy, single-evaluation semantics.
 *
 * - The wrapped function is evaluated at most once (on the first call).
 * - Subsequent calls return the same cached value by reference.
 * - The cache is scoped to the returned function (closure), not global.
 *
 * Notes:
 * - Prefer pure/deterministic functions.
 * - If `fn` throws, the error is not cached and the next call will retry.
 *
 * ref: https://lodash.com/docs/4.17.23#memoize
 */
export function memoizeOnce<T>(fn: () => T): () => T {
  let hasCache = false;
  let cache: T;

  return () => {
    if (!hasCache) {
      cache = fn();
      hasCache = true;
    }
    return cache;
  };
}
