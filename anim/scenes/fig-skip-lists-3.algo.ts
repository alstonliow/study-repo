// note-source: f10a0e81
// Insert in a skip list (notes/cs/data-structures/skip-lists): the list of fig-skip-lists-1, insert 7 with the coins
// heads, heads, tails. The search remembers p_i in each list (tags); the new node is made beside its row, its links
// drawn, the node before it swings to it, and it settles into the row.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {
  skipShape, skipWalk, withNode, type Key, type PointerEvent, type PtrShape,
} from '../src/lib/families/pointer-events.ts';

export const example = {towers: [[1, 1], [3, 2], [4, 1], [6, 4], [8, 1], [9, 2], [12, 3]] as [Key, number][], x: 7, coins: [true, true, false]};

export default defineAlgorithm<typeof example, PointerEvent, [Key, number][]>({
  example,
  *run({towers, x, coins}) {
    const tags: Record<string, string> = {};
    const tagged = (s: PtrShape): PtrShape => Object.entries(tags).reduce((a, [id, t]) => (a.nodes[id] ? withNode(a, id, {tagUp: t}) : a), s);
    yield {t: 'build', shape: skipShape(towers)};
    yield {t: 'op', op: {op: 'insert', args: [x]}};
    yield {t: 'var', name: 'x', value: x};
    // the search, remembering p_i: the node where the walk leaves list i
    yield* skipWalk(towers, x, (id, lv) => {
      tags[id] = `p${lv}`;
      return {t: 'shape', shape: tagged(skipShape(towers)), how: 'tag', at: id};
    });
    const pAt = (lv: number) => Object.keys(tags).find(id => tags[id] === `p${lv}`)!.split('@')[0];
    // splice x into L_0, then into each list a head sends it up to
    const at = towers.findIndex(t => (t[0] as number) > x);
    const place = (h: number): [Key, number][] => {
      const t = towers.slice();
      t.splice(at < 0 ? t.length : at, 0, [x, h]);
      return t;
    };
    let h = 0;
    for (let i = 0; ; i++) {
      h = i + 1;
      const full = skipShape(place(h));
      const n = `${x}@${i}`;
      const row = Object.keys(full.nodes).filter(k => k.endsWith(`@${i}`)).sort((a, b) => full.nodes[a].at[0] - full.nodes[b].at[0]);
      const succ = row[row.indexOf(n) + 1];
      const p = `${pAt(i)}@${i}`;
      const touches = (l: {from: string; to: string}) => l.from === n || l.to === n;
      const side = i === 0 ? 0.6 : -0.6;
      const lifted = (s: PtrShape): PtrShape => withNode(s, n, {at: [full.nodes[n].at[0], full.nodes[n].at[1] + side]});
      const oldLink = succ ? [{from: p, to: succ}] : [];
      const mk = tagged({nodes: full.nodes, links: [...full.links.filter(l => !touches(l)), ...oldLink]});
      yield {t: 'shape', shape: lifted(mk), how: 'make', at: n};
      const own = [...(succ ? [{from: n, to: succ}] : []), ...(i ? [{from: n, to: `${x}@${i - 1}`, arrow: false}] : [])];
      yield {t: 'shape', shape: lifted({nodes: mk.nodes, links: [...mk.links, ...own]}), how: 'link', at: n, ring: [p]};
      yield {t: 'shape', shape: lifted(tagged(full)), how: 'swing', at: p};
      yield {t: 'shape', shape: tagged(full), how: 'move', at: n};
      if (i === 0) yield {t: 'var', name: 'i', value: 0};
      if (i >= coins.length) throw new Error('coins ran out');
      yield {t: 'coin', heads: coins[i]};
      if (!coins[i]) break;
      yield {t: 'var', name: 'i', value: i + 1};
    }
    yield {t: 'done'};
    return place(h);
  },
  // the keys in order with the new tower as tall as the heads that came up
  reference: ({towers, x, coins}) => {
    const h = 1 + (coins.indexOf(false) < 0 ? coins.length : coins.indexOf(false));
    const t = towers.slice();
    const at = t.findIndex(k => (k[0] as number) > x);
    t.splice(at < 0 ? t.length : at, 0, [x, h]);
    return t;
  },
  random: rand => {
    const keys = Array.from({length: 7}, (_, i) => i * 3 + 1 + Math.floor(rand() * 3));
    const towers = keys.map((k): [Key, number] => [k, 1 + Math.floor(rand() * 4)]);
    const top = Math.max(...towers.map(t => t[1]));
    const heads = Math.floor(rand() * Math.min(3, top));
    return {towers, x: Math.floor(rand() * 24) + 0.5, coins: [...Array(heads).fill(true), false]};
  },
});
