// The Euler tour of exm-euler-tour-1: a DFS enters each vertex, writes its value into the next cell of B and later closes its interval
// [tin, tout); the sum over the subtree of 5 is then one range of B.
import {makeScene2D} from '@motion-canvas/2d';
import {all} from '@motion-canvas/core';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {Tags, tourScene, treeEdges} from '../src/lib/scenes/tourtree';
import algorithm, {example, vid, vnum} from './fig-euler-tour-technique-1.algo.ts';

export default makeScene2D(function* (view) {
  const n = example.a.length;
  yield* tourScene(view, {
    algorithm, input: example,
    intro: 'Enter a vertex: give it the next time and write its value there. Leave it: its subtree is the cells between.',
    cells: Array(n).fill(null),
    vars: ['v', 'c', 'sum'],
    radius: 44,
    skip: ['tin'],
    after: ({T, F, tree, arr, events}) => {
      const tags = new Tags(T, tree, treeEdges(example.parent, vid), 6, F.L.stage);
      tree.root.add(tags.root);
      const order = events.filter(e => e.t === 'visit').map(e => (e as Extract<TreeEvent, {t: 'visit'}>).id);
      const exitOf = new Map<string, number>();
      let c = 0;
      for (const e of events) {
        if (e.t === 'visit') c++;
        if (e.t === 'field') exitOf.set(e.id, c);
      }
      return e => {
        const V = F.vars!;
        if (e.t === 'visit')
          return (function* () {
            const slot = order.indexOf(e.id);
            yield* V.set('v', vnum(e.id));
            yield* all(
              arr.write(slot, example.a[vnum(e.id) - 1], tree.pos(e.id)),
              tags.set(e.id, String(slot)),
              V.set('c', slot + 1),
            );
          })();
        if (e.t === 'field') return all(V.set('v', vnum(e.id)), V.set('c', exitOf.get(e.id)!), tags.set(e.id, String(e.value)));
        if (e.t === 'found' && e.id)
          return (function* () {
            const lo = order.indexOf(e.id!), hi = exitOf.get(e.id!)!;
            const slots = Array.from({length: hi - lo}, (_, k) => lo + k);
            const ids = slots.map(s => order[s]);
            yield* all(arr.setCell(slots, 'final'), tree.mark(ids, 'final'), V.set('v', vnum(e.id!)));
            yield* V.set('sum', slots.reduce((s, k) => s + (arr.value(k) as number), 0));
          })();
        return undefined;
      };
    },
    beats: events => {
      const visits = events.filter(e => e.t === 'visit') as Extract<TreeEvent, {t: 'visit'}>[];
      const fields = events.filter(e => e.t === 'field') as Extract<TreeEvent, {t: 'field'}>[];
      const slot = (id: string) => visits.findIndex(e => e.id === id);
      const fieldOf = (id: string) => fields.find(e => e.id === id)!;
      const keys = new Map<TreeEvent, string>();
      keys.set(events[0], 'Rooted at 1. The DFS visits children in increasing order; B will hold the values in the order of entry.');
      keys.set(visits[2], 'Vertex 4 is entered third: tin(4) = 2 and a₄ goes to cell 2. The vertices 2 and 4 sit in cells 1 and 2, the order of a path down.');
      keys.set(fieldOf('v5'), 'Vertex 5 is left after 7 and 8: tout(5) = 6. Its subtree is exactly the cells 3, 4, 5.');
      keys.set(fields[fields.length - 1], 'The root is left last: [0, 8) is everything. Every vertex now owns the interval [tin, tout).');
      keys.set(events.find(e => e.t === 'found')!, 'subtree sum of 5 = B[3] + B[4] + B[5] = 5 + 2 + 6 = 13: one range, not a walk over the tree.');
      const key = (e: TreeEvent) => keys.get(e) ?? null;
      const slow = (e: TreeEvent) => keys.has(e);
      return {
        lines: {build: '^Input', visit: '#2', field: '#6', op: '#8', found: '#9', done: '#8'},
        say: {
          build: () => 'The tree and an empty array B of the same size.',
          visit: e => `Enter ${vnum(e.id)}: tin = ${slot(e.id)}, and a${vnum(e.id)} = ${example.a[vnum(e.id) - 1]} is written into B[${slot(e.id)}].`,
          field: e => `Leave ${vnum(e.id)}: tout = ${e.value.toString().split(', ')[1].replace(')', '')}, its subtree is ${e.value}.`,
          op: () => 'SubtreeSum(5).',
          found: () => 'The subtree of 5 is the interval [3, 6) of B.',
        },
        key: {build: key, visit: key, field: key, found: key},
        slow: {build: slow, visit: slow, field: slow, found: slow},
      };
    },
  });
});
