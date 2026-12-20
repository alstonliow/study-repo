// note-source: 6cca99e8
// Consolidate(H) of a Fibonacci heap (notes/cs/data-structures/fibonacci-heaps): a root list of seven trees whose degrees collide
// (animation-only input; links happen at degree 0, 1 and 2), the table A[0..D] of roots by degree, and the final root list.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {type FibTree, type PointerEvent, fibShape} from '../src/lib/families/pointer-events.ts';

export interface ConsolidateInput {
  roots: FibTree[]; // the root list, in order
  D: number; // the table is A[0..D]
}
export interface ConsolidateResult {
  roots: FibTree[]; // by degree
  min: string; // id of the minimum root
}

const T = (key: number, ...kids: FibTree[]): FibTree => ({id: String(key), key, kids});
export const example: ConsolidateInput = {
  roots: [T(23), T(7, T(30)), T(17), T(24, T(26), T(46)), T(21), T(18, T(39)), T(38)],
  D: 3,
};

const clone = (t: FibTree): FibTree => ({id: t.id, key: t.key, kids: (t.kids ?? []).map(clone)});
const keysOf = (t: FibTree): number[] => [Number(t.key), ...(t.kids ?? []).flatMap(keysOf)];
const ordered = (t: FibTree): boolean => (t.kids ?? []).every(k => Number(k.key) >= Number(t.key) && ordered(k));
const cmp = (x: number, y: number): '<' | '=' | '>' => (x < y ? '<' : x > y ? '>' : '=');

export default defineAlgorithm<ConsolidateInput, PointerEvent, ConsolidateResult>({
  example,
  *run(input) {
    const list = input.roots.map(clone); // the root list
    const A: (FibTree | null)[] = Array(input.D + 1).fill(null);
    const shape = (min?: string) => fibShape(list.map(clone), min ?? list[0]?.id);
    yield {t: 'build', shape: shape()};
    for (const w of input.roots.map(r => r.id)) {
      let x = list.find(r => r.id === w)!;
      let d = x.kids!.length;
      yield {t: 'visit', id: x.id};
      yield {t: 'var', name: 'd', value: d};
      for (;;) {
        const y = A[d];
        if (!y) {
          yield {t: 'test', id: x.id, yes: false, text: `A[${d}] is empty.`};
          break;
        }
        yield {t: 'test', id: y.id, yes: true, text: `A[${d}] holds ${y.key}.`};
        yield {t: 'compare', id: y.id, key: y.key, with: x.key, result: cmp(Number(y.key), Number(x.key))};
        let child = y;
        if (Number(y.key) < Number(x.key)) [x, child] = [y, x];
        list.splice(list.indexOf(child), 1);
        x.kids!.push(child);
        yield {t: 'shape', shape: shape(), how: 'link', at: x.id};
        A[d] = null;
        yield {t: 'var', name: `A${d}`, value: '∅'};
        d++;
        yield {t: 'var', name: 'd', value: d};
      }
      A[d] = x;
      yield {t: 'var', name: `A${d}`, value: x.key};
    }
    const roots = A.filter((r): r is FibTree => !!r);
    list.splice(0, list.length, ...roots);
    yield {t: 'shape', shape: shape(), how: 'move'};
    const min = roots.reduce((m, r) => (Number(r.key) < Number(m.key) ? r : m)).id;
    yield {t: 'shape', shape: shape(min), how: 'swing', at: min};
    yield {t: 'found', id: min};
    yield {t: 'done'};
    return {roots: list, min};
  },
  reference: input => ({roots: input.roots, min: input.roots.reduce((m, r) => (Number(r.key) < Number(m.key) ? r : m)).id}),
  agree(got, want) {
    // the same keys, all degrees different, every tree heap-ordered, the minimum root is the smallest key of all
    const keys = (rs: FibTree[]) => rs.flatMap(keysOf).sort((a, b) => a - b);
    const degs = got.roots.map(r => (r.kids ?? []).length);
    return JSON.stringify(keys(got.roots)) === JSON.stringify(keys(want.roots)) && new Set(degs).size === degs.length
      && got.roots.every(ordered) && got.roots.some(r => r.id === got.min) && got.roots.find(r => r.id === got.min)!.key === keys(want.roots)[0];
  },
  random(rand) {
    let n = 0;
    const tree = (lo: number, depth: number): FibTree => {
      const key = lo + Math.floor(rand() * 9);
      const t: FibTree = {id: `v${n++}`, key, kids: []};
      if (depth) for (let k = Math.floor(rand() * 3); k > 0; k--) t.kids!.push(tree(key + 1, depth - 1));
      return t;
    };
    const roots = Array.from({length: 1 + Math.floor(rand() * 7)}, () => tree(1, 2));
    return {roots, D: n};
  },
});
