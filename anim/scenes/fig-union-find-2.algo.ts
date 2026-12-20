// note-source: 9cc93728
// Union by size with linked lists (notes/cs/data-structures/union-find): elements a..h, unions (a,b) (c,d) (a,c) (e,f) (a,e),
// then find(f). Each node carries a small tag with its head; the smaller list's tags change one by one, a link
// joins the lists, and its nodes slide into the larger list's row.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {setsShape, withNode, type PointerEvent, type PtrShape} from '../src/lib/families/pointer-events.ts';

export const example = {
  elements: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'],
  unions: [['a', 'b'], ['c', 'd'], ['a', 'c'], ['e', 'f'], ['a', 'e']] as [string, string][],
  find: 'f',
};

export default defineAlgorithm<typeof example, PointerEvent, string[][]>({
  example,
  *run({elements, unions, find}) {
    let sets = elements.map(e => [e]);
    const head = (e: string) => sets.find(s => s.includes(e))![0];
    yield {t: 'build', shape: setsShape(sets)};
    for (const [x, y] of unions) {
      yield {t: 'op', op: {op: 'union', args: [x, y]}};
      let X = head(x), Y = head(y);
      const hi = (a: string, b: string, how: 'tag' | 'move' = 'tag'): PointerEvent => {
        let s = withNode(setsShape(sets), a, {state: 'current'});
        s = withNode(s, b, {state: 'frontier'});
        return {t: 'shape', shape: s, how, at: a, ring: [a, b]};
      };
      yield hi(X, Y);
      yield {t: 'var', name: 'X', value: X};
      yield {t: 'var', name: 'Y', value: Y};
      if (X === Y) {
        yield {t: 'test', id: X, yes: false, text: `Same head: ${x} and ${y} are already in one set.`};
        yield {t: 'shape', shape: withNode(withNode(setsShape(sets), X, {state: 'idle'}), Y, {state: 'idle'}), how: 'tag'};
        continue;
      }
      const lx = sets.find(s => s[0] === X)!, ly = sets.find(s => s[0] === Y)!;
      const swap = lx.length < ly.length;
      yield {t: 'test', id: X, yes: swap, text: `size ${lx.length} ${swap ? '<' : '≥'} ${ly.length}: ${swap ? 'swap X and Y.' : 'no swap.'}`};
      let [big, small] = swap ? [ly, lx] : [lx, ly];
      if (swap) {
        [X, Y] = [Y, X];
        yield hi(X, Y);
        yield {t: 'var', name: 'X', value: X};
        yield {t: 'var', name: 'Y', value: Y};
      }
      // for each element z of Y's list: z.head ← X
      let cur: PtrShape = withNode(withNode(setsShape(sets), X, {state: 'current'}), Y, {state: 'frontier'});
      for (const z of small) {
        cur = withNode(cur, z, {tag: `head ${X}`});
        yield {t: 'shape', shape: cur, how: 'tag', at: z};
      }
      // append Y's list to X's: one link, then the nodes slide into the row
      cur = {nodes: cur.nodes, links: [...cur.links, {from: big[big.length - 1], to: Y}]};
      yield {t: 'shape', shape: cur, how: 'link', at: Y, ring: [big[big.length - 1]]};
      const merged = [...big, ...small];
      sets = sets.filter(s => s !== big && s !== small).concat([merged]).sort((a, b) => elements.indexOf(a[0]) - elements.indexOf(b[0]));
      let after = setsShape(sets);
      after = withNode(withNode(after, X, {state: 'idle'}), small[0], {state: 'idle'});
      yield {t: 'shape', shape: after, how: 'move', at: X};
      yield {t: 'var', name: 'X', value: X};
    }
    yield {t: 'op', op: {op: 'find', args: [find]}};
    yield {t: 'visit', id: find};
    yield {t: 'found', id: head(find)};
    yield {t: 'done'};
    return sets.map(s => [...s].sort()).sort((a, b) => (a[0] < b[0] ? -1 : 1));
  },
  reference: ({elements, unions}) => {
    const sets = elements.map(e => new Set([e]));
    for (const [x, y] of unions) {
      const a = sets.find(s => s.has(x))!, b = sets.find(s => s.has(y))!;
      if (a !== b) {
        for (const e of b) a.add(e);
        sets.splice(sets.indexOf(b), 1);
      }
    }
    return sets.map(s => [...s].sort()).sort((a, b) => (a[0] < b[0] ? -1 : 1));
  },
  random: rand => {
    const elements = 'abcdefgh'.slice(0, 5 + Math.floor(rand() * 4)).split('');
    const pick = () => elements[Math.floor(rand() * elements.length)];
    return {elements, unions: Array.from({length: 3 + Math.floor(rand() * 4)}, (): [string, string] => [pick(), pick()]), find: pick()};
  },
});
