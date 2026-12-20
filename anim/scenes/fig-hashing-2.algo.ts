// note-source: 03286172
// Hash table with chaining (notes/cs/data-structures/hashing): m = 5, h(k) = k mod 5; insert 12 7 19 4 26 15
// (a chain grows at its tail), then find 4 and delete 7. The key flies from the dock to the end of its chain.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {chainShape, type Key, type PointerEvent, type PtrShape} from '../src/lib/families/pointer-events.ts';

export const example = {m: 5, keys: [12, 7, 19, 4, 26, 15], find: 4, del: 7};
const id = (k: Key) => `k${k}`;

export default defineAlgorithm<typeof example, PointerEvent, Key[][]>({
  example,
  *run({m, keys, find, del}) {
    const T: Key[][] = Array.from({length: m}, (): Key[] => []);
    const shape = (): PtrShape => chainShape(T.map(c => c.map((k): [string, Key] => [id(k), k])));
    yield {t: 'build', shape: shape()};
    // walk the chain of bucket b looking for k; true if it is there
    function* walk(b: number, k: number): Generator<PointerEvent, boolean, void> {
      yield {t: 'visit', id: `slot${b}`};
      let prev = `slot${b}`;
      for (const c of T[b]) {
        yield {t: 'follow', from: prev, to: id(c)};
        prev = id(c);
        const yes = c === k;
        yield {t: 'test', id: id(c), yes, text: `${c} ${yes ? '=' : '≠'} ${k}${yes ? ': this is the item.' : ': next in the chain.'}`};
        if (yes) return true;
      }
      return false;
    }
    for (const k of keys) {
      const b = k % m;
      yield {t: 'op', op: {op: 'insert', args: [k]}};
      yield {t: 'var', name: 'x', value: k};
      yield {t: 'var', name: 'h', value: b};
      const had = yield* walk(b, k);
      if (!had) {
        T[b].push(k);
        yield {t: 'shape', shape: shape(), how: 'insert', at: id(k), fly: k};
      }
    }
    yield {t: 'op', op: {op: 'find', args: [find]}};
    yield {t: 'var', name: 'x', value: find};
    yield {t: 'var', name: 'h', value: find % m};
    const there = yield* walk(find % m, find);
    yield {t: 'found', id: there ? id(find) : null};
    yield {t: 'op', op: {op: 'delete', args: [del]}};
    yield {t: 'var', name: 'x', value: del};
    yield {t: 'var', name: 'h', value: del % m};
    if (yield* walk(del % m, del)) {
      T[del % m] = T[del % m].filter(c => c !== del);
      yield {t: 'shape', shape: shape(), how: 'delete'};
    }
    yield {t: 'done'};
    return T;
  },
  reference: ({m, keys, del}) => {
    const T: Key[][] = Array.from({length: m}, (): Key[] => []);
    for (const k of keys) if (!T[k % m].includes(k)) T[k % m].push(k);
    T[del % m] = T[del % m].filter(c => c !== del);
    return T;
  },
  agree: (got, want) => JSON.stringify(got) === JSON.stringify(want),
  random: rand => {
    const m = 3 + Math.floor(rand() * 4);
    const keys = Array.from({length: 4 + Math.floor(rand() * 5)}, () => Math.floor(rand() * 40));
    return {m, keys, find: keys[0], del: keys[Math.floor(rand() * keys.length)]};
  },
});
