// Bucket passes as array events (plain TS): each item goes to the tray of its key, the trays empty back in order (counting sort, radix sort).
import type {ArrayEvent, Key} from '../families/array-events.ts';

/**
 * One stable bucket pass over `items` by `keyOf`: yields a `bucket` event per item and one `gather`; returns the items in their new order.
 */
export function* bucketPass<T extends Key>(items: T[], keyOf: (x: T) => number, trays: number): Generator<ArrayEvent, T[], void> {
  const tray: T[][] = Array.from({length: trays}, (): T[] => []);
  for (const [i, x] of items.entries()) {
    yield {t: 'bucket', i, b: keyOf(x)};
    tray[keyOf(x)].push(x);
  }
  yield {t: 'gather'};
  return tray.flat();
}

/** Digit `p` (0 = the last) of a number written with `width` digits in `base`. */
export const digitOf = (x: string, p: number, width: number) => Number(x.padStart(width, '0')[width - 1 - p]);
