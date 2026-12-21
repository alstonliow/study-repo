// Low-link depth-first search on the graph of exm-bridges-1: tin and low per vertex, the bridge and the articulation points.
import {makeScene2D} from '@motion-canvas/2d';
import {collect} from '../src/lib/algo.ts';
import {dfsScene} from '../src/lib/scenes/dfs';
import {dfsBeats} from '../src/lib/scenes/dfs-beats';
import algorithm, {example} from './fig-bridges-and-articulation-points-2.algo.ts';

export default makeScene2D(function* (view) {
  // tin of every vertex, and low(v) just before each `low` event, to say what the tests compare
  const {events} = collect(algorithm.run(example));
  const tin: Record<string, number> = {}, low: Record<string, number> = {};
  for (const e of events) {
    if (e.t === 'discover') tin[e.u] = e.time!;
    if (e.t === 'low') {
      low[e.u] = e.value;
    }
  }
  const finalLow = {...low};

  const base = dfsBeats({}, 'Every vertex has its tin and low; the tests marked the bridge and the articulation points.', 'df');

  yield* dfsScene(view, {
    algorithm, example,
    points: {1: [0, 3], 2: [1.4, 4], 3: [2.2, 2.4], 4: [3.7, 1.2], 5: [4.7, 0], 6: [5.9, 2.0]},
    calls: true,
    undirected: true,
    badges: {d: 'tin', f: 'low', clear: true},
    legend: [['tree', 'tree'], ['back', 'back'], ['path', 'bridge']],
    intro: 'tin is when a vertex is found; low is the earliest tin reachable from its subtree with one back edge.',
    beats: {
      ...base,
      say: {
        ...base.say,
        discover: e => (e.from ? `Visit ${e.u} from ${e.from}: tin(${e.u}) = ${e.time}.` : `Start at ${e.u}: tin(${e.u}) = ${e.time}.`),
        close: e => `${e.u} has no edge left to explore: the search returns to its parent.`,
        classify: e => `${e.u}–${e.v} leads back to ${e.v}, which is still being visited: a back edge.`,
        low: e => {
          if (e.via === 'start') return `low(${e.u}) starts equal to tin(${e.u}) = ${e.value}.`;
          if (e.via === 'back') return `The back edge reaches tin(${e.from}) = ${tin[e.from!]}: low(${e.u}) = ${e.value}.`;
          const lw = finalLow[e.from!];
          const bridge = lw > tin[e.u];
          const cut = lw >= tin[e.u];
          return `Back from ${e.from}: low(${e.u}) = ${e.value}. Is low(${e.from}) = ${lw} above tin(${e.u}) = ${tin[e.u]}? ${bridge ? 'Yes' : cut ? 'No, but equal' : 'No'}.`;
        },
        bridge: e => `low(${e.v}) is above tin(${e.u}): nothing below ${e.v} reaches past ${e.u}, so ${e.u}–${e.v} is a bridge.`,
        cut: e => `Some child of ${e.u} has low at least tin(${e.u}): removing ${e.u} cuts it off, so ${e.u} is an articulation point.`,
        finish: () => 'The bridge is 3–4; the articulation points are 3 and 4.',
      },
      key: {
        discover: e => (e.u === '6' ? 'Deepest vertex: the search has gone 1, 2, 3, 4, 5, 6; tin = 1 to 6.' : null),
        classify: e => (e.u === '3' ? 'Back edge 3–1: low(3) will be 1.' : null),
        low: e => (e.via === 'back' && e.u === '6' ? 'Back edge 6–4: low(6) = 4, then 5 and 4 inherit it.' : null),
        bridge: () => 'low(4) = 4 > tin(3) = 3: the edge 3–4 is a bridge.',
        cut: e => (e.u === '4' ? 'low(5) = 4 = tin(4): vertex 4 is an articulation point.' : 'low(4) = 4 > tin(3): vertex 3 is an articulation point as well.'),
        finish: () => 'Bridge 3–4; articulation points 3 and 4.',
      },
      slow: {bridge: () => true, cut: () => true},
      lines: {
        discover: 't\\gets t+1',
        'discover:from': ['(w,e)', 't\\gets t+1'],
        low: (e: {via: string}) => (e.via === 'start' ? 't\\gets t+1' : e.via === 'back' ? 'tin}(w))' : 'low}(v),\\mathrm{low}(w))'),
        classify: ['else', 'tin}(w))'],
        bridge: 'as a bridge',
        cut: (e: {u: string}) => (e.u === '1' ? 'two or more children' : 'v\\ne r'),
        close: 'end procedure',
        finish: 'two or more children',
      } as never,
    },
  });
});
