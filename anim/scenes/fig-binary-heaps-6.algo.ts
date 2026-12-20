// note-source: bcc03a1e
// Max-heap insert and delete_max (notes/cs/data-structures/binary-heaps): the max-heap of the note's worked example, the script
// insert 15, delete_max (animation-only input). Events of the tree family linked to the array (layout C).
import {defineAlgorithm} from '../src/lib/algo.ts';
import {heapShape, isHeap, siftDown} from '../src/lib/families/heap-events.ts';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {parseOps} from '../src/lib/ops.ts';

export interface HeapInput {
  heap: number[]; // a max-heap
  script: string; // insert k, delete_max
}
export interface HeapResult {
  heap: number[];
  out: number[]; // the maxima deleted
}

export const example: HeapInput = {heap: [16, 14, 10, 8, 7, 9, 3, 2, 4, 1], script: 'insert 15, delete_max'};

const id = (i: number) => `n${i}`;
const cmp = (x: number, y: number): '<' | '=' | '>' => (x < y ? '<' : x > y ? '>' : '=');

export default defineAlgorithm<HeapInput, TreeEvent, HeapResult>({
  example,
  *run(input) {
    const Q = [...input.heap], out: number[] = [];
    yield {t: 'build', tree: heapShape(Q)};
    for (const op of parseOps(input.script)) {
      yield {t: 'op', op};
      if (op.op === 'insert') {
        Q.push(Number(op.args[0]));
        let i = Q.length - 1;
        yield {t: 'shape', tree: heapShape(Q), how: 'insert', at: id(i)};
        yield {t: 'visit', id: id(i)};
        while (i > 0) {
          const p = (i - 1) >> 1;
          yield {t: 'compare', id: id(p), key: Q[i], with: Q[p], result: cmp(Q[i], Q[p])};
          if (Q[i] <= Q[p]) break;
          yield {t: 'swap', a: id(i), b: id(p)};
          [Q[i], Q[p]] = [Q[p], Q[i]];
          i = p;
        }
      } else if (op.op === 'delete_max') {
        if (!Q.length) {
          yield {t: 'found', id: null};
          continue;
        }
        const last = Q.length - 1;
        yield {t: 'found', id: id(0)};
        if (last > 0) {
          yield {t: 'swap', a: id(0), b: id(last)};
          [Q[0], Q[last]] = [Q[last], Q[0]];
        }
        out.push(Q.pop()!);
        yield {t: 'shape', tree: heapShape(Q), how: 'delete', at: id(last)};
        if (Q.length) yield* siftDown(Q, 0, Q.length, 'max');
      } else throw new Error(`heap: unknown operation ${op.op}`);
    }
    yield {t: 'done'};
    return {heap: Q, out};
  },
  reference(input) {
    const m = [...input.heap], out: number[] = [];
    for (const op of parseOps(input.script)) {
      if (op.op === 'insert') m.push(Number(op.args[0]));
      else if (m.length) out.push(...m.splice(m.indexOf(Math.max(...m)), 1));
    }
    return {heap: m.sort((x, y) => x - y), out};
  },
  agree: (got, want) => isHeap(got.heap, 'max') && JSON.stringify([...got.heap].sort((x, y) => x - y)) === JSON.stringify(want.heap)
    && JSON.stringify(got.out) === JSON.stringify(want.out),
  random(rand) {
    const heap = Array.from({length: Math.floor(rand() * 10)}, () => Math.floor(rand() * 30)).sort((x, y) => y - x); // sorted down is a max-heap
    const script = Array.from({length: 1 + Math.floor(rand() * 5)}, () => (rand() < 0.55 ? `insert ${Math.floor(rand() * 30)}` : 'delete_max')).join(', ');
    return {heap, script};
  },
});
