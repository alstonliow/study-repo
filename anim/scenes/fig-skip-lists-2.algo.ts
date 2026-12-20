// note-source: 18650a9f
// Search in a skip list (notes/cs/data-structures/skip-lists, fig-skip-lists-1): keys 1 3 4 6 8 9 12, search 8.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {skipShape, skipWalk, type Key, type PointerEvent} from '../src/lib/families/pointer-events.ts';

export const example = {towers: [[1, 1], [3, 2], [4, 1], [6, 4], [8, 1], [9, 2], [12, 3]] as [Key, number][], x: 8};

export default defineAlgorithm<typeof example, PointerEvent, string>({
  example,
  *run({towers, x}) {
    yield {t: 'build', shape: skipShape(towers)};
    yield {t: 'op', op: {op: 'search', args: [x]}};
    yield {t: 'var', name: 'x', value: x};
    const at = yield* skipWalk(towers, x);
    yield {t: 'found', id: at};
    yield {t: 'done'};
    return at;
  },
  // the node of L_0 holding x or its predecessor: the last key at most x
  reference: ({towers, x}) => `${[...towers.map(t => t[0] as number)].filter(k => k <= x).pop() ?? '−∞'}@0`,
  random: rand => {
    const keys = Array.from({length: 7}, (_, i) => i * 3 + 1 + Math.floor(rand() * 3));
    return {towers: keys.map((k): [Key, number] => [k, 1 + Math.floor(rand() * 4)]), x: Math.floor(rand() * 24)};
  },
});
