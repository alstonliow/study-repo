// Hierholzer's algorithm on the graph of the note's example (notes/cs/graph-algorithms/eulerian-circuits): the stack and the output.
import {makeScene2D} from '@motion-canvas/2d';
import {collect} from '../src/lib/algo.ts';
import {useFrame} from '../src/lib/frame';
import {GraphView, OrderStrip} from '../src/lib/families/graph';
import {playGraph} from '../src/lib/families/graph-play';
import {fitTier, stack as stackBoxes} from '../src/lib/layouts.ts';
import {mark, resetMarks} from '../src/lib/marks';
import {useTheme} from '../src/lib/theme';
import algorithm, {example} from './fig-eulerian-circuits-2.algo.ts';

export default makeScene2D(function* (view) {
  const T = useTheme();
  resetMarks();
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: 232});
  const [sb, cb] = stackBoxes(F.L.aux!, [108, 0]);
  const {at, scale} = fitTier(F.L.stage, {'1': [0, 0], '2': [0, 1.6], '3': [1.3, 0.8], '4': [2.6, 1.6], '5': [2.6, 0]});
  const g = new GraphView(T, {nodes: at, scale, directed: false, weights: false, tagBelow: ['1', '5'], edges: example.edges});
  const S = new OrderStrip(T, {box: sb, label: 'S'});
  const C = new OrderStrip(T, {box: cb, label: 'C'});
  F.put('stage', g.root).put('aux', S.root, C.root);

  yield* F.enter(g.appear());
  yield* F.cap.say('Walk along unused edges until stuck; the vertices are output as they get stuck, and the walk resumes from the stack.');
  yield* F.show(S.root, C.root);
  yield* F.code!.focus('S\\gets(s)');
  yield* S.put('1', g.pos('1'), 'back');
  yield* g.setNode('1', 'frontier');

  const {events} = collect(algorithm.run(example));
  const emits = events.filter(e => e.t === 'emit');
  const keyed = new Set<unknown>([emits[0], emits[1], emits[emits.length - 1]]);
  yield* playGraph({T, g, code: F.code, strip: C, stack: S, cap: F.cap}, events, {
    lines: {walk: ['v\\gets$ top', 'mark $vu$ used'], emit: 'pop $v$ from $S$', finish: 'return'} as never,
    say: {
      walk: e => `${e.u} has the unused edge ${e.u}–${e.v}: mark it used and push ${e.v}.`,
      emit: e => `${e.u} has no unused edge: pop it from S and append it to C.`,
      finish: () => 'S is empty: C reversed is an Euler tour that uses every edge once.',
    },
    key: {
      emit: e => (keyed.has(e) ? (e === emits[0] ? '1 is stuck: the first walk 1, 2, 3, 1 missed the triangle at 3.' : e === emits[1] ? '3 still has unused edges: the walk resumes from it and splices in the second triangle.' : 'S is empty. C = 1, 2, 3, 4, 5, 3, 1 reversed: every edge used once.') : null),
      finish: () => 'Euler tour 1, 2, 3, 4, 5, 3, 1.',
    },
    slow: {emit: e => keyed.has(e)},
  });
  void mark;
});
