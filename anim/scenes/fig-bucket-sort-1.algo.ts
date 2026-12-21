// note-source: db27ce87
// Bucket sort (notes/cs/sorting/bucket-sort): the ten numbers of the note's example, n = 10 buckets.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';

export const example: string[] = ['.78', '.17', '.39', '.26', '.72', '.94', '.21', '.12', '.23', '.68'];
const val = (s: string) => Number(`0${s}`);

export default defineAlgorithm<string[], ArrayEvent, string[]>({
  example,
  *run(items) {
    const n = items.length;
    const tray: string[][] = Array.from({length: n}, (): string[] => []);
    for (const [i, x] of items.entries()) {
      const b = Math.floor(n * val(x));
      yield {t: 'bucket', i, b};
      tray[b].push(x);
    }
    for (let b = 0; b < n; b++) {
      if (tray[b].length < 2) continue;
      const order = tray[b].map((_, k) => k).sort((p, q) => val(tray[b][p]) - val(tray[b][q]) || p - q);
      yield {t: 'sorttray', b, order};
      tray[b] = order.map(k => tray[b][k]);
    }
    yield {t: 'gather'};
    const out = tray.flat();
    yield {t: 'done', values: [...out]};
    return out;
  },
  reference: items => [...items].sort((x, y) => val(x) - val(y)),
  random(rand) {
    const n = 3 + Math.floor(rand() * 7);
    const seen = new Set<string>();
    while (seen.size < n) seen.add(`.${String(Math.floor(rand() * 100)).padStart(2, '0')}`);
    return [...seen];
  },
});
