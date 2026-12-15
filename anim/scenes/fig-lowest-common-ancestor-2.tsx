// LCA by binary lifting on the ten-vertex tree of exm-lowest-common-ancestor-1: two tokens u and v climb along jump arcs, the lifting table
// beside the tree lights the cells each test reads. Queries lca(10, 5) and lca(10, 9).
import {makeScene2D} from '@motion-canvas/2d';
import {lcaScene} from '../src/lib/scenes/rangeq';
import type {LcaEvent} from './fig-lowest-common-ancestor-2.algo.ts';
import algorithm, {example} from './fig-lowest-common-ancestor-2.algo.ts';

export default makeScene2D(function* (view) {
  yield* lcaScene(view, {
    algorithm, input: example,
    intro: 'Lift the deeper vertex to the other one\'s depth, then lift both together while their ancestors differ.',
    beats: events => {
      const queries = events.map((e, i) => (e.t === 'query' ? i : -1)).filter(i => i >= 0);
      const of = (q: number, t: LcaEvent['t'], f: (e: any) => boolean = () => true) =>
        events.slice(queries[q], queries[q + 1] ?? events.length).find(e => e.t === t && f(e))!;
      const keys = new Map<LcaEvent, string>([
        [events[0], 'A[v][k] is the ancestor of v at distance 2^k. A[10] = (7, 4, 1), A[9] = (6, 3, 1); the root points to itself.'],
        [of(0, 'depths'), 'lca(10, 5): d(10) = 4 and d(5) = 2. The difference 2 is one jump of 2^1.'],
        [of(0, 'lift', e => e.ok), 'k = 1: 4 − 2 ≥ 2, so 10 jumps up two levels to 4, the depth of 5.'],
        [of(0, 'answer'), '4 and 5 have the same parent for every jump length, so no pair moves: lca(10, 5) = p(4) = 2.'],
        [of(1, 'lift', e => e.ok), 'lca(10, 9): d(10) = 4, d(9) = 3. Only k = 0 fits: 10 jumps one level to 7.'],
        [of(1, 'down', e => e.differ), 'A[7][1] = 2 differs from A[9][1] = 3: both jump two levels, to 2 and 3.'],
        [of(1, 'answer'), 'The new pair has equal parents: lca(10, 9) = p(2) = 1.'],
      ]);
      const key = (e: LcaEvent) => keys.get(e) ?? null;
      const slow = (e: LcaEvent) => keys.has(e);
      return {
        lines: {
          build: '^Input', query: '^Input', depths: e => (e.swap ? ['#1', '#2'] : '#1'), lift: e => (e.ok ? ['#5', '#6'] : '#5'), same: '#9',
          down: e => (e.differ ? ['#13', '#14'] : '#13'), answer: e => (e.viaParent ? '#17' : '#10'), done: '#17',
        },
        key: {build: key, query: key, depths: key, lift: key, down: key, answer: key, same: key},
        slow: {build: slow, depths: slow, lift: slow, down: slow, answer: slow},
      };
    },
  });
});
