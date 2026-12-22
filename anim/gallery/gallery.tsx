// The gallery (meta/SPEC.md §18.4 item 7): every view and every motion of the
// animation library, page by page, for reviewing the look before scenes are
// made in numbers. Not tied to a note; built by `make anim-gallery` into
// dist-gallery/, key frames to output-gallery/gallery/. Each page is a frame
// (src/lib/frame.tsx) in one of the layouts, so the gallery also shows them.
import {Latex, makeScene2D} from '@motion-canvas/2d';
import {type ThreadGenerator, all, waitFor} from '@motion-canvas/core';
import {collect} from '../src/lib/algo.ts';
import {ArrayView} from '../src/lib/families/array';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';
import {playArray} from '../src/lib/families/array-play';
import {GraphView, OrderStrip, type EdgeSpec} from '../src/lib/families/graph';
import type {GraphEvent} from '../src/lib/families/graph-events.ts';
import {playGraph} from '../src/lib/families/graph-play';
import {PointerView} from '../src/lib/families/pointer';
import {chainShape, forestShape, listShape, skipShape, type PointerEvent} from '../src/lib/families/pointer-events.ts';
import {playPointer} from '../src/lib/families/pointer-play';
import {TableView} from '../src/lib/families/table';
import {playTable} from '../src/lib/families/table-play';
import {TimelineView} from '../src/lib/families/timeline';
import {playTimeline} from '../src/lib/families/timeline-play';
import {TreeView} from '../src/lib/families/tree';
import type {TreeEvent, TreeShape} from '../src/lib/families/tree-events.ts';
import {playTree} from '../src/lib/families/tree-play';
import {Frame, type FrameOptions} from '../src/lib/frame';
import {centre, column, fit, layout, type StageLayout} from '../src/lib/layouts.ts';
import {morphTex} from '../src/lib/fx';
import {mark, resetMarks} from '../src/lib/marks';
import {DUR} from '../src/lib/motion.ts';
import {parseOps} from '../src/lib/ops.ts';
import {useTheme} from '../src/lib/theme';
import {CompareBadge, Pointers} from '../src/lib/widgets';
import {bfs, dfs, insertion, kruskal, lcs, mergeSort} from './demo.ts';
import {CallStackView} from '../src/lib/families/callstack';
import {factorial, type CallEvent} from '../src/lib/families/callstack-events.ts';
import {playCallStack} from '../src/lib/families/callstack-play';
import {heapScript, heapShape, slotOf} from '../src/lib/families/heap-events.ts';
import {openAddressing} from '../src/lib/families/hash-events.ts';
import {playHash} from '../src/lib/families/hash-play';
import {MemoryView} from '../src/lib/families/memory';
import {hexAddr, pushBack, type MemEvent} from '../src/lib/families/memory-events.ts';
import {playMemory} from '../src/lib/families/memory-play';
import {fibShape, type FibTree} from '../src/lib/families/pointer-events.ts';
import {ExprView, RingView, SeqView} from '../src/lib/families/seq';
import {seqScript} from '../src/lib/families/seq-events.ts';
import {playSeq} from '../src/lib/families/seq-play';
import {trieScript} from '../src/lib/families/tree-events.ts';
import {Node} from '@motion-canvas/2d';
import {SetBoard, type SetSpot} from '../src/lib/families/sets';
import {setsRun, type SetTree} from '../src/lib/families/sets-events.ts';
import {playSets} from '../src/lib/families/sets-play';
import {MaskGrid} from '../src/lib/families/masks';
import {maskRounds, type MaskEvent} from '../src/lib/families/masks-events.ts';
import {playMasks} from '../src/lib/families/masks-play';
import {DcRange} from '../src/lib/families/dcrange';
import type {DcEvent} from '../src/lib/families/dcrange-events.ts';
import {playDc} from '../src/lib/families/dcrange-play';
import dcAlgorithm, {example as dcExample} from '../scenes/fig-divide-and-conquer-dp-1.algo.ts';
import {SubsetHeap} from '../src/lib/families/subsetheap';
import {subsetSums, type SubsetEvent} from '../src/lib/families/subsetheap-events.ts';
import {playSubsets} from '../src/lib/families/subsetheap-play';
import {placeLabels} from '../src/lib/sidelabels.ts';
import {snap, type Box} from '../src/lib/layouts.ts';


