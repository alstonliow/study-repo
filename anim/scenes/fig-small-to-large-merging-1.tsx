// Small-to-large merging on the tree of exm-small-to-large-2: a set beside every vertex, the smaller moving into the larger.
import {makeScene2D} from '@motion-canvas/2d';
import {all} from '@motion-canvas/core';
import {collect} from '../src/lib/algo.ts';
import {useFrame} from '../src/lib/frame';
import {GraphView} from '../src/lib/families/graph';
import {SetBoard, type SetSpot} from '../src/lib/families/sets';
import {playSets} from '../src/lib/families/sets-play';
import {fitTier} from '../src/lib/layouts.ts';
import {resetMarks} from '../src/lib/marks';
import {ArrayTable} from '../src/lib/panels';
import {placeLabels} from '../src/lib/sidelabels.ts';
import {useTheme} from '../src/lib/theme';
import algorithm, {example} from './fig-small-to-large-merging-1.algo.ts';

export default makeScene2D(function* (view) {
  const T = useTheme();
  resetMarks();
  view.fill(T.bg);
  const {events, result} = collect(algorithm.run(example));
  const F = useFrame(T, view, 'A', {aux: 120});
  const ids = Object.keys(example.colour);
  const pts = {1: [3.6, 3], 2: [1.8, 2], 3: [5.4, 2], 4: [0.9, 1], 5: [2.7, 1], 6: [5.4, 1], 7: [4.5, 0], 8: [6.3, 0]} as Record<string, [number, number]>;
  const {at, scale} = fitTier(F.L.stage, pts, {room: [34, 22]});
  const edges = ids.flatMap(v => example.children[v].map(c => [v, c, 1] as [string, string, number]));
  const g = new GraphView(T, {nodes: at, scale, weights: false, directed: false, edges});
  // the colour of a vertex is the ring round it and the colour of its chip
  const palette = [T.current, T.update, T.final, T.frontier];
  const colours = (c: number) => palette[(c - 1) % palette.length];

  // the containers: as wide as the most chips the vertex's set will hold, placed beside the vertex where nothing is crossed
  const chip = Math.round(44 * scale);
  const sizes = ids.map(v => SetBoard.size(result.ans[v], chip));
  const picks = placeLabels({
    nodes: new Map(ids.map(v => [v, {x: at[v][0], y: at[v][1]}])), r: g.r, edges: edges.map(e => [e[0], e[1]] as [string, string]),
    labels: ids.map((node, i) => ({node, ...sizes[i]})),
    sides: [[1, 0], [-1, 0], [0, 1], [0, -1], [0.7, 0.7], [-0.7, 0.7], [0.7, -0.7], [-0.7, -0.7]],
    bounds: F.L.stage,
  });
  const spots: Record<string, SetSpot> = Object.fromEntries(ids.map((v, i) => [v, {x: picks[i].x, y: picks[i].y, ...sizes[i]}]));
  const board = new SetBoard(T, {spots, chip, colours});
  const table = new ArrayTable(T, ids, ['ans'], {box: F.L.aux!});
  F.put('stage', g.root, board.root).put('aux', table.root);

  yield* F.enter(g.appear());
  yield* all(...ids.map(v => g.node(v).stroke(colours(example.colour[v]), 0.4)), ...ids.map(v => g.node(v).lineWidth(6, 0.4)));
  yield* F.cap.say('The ring of a vertex is its colour. Bottom-up, each vertex gets a set, and a merge moves the smaller set into the larger.');
  yield* F.show(table.root);
  const last = events.filter(e => e.t === 'answer').length;
  let answered = 0;
  yield* playSets({T, g, board, code: F.code, cap: F.cap, table}, events, {
    lines: {
      start: '$S(v)\\gets\\{',
      merge: 'mathrm{Merge}(S(v)',
      insert: 'insert $x$ into',
      merged: 'return $A$',
      answer: 'ans}(v)',
      done: 'ans}(v)',
    } as never,
    key: {
      start: e => (e.v === '4' ? 'Leaf 4: S(4) = {4}, the colour of the vertex.' : null),
      merged: e => (e.v === '2' && e.c === '5' ? 'Vertex 2: {2}, then 4 and 1 inserted: S(2) = {2, 4, 1}.' : e.v === '3' ? 'Vertex 3: {1} is smaller than {2, 3}, so 1 goes into the larger set.' : e.v === '1' && e.c === '3' ? 'Vertex 1: two sets of size 3; the elements 2 and 1 dissolve, 3 is new: {2, 4, 1, 3}.' : null),
      insert: e => (e.v === '3' ? 'Vertex 3: {1} is smaller than the child set {2, 3}, so the roles swap: 1 is inserted into the larger set, which slides up to 3.' : e.v === '1' && e.from === '3' && e.x === 3 ? 'Vertex 1, a tie of {2, 4, 1} and {2, 3, 1}: 2 and 1 dissolve onto their twins, and 3 is the only new element.' : null),
      answer: () => (++answered === last ? 'Answers 4, 3, 3, 1, 1, 2, 1, 1 for the vertices 1 to 8, with 9 insertions.' : null),
    },
    say: {
      done: e => `All answers are in: ${e.total} insertions for 8 vertices, far below n log₂ n = 24.`,
    },
    slow: {insert: e => e.v === '3' || (e.v === '1' && e.from === '3' && e.x === 3), merged: e => (e.v === '2' && e.c === '5') || e.v === '3' || (e.v === '1' && e.c === '3')},
  });
});
