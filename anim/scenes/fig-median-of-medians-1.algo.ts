// note-source: 195ae046
// Median of medians (notes/cs/selection/median-of-medians): 15 numbers in 3 groups of 5, rank i = 8 (animation-only input; the note's figure has 25).
import {defineAlgorithm} from '../src/lib/algo.ts';

export const example = {S: [29, 7, 41, 18, 33, 52, 11, 46, 25, 3, 38, 60, 14, 22, 49], i: 8};

/** The events of the top level of select(S, i): the groups, their sorted medians, the pivot, the partition, the rank test. */
export type MomEvent =
  | {t: 'groups'; groups: number[][]}
  | {t: 'sort'; g: number; sorted: number[]}
  | {t: 'medians'; medians: number[]}
  | {t: 'pivot'; x: number; sortedMedians: number[]}
  | {t: 'partition'; x: number; below: number[]; above: number[]; k: number}
  | {t: 'test'; i: number; k: number; x: number; found: boolean};

export default defineAlgorithm<typeof example, MomEvent, number>({
  example,
  *run({S, i}) {
    const groups: number[][] = [];
    for (let k = 0; k < S.length; k += 5) groups.push(S.slice(k, k + 5));
    yield {t: 'groups', groups};
    const sorted = groups.map(g => [...g].sort((a, b) => a - b));
    for (const [g, s] of sorted.entries()) yield {t: 'sort', g, sorted: s};
    const medians = sorted.map(s => s[(s.length - 1) >> 1]);
    yield {t: 'medians', medians};
    const sm = [...medians].sort((a, b) => a - b);
    const x = sm[Math.ceil(sm.length / 2) - 1];
    yield {t: 'pivot', x, sortedMedians: sm};
    const below = S.filter(y => y < x), above = S.filter(y => y > x);
    const k = below.length + 1;
    yield {t: 'partition', x, below, above, k};
    yield {t: 'test', i, k, x, found: i === k};
    return i === k ? x : -1; // the recursion into the side that holds rank i is the same algorithm on fewer than 0.7 n items
  },
  reference: ({S, i}) => [...S].sort((a, b) => a - b)[i - 1],
  agree: (got, want) => got === want,
  random: () => example,
});