export default makeScene2D(function* (view) {
  const T = useTheme();
  resetMarks();
  view.fill(T.bg);
  let F: Frame | null = null;

  /** A new page: a frame in layout `name`; the old page fades out. */
  function* open(title: string, name: StageLayout['name'], o: FrameOptions = {}): Generator<ReturnType<ThreadGenerator['next']>['value'], Frame> {
    const old = F;
    if (old) {
      yield* old.root.opacity(0, DUR.move);
      old.root.remove();
    }
    F = new Frame(T, layout(name, o), {...o, title});
    view.add(F.root);
    (view as any).__frame = F;
    yield* F.enter();
    return F;
  }
  function* key(t: string, caption: string): ThreadGenerator {
    mark(t, {key: true, caption});
    yield* waitFor(DUR.key);
  }

  /* 1. Layout A, graph: DFS colours, discovery/finish times, edge classes */
  {
    const F = yield* open('Layout A · graph: depth-first search', 'A', {aux: false});
    const nodes = ['a', 'b', 'c', 'd', 'e'];
    const edges: [string, string, number][] = [['a', 'b', 1], ['a', 'c', 1], ['a', 'd', 1], ['b', 'd', 1], ['d', 'a', 1], ['c', 'd', 1], ['e', 'c', 1]];
    const at = fit(F.L.stage, {a: [0, 1], b: [1.6, 1.8], c: [1.6, 0], d: [3.2, 1], e: [3.2, -0.6]}, {pad: 112});
    const g = new GraphView(T, {nodes: at, edges: edges.map(([u, v]): EdgeSpec => (u + v === 'da' ? [u, v, 1, 25] : [u, v, 1])), weights: false, tagBelow: ['c', 'e']});
    F.put('stage', g.root);
    yield* g.appear();
    const ev = collect(dfs(nodes, edges)).events.filter(e => e.t !== 'order');
    yield* playGraph({T, g, code: F.code, cap: F.cap}, ev, {
      key: {classify: e => (e.kind === 'back' ? 'DFS: gray, times d/f, a back edge (dashed).' : e.u === 'e' ? 'Every edge classified: tree, back, forward, cross.' : null)},
    });
  }

  /* 2. Graph: BFS layers, then a topological order strip in the aux band */
  {
    const F = yield* open('Graph: BFS layers, topological order', 'A', {aux: 80});
    const nodes = ['s', 'a', 'b', 'c', 'd', 'e'];
    const edges: [string, string, number][] = [['s', 'a', 1], ['s', 'b', 1], ['a', 'c', 1], ['b', 'c', 1], ['c', 'd', 1], ['b', 'e', 1], ['e', 'd', 1]];
    const at = fit(F.L.stage, {s: [0, 0.5], a: [1.3, 1.4], b: [1.3, -0.4], c: [2.6, 0.5], e: [2.6, -1.3], d: [3.9, -0.4]}, {pad: 112});
    const g = new GraphView(T, {nodes: at, edges, weights: false, tagBelow: ['b', 'e', 'd']});
    const strip = new OrderStrip(T, {box: F.L.aux!, label: 'order'});
    F.put('stage', g.root).put('aux', strip.root);
    yield* g.appear();
    yield* playGraph({T, g, code: F.code, cap: F.cap, strip}, collect(bfs(nodes, edges, 's')).events, {
      key: {settle: e => (e.u === 'd' ? 'BFS: each vertex tagged with its layer.' : null)},
    });
    const order = collect(dfs(nodes, edges)).events.filter(e => e.t === 'order');
    yield* playGraph({T, g, code: F.code, cap: F.cap, strip}, order, {
      key: {order: e => (e.u === 's' ? 'Topological order: vertices fly into the strip.' : null)},
    });
  }

  /* 3. Graph: MST edges accepted or rejected */
  {
    const F = yield* open('Graph: spanning tree, edges taken or skipped', 'A', {aux: false});
    const nodes = ['p', 'q', 'r', 's', 't'];
    const edges: [string, string, number][] = [['p', 'q', 4], ['p', 'r', 1], ['q', 'r', 2], ['q', 's', 5], ['r', 's', 8], ['r', 't', 3], ['s', 't', 6]];
    const g = new GraphView(T, {nodes: fit(F.L.stage, {p: [0, 0], q: [1.6, 1], r: [1.6, -1], s: [3.2, 1], t: [3.2, -1]}, {pad: 104}), edges, directed: false});
    F.put('stage', g.root);
    yield* g.appear();
    yield* playGraph({T, g, code: F.code, cap: F.cap}, collect(kruskal(nodes, edges)).events as GraphEvent[], {
      key: {reject: e => (e.u === 'q' && e.v === 'r' ? 'Kruskal: taken edges thick, a skipped edge dotted.' : null),
            accept: e => (e.u === 'q' && e.v === 's' ? 'The spanning tree is complete.' : null)},
    });
  }

  /* 4. Array: lift, probe with the badge, shift, drop; pointers and the variables dock */
  {
    const F = yield* open('Array: insertion sort, pointers, variables', 'A', {aux: false, vars: true, history: true});
    const vals = [5, 2, 4, 6, 1, 3];
    const a = new ArrayView(T, vals, F.L.stage, {indices: 0, lift: true});
    const ptr = new Pointers(T).add('j', T.current).add('i', T.frontier);
    const badge = new CompareBadge(T);
    F.put('stage', a.root);
    F.root.add([ptr.root, badge.root]);
    F.vars!.declare('j', 'key');
    yield* a.appear();
    const ev: ArrayEvent[] = [{t: 'range', lo: 0, hi: 5}, ...collect(insertion(vals)).events.slice(0, 24)];
    let probes = 0;
    yield* playArray({a, code: F.code, cap: F.cap, ptr, vars: F.vars, badge}, ev, {
      lines: {lift: '\\mathit{key}\\gets A[j]', probe: 'i\\ge0', shift: 'A[i+1]\\gets A[i]', drop: 'A[i+1]\\gets\\mathit{key}'},
      key: {
        probe: () => (++probes === 3 ? 'Badge: A[i] > key from its operands, ✓; pointers i, j; variables.' : null),
        drop: e => (e.i === 0 ? 'The held key dropped into its place.' : null),
      },
    });
    yield* all(a.range(1, 0), badge.hide());
    yield* all(...a.values().map((_, i) => a.setCell(i, 'final')));
    yield* key('Final', 'Every cell final: thick borders.');
  }

  /* 5. Array: split and merge, levels under the original slots */
  {
    const F = yield* open('Array: split and merge', 'A', {aux: false});
    const vals = [4, 1, 3, 8, 6, 2, 7, 5];
    const a = new ArrayView(T, vals, F.L.stage, {indices: 0, levels: 3, room: {above: 24, below: 24}});
    F.put('stage', a.root);
    yield* a.appear();
    let merges = 0, splits = 0;
    yield* playArray({a, code: F.code, cap: F.cap}, collect(mergeSort(vals)).events, {
      key: {split: () => (++splits === 4 ? 'Split: each half copied a level down, under its slots, bracketed.' : null),
            merge: () => (++merges === 3 ? 'Merge: values rise into the level above in sorted order.' : null)},
    });
  }

  /* 6. Array: bars with states; cells into bucket trays */
  {
    const F = yield* open('Array: bars, buckets', 'A', {aux: false});
    const bars = new ArrayView(T, [5, 2, 8, 3, 6], column(F.L.stage, 0, 2), {bars: true});
    const cells = new ArrayView(T, [21, 13, 32, 11, 23], column(F.L.stage, 1, 2), {buckets: ['0', '1', '2', '3']});
    F.put('stage', bars.root, cells.root);
    yield* all(bars.appear(), cells.appear());
    yield* F.cap.say('Bars show their states. Cells go to buckets by their last digit.');
    yield* bars.setCell([0, 1], 'frontier');
    yield* bars.setCell([0, 1], 'current');
    yield* bars.swap(0, 1);
    yield* all(bars.setCell([0, 1], 'idle'), bars.setCell(2, 'reject'), bars.setCell(4, 'final'));
    for (const [i, b] of [[0, 1], [1, 3], [2, 2], [3, 1], [4, 3]] as [number, number][]) yield* cells.toBucket(i, b);
    yield* key('Buckets', 'Bars: compared, swapped, rejected (dashed), final (thick); bucket 0 empty, ∅.');
    yield* cells.gather();
    yield* key('Gather', 'The buckets emptied back into the row, in bucket order.');
  }

  /* 7. Layout C: a heap as tree and array, linked */
  {
    const F = yield* open('Layout C · heap: tree and array, linked', 'C', {split: 0.55});
    const heap = (keys: number[]): TreeShape => ({
      root: 'n0',
      nodes: Object.fromEntries(keys.map((k, i) => [`n${i}`, {keys: [k], children: [2 * i + 1, 2 * i + 2].filter(j => j < keys.length).map(j => `n${j}`)}])),
    });
    const tree = new TreeView(T, F.L.stage);
    const arr = new ArrayView(T, [1, 3, 2, 7, 4, 0], F.L.stage2!, {indices: 0, room: {above: 24, below: 24}});
    F.put('stage', tree.root).put('stage2', arr.root);
    yield* arr.appear();
    const S = {tree, cap: F.cap, code: F.code, array: arr, slotOf: (id: string) => Number(id.slice(1))};
    yield* playTree(S, [{t: 'build', tree: heap([1, 3, 2, 7, 4])}, {t: 'op', op: parseOps('insert 0')[0]}], {say: {op: () => 'insert(0): it goes into the next free place.'}});
    yield* tree.show(heap([1, 3, 2, 7, 4, 0]));
    yield* playTree(S, [{t: 'visit', id: 'n5'}, {t: 'swap', a: 'n5', b: 'n2'}, {t: 'swap', a: 'n2', b: 'n0'}, {t: 'done'}], {
      say: {swap: () => '0 is smaller than its parent: the keys swap, in both views.'},
      key: {swap: e => (e.b === 'n0' ? 'Sift-up: keys swap in the tree and the array at once.' : null)},
    });
  }

  /* 8. Tree: search path with the badge, insert, recolour, a field badge, rotation */
  {
    const F = yield* open('Tree: insert, recolour, fields, rotation', 'A', {aux: false});
    const tree = new TreeView(T, F.L.stage);
    const badge = new CompareBadge(T);
    F.put('stage', tree.root);
    F.root.add(badge.root);
    const n = (k: number, color: 'red' | 'black', ...children: (string | null)[]) => ({keys: [k], children, color});
    const before: TreeShape = {root: 'd', nodes: {d: n(4, 'black', 'b', 'f'), b: n(2, 'black', 'a', 'c'), f: n(6, 'black'), a: n(1, 'red'), c: n(3, 'red')}};
    const after: TreeShape = {root: 'd', nodes: {...before.nodes, f: n(6, 'black', 'e', null), e: n(5, 'red')}};
    const rotated: TreeShape = {root: 'b', nodes: {...after.nodes, b: n(2, 'black', 'a', 'd'), d: n(4, 'black', 'c', 'f')}};
    const ev: TreeEvent[] = [
      {t: 'build', tree: before}, {t: 'op', op: parseOps('insert 5')[0]},
      {t: 'visit', id: 'd'}, {t: 'compare', id: 'd', key: 5, with: 4, result: '>'},
      {t: 'visit', id: 'f'}, {t: 'compare', id: 'f', key: 5, with: 6, result: '<'},
      {t: 'shape', tree: after, how: 'insert', at: 'e'},
      {t: 'field', id: 'd', name: 'h', value: 3}, {t: 'recolor', id: 'f', color: 'red'}, {t: 'recolor', id: 'f', color: 'black'},
      {t: 'shape', tree: rotated, how: 'rotate', at: 'b'}, {t: 'done'},
    ];
    yield* playTree({tree, cap: F.cap, code: F.code, badge}, ev, {
      key: {
        compare: e => (e.id === 'f' ? 'Search path; the badge compares the key with the node, a lead to it.' : null),
        field: () => 'A stored field as a badge on the node: h 3.',
        shape: e => (e.how === 'insert' ? 'Inserted: a new red leaf; red and black nodes.' : 'Rotation: nodes glide, links follow.'),
      },
    });
  }

  /* 9. Tree: a multi-key node splits */
  {
    const F = yield* open('Tree: a B-tree node splits', 'A', {aux: false});
    const tree = new TreeView(T, F.L.stage);
    F.put('stage', tree.root);
    const full: TreeShape = {root: 'r', nodes: {r: {keys: [20], children: ['L', 'R']}, L: {keys: [3, 7, 10, 14, 18], children: []}, R: {keys: [25, 30], children: []}}};
    const split: TreeShape = {root: 'r', nodes: {r: {keys: [10, 20], children: ['L', 'M', 'R']}, L: {keys: [3, 7], children: []}, M: {keys: [14, 18], children: []}, R: {keys: [25, 30], children: []}}};
    yield* playTree({tree, cap: F.cap, code: F.code}, [
      {t: 'build', tree: full},
      {t: 'shape', tree: split, how: 'split', at: 'r', up: {key: 10, from: 'L', to: 'r'}},
      {t: 'done'},
    ], {
      say: {build: () => 'The left node holds five keys, one too many.'},
      key: {build: () => 'A node with five keys: one compartment per key.', shape: () => 'After the split: 10 in the parent, two halves below.'},
    });
  }

  /* 10. Table: a DP cell from the cells it uses, traceback */
  {
    const F = yield* open('Table: dynamic programming', 'A', {aux: false});
    const x = 'ACB', y = 'AB';
    const tb = new TableView(T, F.L.stage, {rows: x.length + 1, cols: y.length + 1, rowLabels: ['', ...x], colLabels: ['', ...y]});
    F.put('stage', tb.root);
    yield* tb.appear();
    let n = 0;
    yield* playTable({table: tb, cap: F.cap, code: F.code}, collect(lcs(x, y)).events, {
      key: {cell: () => (++n === 4 ? 'A cell from the cells it uses: arrows, edge to edge, and the expression.' : null),
            trace: () => 'Traceback: cells with thick borders, arrows under the digits.'},
    });
  }

  /* 11. Layout C: a one-row table, a matrix */
  {
    const F = yield* open('Layout C · table: one row, a matrix', 'C', {split: 0.5});
    const fib = new TableView(T, F.L.stage, {rows: 1, cols: 7, colLabels: ['0', '1', '2', '3', '4', '5', '6']});
    const m = new TableView(T, F.L.stage2!, {rows: 3, cols: 3, matrix: true, name: 'A'});
    F.put('stage', fib.root).put('stage2', m.root);
    yield* all(fib.appear(), m.appear());
    yield* playTable({table: fib, cap: F.cap}, [
      {t: 'base', cells: [[0, 0]], value: 0}, {t: 'base', cells: [[0, 1]], value: 1},
      ...[2, 3, 4, 5, 6].map(k => ({t: 'cell' as const, at: [0, k] as [number, number], value: [0, 1, 1, 2, 3, 5, 8][k], from: [[0, k - 2], [0, k - 1]] as [number, number][]})),
    ], {say: {cell: e => `F(${e.at[1]}) = F(${e.at[1] - 2}) + F(${e.at[1] - 1}).`}});
    yield* m.fill([[2, 0, 1], [0, 3, 0], [1, 0, 2]]);
    yield* m.setCell([[0, 0], [1, 1], [2, 2]], 'current');
    yield* key('Row and matrix', 'A one-row table filled left to right; a matrix with its diagonal lit.');
  }

  /* 12. Pointer: a linked list, a hash table with chains */
  {
    const F = yield* open('Pointers: a list, hash chains', 'C', {split: 0.36});
    const list = new PointerView(T, F.L.stage);
    const hash = new PointerView(T, F.L.stage2!, {rowH: 72});
    F.put('stage', list.root).put('stage2', hash.root);
    const L0 = listShape([['a', 3], ['b', 8], ['c', 12]]);
    const L1 = listShape([['a', 3], ['b', 8], ['n', 10], ['c', 12]]);
    yield* playPointer({view: list, cap: F.cap, code: F.code}, [
      {t: 'build', shape: L0}, {t: 'op', op: parseOps('insert 10')[0]},
      {t: 'visit', id: 'head'}, {t: 'follow', from: 'head', to: 'a'}, {t: 'follow', from: 'a', to: 'b'},
      {t: 'shape', shape: L1, how: 'insert', at: 'n'},
    ] as PointerEvent[], {});
    yield* playPointer({view: hash, cap: F.cap}, [
      {t: 'build', shape: chainShape([[['x', 12], ['y', 4]], [], [['z', 6]], [['w', 7], ['v', 3]]])},
      {t: 'visit', id: 'slot3'}, {t: 'follow', from: 'slot3', to: 'w'}, {t: 'follow', from: 'w', to: 'v'}, {t: 'found', id: 'v'},
    ] as PointerEvent[], {
      say: {visit: () => 'h(3) = 3: walk the chain of bucket 3.'},
      key: {found: () => 'A list after an insertion; the bucket array, one column, ∅ when empty; 3 found.'},
    });
  }

  /* 13. Pointer: a skip list */
  {
    const F = yield* open('Pointers: a skip list', 'A', {aux: false});
    const sk = new PointerView(T, F.L.stage);
    F.put('stage', sk.root);
    yield* playPointer({view: sk, cap: F.cap, code: F.code}, [
      {t: 'build', shape: skipShape([[3, 1], [6, 3], [9, 1], [12, 2], [17, 1]])}, {t: 'op', op: parseOps('find 12')[0]},
      {t: 'visit', id: '−∞@2'}, {t: 'follow', from: '−∞@2', to: '6@2'}, {t: 'follow', from: '6@2', to: '6@1'},
      {t: 'follow', from: '6@1', to: '12@1'}, {t: 'found', id: '12@1'}, {t: 'done'},
    ] as PointerEvent[], {
      say: {follow: e => (e.to.endsWith('@1') && e.from.startsWith('6@2') ? 'Nothing below 12 further right: go down a level.' : `Move to ${e.to.split('@')[0]}.`)},
      key: {found: () => 'Skip list: levels of links; the search path.'},
    });
  }

  /* 14. Pointer: union–find with path compression */
  {
    const F = yield* open('Pointers: union–find', 'A', {aux: false});
    const uf = new PointerView(T, F.L.stage);
    F.put('stage', uf.root);
    const par = {a: 'a', b: 'a', c: 'b', d: 'c', e: 'e', f: 'e'};
    yield* playPointer({view: uf, cap: F.cap, code: F.code}, [
      {t: 'build', shape: forestShape(par)}, {t: 'op', op: parseOps('find d')[0]},
      {t: 'visit', id: 'd'}, {t: 'follow', from: 'd', to: 'c'}, {t: 'follow', from: 'c', to: 'b'}, {t: 'follow', from: 'b', to: 'a'},
      {t: 'shape', shape: forestShape({...par, c: 'a', d: 'a'}), how: 'compress', at: 'a'},
      {t: 'op', op: parseOps('union a e')[0]},
      {t: 'shape', shape: forestShape({...par, c: 'a', d: 'a', e: 'a'}), how: 'union', at: 'e'}, {t: 'done'},
    ] as PointerEvent[], {
      say: {follow: e => `The parent of ${e.from} is ${e.to}.`},
      key: {visit: () => 'A forest of parent pointers, roots on top, before find(d).', shape: e => (e.how === 'compress' ? 'Path compression: the links swing to the root.' : null)},
    });
  }

  /* 15. Timeline: intervals on an axis */
  {
    const F = yield* open('Timeline: intervals', 'A', {aux: false});
    const tl = new TimelineView(T, F.L.stage, {t0: 0, t1: 10, rows: 5});
    F.put('stage', tl.root);
    yield* playTimeline({line: tl, cap: F.cap, code: F.code}, [
      {t: 'show', bars: [{id: 'c', start: 0, end: 6}, {id: 'a', start: 1, end: 4}, {id: 'e', start: 6, end: 9}, {id: 'b', start: 3, end: 5}, {id: 'd', start: 5, end: 7}]},
      {t: 'sort', order: ['a', 'b', 'c', 'd', 'e']},
      {t: 'consider', id: 'a'}, {t: 'accept', id: 'a'}, {t: 'sweep', at: 4},
      {t: 'consider', id: 'b'}, {t: 'reject', id: 'b', by: 'a'}, {t: 'consider', id: 'c'}, {t: 'reject', id: 'c', by: 'a'},
      {t: 'consider', id: 'd'}, {t: 'accept', id: 'd'}, {t: 'sweep', at: 7},
      {t: 'consider', id: 'e'}, {t: 'reject', id: 'e', by: 'd'}, {t: 'done'},
    ], {
      say: {sort: () => 'Sorted by finishing time.'},
      key: {sort: () => 'Intervals as bars, re-sorted by finishing time.', done: () => 'Taken bars thick, skipped ones dashed; the sweep line.'},
    });
  }

  /* 16. Structure morph: an array read as a heap tree, and back into place */
  {
    const F = yield* open('Motion: an array becomes a heap tree', 'C', {split: 0.55});
    const vals = [9, 4, 7, 1, 3, 6, 2];
    const shape: TreeShape = {
      root: 'n0',
      nodes: Object.fromEntries(vals.map((k, i) => [`n${i}`, {keys: [k], children: [2 * i + 1, 2 * i + 2].filter(j => j < vals.length).map(j => `n${j}`)}])),
    };
    const tree = new TreeView(T, F.L.stage);
    const arr = new ArrayView(T, vals, F.L.stage2!, {indices: 0, room: {above: 24, below: 24}});
    F.put('stage', tree.root).put('stage2', arr.root);
    yield* arr.appear();
    yield* F.cap.say('Slot i has its children in slots 2i + 1 and 2i + 2.');
    yield* all(arr.setCell(vals.map((_, i) => i), 'dim'), tree.gather(tree.spec(shape), id => arr.at(Number(id.slice(1)))));
    yield* key('Array to tree', 'The same keys, read as a tree: each flew from its slot along an arc.');
    yield* F.cap.say('Back into place: each key flies to its slot.');
    yield* tree.scatter(id => arr.at(Number(id.slice(1))));
    yield* arr.setCell(vals.map((_, i) => i), 'idle');
    yield* waitFor(DUR.read);
  }

  /* 17. Value history, a TeX glyph morph, the camera */
  {
    const F = yield* open('Motion: history, a formula, the camera', 'A', {aux: false, vars: true, history: true});
    const tex = (<Latex tex="{{d(v)}} = {{d(u)}} + {{w(u,v)}}" fill={T.ink} fontSize={80} position={centre(F.L.stage)} />) as Latex;
    F.put('stage', tex);
    F.vars!.declare('d(u)', 'w', 'd(v)');
    yield* all(F.vars!.set('d(u)', 5), F.vars!.set('w', 2), F.vars!.set('d(v)', '∞'));
    yield* F.cap.say('The formula takes the values: glyphs that stay move, the rest fade.');
    yield* morphTex(tex, '{{d(v)}} = {{5}} + {{2}}');
    yield* morphTex(tex, '{{d(v)}} = {{5}} + {{2}} = {{7}}');
    yield* F.vars!.set('d(v)', 7, T.update);
    yield* key('History', 'd(v) was ∞: the old value stays, struck through; the formula became 7.');
    yield* F.cap.say('The camera zooms onto the formula, then goes home.');
    yield* F.zoom(centre(F.L.stage), 1.25);
    yield* key('Zoom', 'The camera at 1.25×, centred on the formula.');
    yield* F.home();
  }
  /* ----------------------------------------------------------------- phase 0b part 3: new views */

  /** Two boxes side by side in a region: the left one `w` wide (snapped), the rest to the right. */
  const split = (b: Box, w: number, gap = 16): [Box, Box] => {
    const a = snap(w);
    return [{...b, w: a}, {...b, x: b.x + a + gap, w: b.w - a - gap}];
  };
  const run = <E,>(g: Generator<E, unknown, void>) => collect(g as Generator<E, unknown, void>).events;

  /* 18. Memory: an array side by side, list nodes anywhere, pointers as addresses */
  {
    const F = yield* open('Memory: words by address; an array and a list', 'A', {aux: false, vars: true});
    const mem = new MemoryView(T, F.L.stage, {words: 16, cols: 8});
    F.put('stage', mem.root);
    F.vars!.declare('A', 'head');
    yield* mem.appear();
    const ev: MemEvent[] = [
      {t: 'alloc', id: 'A', at: 0, n: 4, label: 'A'},
      ...[3, 8, 12, 20].map((v, i): MemEvent => ({t: 'write', at: i, value: v})),
      {t: 'var', name: 'A', value: hexAddr(0)},
      {t: 'alloc', id: 'a', at: 10, n: 2, label: 'a'}, {t: 'write', at: 10, value: 3},
      {t: 'alloc', id: 'b', at: 5, n: 2, label: 'b'}, {t: 'write', at: 5, value: 8},
      {t: 'alloc', id: 'c', at: 13, n: 2, label: 'c'}, {t: 'write', at: 13, value: 12},
      {t: 'point', at: 11, to: 5}, {t: 'point', at: 6, to: 13}, {t: 'point', at: 14, to: null},
      {t: 'var', name: 'head', value: hexAddr(10)},
      {t: 'point', at: 11, to: 13}, {t: 'free', id: 'b'}, {t: 'done'},
    ];
    let writes = 0;
    yield* playMemory({view: mem, cap: F.cap, vars: F.vars}, ev, {
      say: {
        alloc: e => (e.id === 'A' ? 'An array: one block, its elements in consecutive words.' : e.id === 'a' ? 'A list node: two words, a key and next, wherever there is room.' : ''),
        point: e => (e.at === 11 && e.to === 13 ? 'Delete b: a.next takes b.next, and the arrow swings past b.' : ''),
        var: e => (e.name === 'A' ? 'The variable A holds the address of the first word, 0x100.' : 'head holds the address of the first node, a, at 0x150.'),
      },
      key: {
        var: e => (e.name === 'A' ? 'An array: consecutive words; A[i] is at A + 8i, found by arithmetic.' : e.name === 'head' ? 'A list: nodes anywhere; each next word holds an address, drawn as an arrow.' : null),
        free: () => "b freed: its words are blank again, the list skips it.",
        write: () => (++writes, null),
      },
    });
  }

  /* 19. Memory: a dynamic array doubles; resize and copy */
  {
    const F = yield* open('Memory: a dynamic array doubles', 'A', {aux: false, vars: true, history: true});
    const mem = new MemoryView(T, F.L.stage, {words: 16, cols: 8});
    F.put('stage', mem.root);
    F.vars!.declare('n', 'cap', 'A'); // A last: its struck old value has room on the right
    yield* mem.appear();
    const start: MemEvent[] = [
      {t: 'alloc', id: 'A', at: 0, n: 4, label: 'A'},
      ...[5, 8, 2, 9].map((v, i): MemEvent => ({t: 'write', at: i, value: v})),
      {t: 'var', name: 'A', value: hexAddr(0)}, {t: 'var', name: 'n', value: 4}, {t: 'var', name: 'cap', value: 4},
    ];
    const grow = run(pushBack({id: 'A', at: 0, n: 4, cap: 4}, 7, 8));
    let copies = 0;
    yield* playMemory({view: mem, cap: F.cap, vars: F.vars}, [...start, ...grow, {t: 'done'}], {
      say: {
        alloc: e => (e.id === 'A' ? 'Four slots, all used.' : 'append(7) finds no room: allocate a block twice the size.'),
        free: () => 'A points at the new block; the old one is freed.',
      },
      key: {
        write: e => (e.from !== undefined && ++copies === 4 ? 'Every value copied into the new block: n copies, paid once per doubling.' : null),
        var: e => (e.name === 'n' && e.value === 5 ? 'A now holds 0x140 (was 0x100); 7 appended; the old block is free.' : null),
      },
    });
  }

  /* 20. Call stack: recursion */
  {
    const F = yield* open('Call stack: recursion', 'A', {aux: false});
    const ev = [...run(factorial(4)), {t: 'done'}] as CallEvent[];
    const stack = new CallStackView(T, F.L.stage, {depth: 5});
    F.put('stage', stack.root);
    yield* stack.appear();
    yield* playCallStack({stack, cap: F.cap}, ev, {
      key: {
        call: e => (e.args[0] === 0 ? 'Five frames: each fact(n) waits on the one above it; the running call on top.' : null),
        return: e => (e.value === 6 ? 'fact(3) returned 6 into its caller\'s r; fact(4) runs again and returns 4 · 6 = 24.' : null),
      },
    });
  }

  /* 21. Call stack beside merge sort */
  {
    const F = yield* open('Call stack: merge sort', 'A', {aux: false});
    const [lb, rb] = split(F.L.stage, 608);
    const vals = [5, 2, 6, 1, 4, 3];
    const a = new ArrayView(T, vals, lb, {indices: 0, levels: 3, room: {above: 24, below: 24}});
    const stack = new CallStackView(T, rb, {depth: 3, maxTier: 1});
    F.put('stage', a.root, stack.root);
    yield* all(a.appear(), stack.appear());
    let merges = 0;
    for (const e of collect(mergeSort(vals)).events) {
      if (e.t === 'split') {
        yield* all(stack.push('msort', [e.lo, e.hi], [['mid', e.mid]]),
                   playArray({a, cap: F.cap}, [e], {say: {split: x => `msort(${x.lo}, ${x.hi}) calls itself on both halves.`}}));
      } else if (e.t === 'merge') {
        yield* playArray({a, cap: F.cap}, [e], {
          key: {merge: () => (++merges === 2 ? 'Each split pushes a frame msort(lo, hi) with its mid; each merge pops one.' : null)},
        });
        yield* stack.pop();
      } else yield* playArray({a, cap: F.cap}, [e], {key: {done: () => 'Sorted; every frame popped: the stack depth was the recursion depth, 3.'}});
    }
  }

  /* 22. Lists: doubly linked; circular with a sentinel */
  {
    const F = yield* open('Pointers: doubly linked, circular, sentinel', 'C', {split: 0.5});
    const top = new PointerView(T, F.L.stage);
    const bot = new PointerView(T, F.L.stage2!);
    F.put('stage', top.root).put('stage2', bot.root);
    const S0 = listShape([['x', 5], ['y', 1], ['z', 7]], {doubly: true, circular: true, sentinel: true});
    const S1 = listShape([['x', 5], ['z', 7]], {doubly: true, circular: true, sentinel: true});
    yield* bot.build(S0);
    const D0 = listShape([['a', 3], ['b', 8], ['c', 12]], {doubly: true});
    const D1 = listShape([['a', 3], ['b', 8], ['n', 10], ['c', 12]], {doubly: true});
    yield* playPointer({view: top, cap: F.cap}, [
      {t: 'build', shape: D0}, {t: 'op', op: parseOps('insert 10')[0]},
      {t: 'visit', id: 'a'}, {t: 'follow', from: 'a', to: 'b'},
      {t: 'shape', shape: D1, how: 'insert', at: 'n'},
    ] as PointerEvent[], {
      say: {shape: () => 'n is linked in after b: four pointers change, two next and two prev.'},
      key: {shape: () => 'Doubly linked: next over, prev under; a head and a tail.'},
    });
    yield* playPointer({view: bot, cap: F.cap}, [
      {t: 'op', op: parseOps('delete 1')[0]},
      {t: 'visit', id: 'nil'}, {t: 'follow', from: 'nil', to: 'x'}, {t: 'follow', from: 'x', to: 'y'}, {t: 'found', id: 'y'},
      {t: 'shape', shape: S1, how: 'delete'}, {t: 'done'},
    ] as PointerEvent[], {
      say: {op: () => 'Below, a circular list with a sentinel nil: the last node leads back to nil, nil to the first.',
            shape: () => 'y unlinked: x and z now point at each other; no case for an end of the list.'},
      key: {found: () => 'Circular with a sentinel: the ways back go round; nil holds no key.',
            shape: () => 'y deleted: with the sentinel, every node has a node on each side.'},
    });
  }

  /* 23. A stack */
  {
    const F = yield* open('Stack: a column on a floor', 'A', {aux: false});
    const st = new SeqView(T, F.L.stage, {dir: 'up', cap: 4});
    F.put('stage', st.root);
    yield* st.appear();
    yield* playSeq({kind: 'stack', seq: st, cap: F.cap}, run(seqScript('stack', 'push 4, push 7, push 1, pop, push 9, top')), {
      key: {peek: () => 'Stack: in and out at the top only; the top marker follows; 1 came out first, last in.'},
    });
  }

  /* 24. A deque */
  {
    const F = yield* open('Deque: a row with two ends', 'A', {aux: false});
    const dq = new SeqView(T, F.L.stage, {dir: 'right', cap: 6, maxTier: 1.5});
    F.put('stage', dq.root);
    yield* dq.appear();
    yield* dq.fill([6, 1]);
    yield* playSeq({kind: 'deque', seq: dq, cap: F.cap},
      run(seqScript('deque', 'push_back 3, push_front 8, push_back 5, push_front 2, pop_back, pop_front', {start: [6, 1]})), {
        key: {push: e => (e.value === 2 ? 'Deque: items join at either end; the front and back markers glide with them.' : null)},
      });
  }

  /* 25. A queue in a circular buffer: the ring and the formulas that place head and the free slot */
  {
    const F = yield* open('Queue: a circular buffer', 'A', {aux: false});
    const [lb, rb] = split(F.L.stage, 704, 16);
    const cap = 6, start = [2, 7, 5], head = 3;
    const ringV = new RingView(T, lb, cap, {maxTier: 1.25, names: {tail: 'free'}});
    const expr = new ExprView(T, rb, {rows: [['free = (head + n) mod m', `= (${head} + ${start.length}) mod ${cap} = ${(head + start.length) % cap}`], ['head ← (head + 1) mod m', '']]});
    F.put('stage', ringV.root);
    F.root.add(expr.root);
    yield* all(ringV.appear(), expr.appear());
    for (const [k, v] of start.entries()) yield* ringV.write((head + k) % cap, v);
    yield* all(ringV.setSlot(start.map((_, k) => (head + k) % cap), 'idle'), ringV.aim(head, (head + start.length) % cap));
    yield* F.cap.say('Slots 3 to 5 hold the queue; head is its first slot, free the next one.');
    yield* playSeq({kind: 'queue', ring: ringV, expr, cap: F.cap},
      run(seqScript('queue', 'enqueue 4, enqueue 9, dequeue, dequeue, enqueue 6', {cap, start, head})), {
        key: {
          push: e => (e.slot === 0 ? 'free wrapped from slot 5 round to slot 0: in the ring it is just the next slot.' : null),
        },
      });
  }

  /* 26. Heap: the array read as a tree, extract-min, back */
  {
    const F = yield* open('Heap: extract-min in tree and array', 'C', {split: 0.55});
    const keys = [1, 3, 2, 7, 4, 6, 5];
    const tree = new TreeView(T, F.L.stage);
    const arr = new ArrayView(T, keys, F.L.stage2!, {indices: 0, room: {above: 24, below: 24}});
    F.put('stage', tree.root).put('stage2', arr.root);
    yield* arr.appear();
    const ev = run(heapScript(keys, 'extract-min')) as TreeEvent[];
    const body = ev.filter(e => e.t !== 'done');
    let swaps = 0;
    yield* playTree({tree, cap: F.cap, array: arr, slotOf}, [{t: 'gather', tree: heapShape(keys)}, ...body, {t: 'scatter'}, {t: 'done'}], {
      say: {found: () => 'The minimum sits at the root: 1. The last key, 5, takes its place.'},
      key: {
        gather: () => 'The array read as a tree: slot i has its children in slots 2i + 1 and 2i + 2.',
        swap: () => (++swaps === 2 ? 'Sift-down: 5 sinks, swapping with its smaller child, in both views at once.' : null),
      },
    });
  }

  /* 27. A Fibonacci heap's root list */
  {
    const F = yield* open('Fibonacci heap: the root list', 'A', {aux: false});
    const fib = new PointerView(T, F.L.stage, {radius: 44, room: {above: 120}});
    F.put('stage', fib.root);
    const N = (id: string, kids: FibTree[] = [], marked = false): FibTree => ({id, key: Number(id), kids, marked});
    const h33 = N('33'), h36 = N('36'), h27 = N('27'), h22 = N('22', [], true), h37 = N('37');
    const S0 = fibShape([N('21'), N('4', [N('15', [h33], true), N('28', [h36])]), N('13', [h27]), N('19', [h22, h37])], '4');
    const S1 = fibShape([N('21'), N('15', [h33], true), N('28', [h36]), N('13', [h27]), N('19', [h22, h37])], '21');
    const S2 = fibShape([N('21'), N('15', [h33, N('28', [h36])], true), N('13', [h27]), N('19', [h22, h37])], '21');
    const S3 = fibShape([N('21'), N('15', [h33, N('28', [h36]), N('19', [h22, h37])], true), N('13', [h27])], '13');
    yield* playPointer({view: fib, cap: F.cap}, [
      {t: 'build', shape: S0}, {t: 'op', op: parseOps('extract-min')[0]}, {t: 'found', id: '4'},
      {t: 'shape', shape: S1, how: 'delete', at: '15'},
      {t: 'shape', shape: S2, how: 'link', at: '15'},
      {t: 'shape', shape: S3, how: 'link', at: '15'}, {t: 'done'},
    ] as PointerEvent[], {
      say: {
        found: () => 'min points at 4: take it out.',
        shape: e => (e.shape === S1 ? "4's children join the root list." : e.shape === S2 ? 'Consolidate: 15 and 28 have one child each; 28 goes under 15.'
          : '15 and 19 have degree two: 19 goes under 15. The new min is 13.'),
      },
      key: {
        build: () => 'Root list: a circle of trees, linked both ways; min points in; marked nodes carry a dot.',
        shape: e => (e.shape === S3 ? 'Consolidated: no two roots of one degree; the circle turned to start at the new min.' : null),
      },
    });
  }

  /* 28. Open addressing: linear probing with tombstones */
  {
    const F = yield* open('Hashing: open addressing, linear probing', 'A', {aux: false});
    const m = 7;
    const table = new ArrayView(T, Array(m).fill(null) as unknown as number[], F.L.stage, {indices: 0, room: {above: 160, below: 104}});
    const layer = (<Node />) as Node;
    const ptr = new Pointers(T).add('h(k)', T.frontier);
    F.put('stage', table.root, layer);
    F.root.add(ptr.root);
    yield* all(table.appear(), table.setCell([...Array(m).keys()], 'dim'));
    let places = 0;
    yield* playHash({T, table, layer, ptr, cap: F.cap}, run(openAddressing(m, 'insert 10, insert 17, insert 24, delete 17, find 24, insert 31')), {
      key: {
        place: e => (++places === 3 ? 'Linear probing: 24 hashed to slot 3 and walked on to the first free slot, 5.' : e.key === 31 ? '31 reuses the tombstone\'s slot, the first free one on its way.' : null),
        found: e => (e.key === 24 && e.slot !== null ? 'A tombstone (†, dashed) keeps the search for 24 going past slot 4.' : null),
      },
    });
  }

  /* 29. Trie */
  {
    const F = yield* open('Tree: a trie, letters on the links', 'A', {aux: false});
    const trie = new TreeView(T, F.L.stage, {radius: 28});
    F.put('stage', trie.root);
    yield* playTree({tree: trie, cap: F.cap}, run(trieScript(['an', 'and', 'ant', 'be', 'bed', 'bee'], parseOps('insert art, find be'))) as TreeEvent[], {
      say: {build: () => 'One node per prefix; the letter is on the link; a word ends at a thick node.'},
      key: {
        shape: () => 'insert(art): the walk follows a, then two new nodes, r and t; art ends at a thick node.',
        found: e => (e.id === 'be' ? 'find(be): two letters down, and the node is a word end: found.' : null),
      },
    });
  }

  /* 30. Sets: containers of coloured chips beside the vertices of a tree, the smaller merged into the larger */
  {
    const F = yield* open('Sets: small-to-large merging', 'A', {aux: false});
    const tree: SetTree = {root: 'r', children: {r: ['a', 'b'], a: [], b: []}, colour: {r: 1, a: 2, b: 1}};
    const ids = ['r', 'a', 'b'];
    const at = fit(F.L.stage, {r: [1, 1], a: [0, 0], b: [2, 0]}, {pad: 140});
    const edges: [string, string, number][] = [['r', 'a', 1], ['r', 'b', 1]];
    const g = new GraphView(T, {nodes: at, edges, weights: false, directed: false});
    const chip = 44;
    const sizes = ids.map(() => SetBoard.size(2, chip));
    const picks = placeLabels({
      nodes: new Map(ids.map(v => [v, {x: at[v][0], y: at[v][1]}])), r: g.r, edges: edges.map(e => [e[0], e[1]] as [string, string]),
      labels: ids.map((node, i) => ({node, ...sizes[i]})), sides: [[1, 0], [-1, 0], [0, 1], [0, -1]], bounds: F.L.stage,
    });
    const spots: Record<string, SetSpot> = Object.fromEntries(ids.map((v, i) => [v, {x: picks[i].x, y: picks[i].y, ...sizes[i]}]));
    const board = new SetBoard(T, {spots, chip, colours: c => [T.current, T.update, T.final, T.frontier][(c - 1) % 4]});
    F.put('stage', g.root, board.root);
    yield* g.appear();
    yield* playSets({T, g, board, code: F.code, cap: F.cap}, collect(setsRun(tree)).events, {
      key: {insert: e => (e.fresh ? 'A chip of the smaller container flies into the larger one.' : 'A colour already there: the chip lands on its twin and dissolves.')},
    });
  }

  /* 31. Masks: the 2^n subsets of an n-bit universe on a grid, a round of the zeta transform pair by pair */
  {
    const F = yield* open('Masks: sum over subsets', 'A', {aux: false});
    const a = [1, 0, 2, 1];
    const grid = new MaskGrid(T, F.L.stage, 2, a);
    F.put('stage', grid.root);
    const events: MaskEvent[] = [{t: 'init', n: 2, values: a}, ...collect(maskRounds(2, a, 1)).events, {t: 'done', values: []}];
    yield* grid.appear();
    yield* playMasks({grid, code: F.code, cap: F.cap}, events, {
      key: {round: e => `The round for bit ${e.bit}: the masks with that bit take the mask without it.`},
    });
  }

  /* 32. Intervals with ranges: divide and conquer on a layer */
  {
    const F = yield* open('Intervals with ranges: divide and conquer', 'A', {aux: 200});
    const events = collect(dcAlgorithm.run(dcExample)).events as DcEvent[];
    const calls = events.filter((e): e is Extract<DcEvent, {t: 'call'}> => e.t === 'call');
    const depths = Math.max(...calls.map(c => c.depth)) + 1;
    const view = new DcRange(T, F.L.stage, F.L.aux!, dcExample.x.length, dcExample.k, depths);
    F.put('stage', view.root);
    F.put('aux', view.aux);
    yield* view.appear();
    yield* playDc({view, depthOf: new Map(calls.map(c => [c.id, c.depth])), code: F.code, cap: F.cap}, events, {
      key: {scan: e => `The middle ${e.m} scans only the splits ${e.from}..${e.to}; the best one bounds the two halves.`},
    });
  }

  /* 33. A heap of subsets: extend and shift, the sums coming out in order */
  {
    const F = yield* open('Heap of subsets', 'A', {aux: 232});
    const a = [1, 2, 4];
    const events = collect(subsetSums(a, 5)).events as SubsetEvent[];
    const view = new SubsetHeap(T, F.L.stage, F.L.aux!, a, 5, 4);
    F.put('stage', view.root);
    F.put('aux', view.aux);
    yield* view.appear();
    yield* playSubsets({view, code: F.code, cap: F.cap}, events, {
      key: {push: e => (e.kind === 'extend' ? 'Extend: the parent plus the next element.' : e.kind === 'shift' ? 'Shift: the last element replaced by the next.' : null)},
    });
  }
});
