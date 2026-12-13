// The gallery (meta/SPEC.md §18.4 item 7): every view and every motion of the
// animation library, page by page, for reviewing the look before scenes are
// made in numbers. Not tied to a note; built by `make anim-gallery` into
// dist-gallery/, key frames to output-gallery/gallery/.
import {Node, Txt, makeScene2D} from '@motion-canvas/2d';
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
import {fit, layout, type Box, type StageLayout} from '../src/lib/layouts.ts';
import {mark, resetMarks} from '../src/lib/marks';
import {DUR} from '../src/lib/motion.ts';
import {parseOps} from '../src/lib/ops.ts';
import {Caption} from '../src/lib/panels';
import {Pseudocode} from '../src/lib/pseudo';
import {FONT, FS, useTheme} from '../src/lib/theme';
import {CompareBadge, Pointers, VarsPanel} from '../src/lib/widgets';
import {bfs, dfs, insertion, kruskal, lcs, mergeSort} from './demo.ts';

export default makeScene2D(function* (view) {
  const T = useTheme();
  resetMarks();
  view.fill(T.bg);
  const A = layout('A'), B = layout('B'), C = layout('C');
  const cap = new Caption(T, {position: A.caption});
  const title = (<Txt text="" position={A.title} offset={[-1, 0]} fontFamily={FONT.serif} fontSize={FS.title} fill={T.ink} />) as Txt;
  view.add([title, cap.root]);
  let page: Node | null = null;

  /** A new page: the old one fades, the title changes; returns the page's root. */
  function* open(name: string): Generator<ReturnType<ThreadGenerator['next']>['value'], Node> {
    const old = page;
    page = (<Node />) as Node;
    view.add(page);
    yield* all(old ? old.opacity(0, DUR.move) : undefined, title.opacity(0, DUR.quick), cap.say(''));
    old?.remove();
    title.text(name);
    yield* title.opacity(1, DUR.quick);
    return page;
  }
  const code = (L: StageLayout, o: {fontSize?: number; lineHeight?: number} = {}) => {
    const c = new Pseudocode(T, {position: [L.code.x, L.code.y], width: L.code.w, fontSize: o.fontSize ?? 29, lineHeight: o.lineHeight});
    page!.add(c.root);
    return c;
  };
  function* key(t: string, caption: string): ThreadGenerator {
    mark(t, {key: true, caption});
    yield* waitFor(DUR.key);
  }
  const half = (b: Box, k: 0 | 1, n = 2): Box => ({x: b.x, y: b.y + (k * b.h) / n, w: b.w, h: b.h / n});

  /* 1. Layout A, graph: DFS colours, discovery/finish times, edge classes */
  {
    const p = yield* open('Layout A · graph: depth-first search');
    const nodes = ['a', 'b', 'c', 'd', 'e'];
    const edges: [string, string, number][] = [['a', 'b', 1], ['a', 'c', 1], ['a', 'd', 1], ['b', 'd', 1], ['d', 'a', 1], ['c', 'd', 1], ['e', 'c', 1]];
    const at = fit(A.stage, {a: [0, 1], b: [1.6, 1.8], c: [1.6, 0], d: [3.2, 1], e: [3.2, -0.6]}, {pad: 110});
    const g = new GraphView(T, {nodes: at, edges: edges.map(([u, v]): EdgeSpec => (u + v === 'da' ? [u, v, 1, 25] : [u, v, 1])), weights: false, tagBelow: ['c', 'e']});
    const c = code(A);
    p.add(g.root);
    yield* all(g.appear(), c.root.opacity(1, DUR.travel));
    const ev = collect(dfs(nodes, edges)).events.filter(e => e.t !== 'order');
    yield* playGraph({T, g, code: c, cap}, ev, {
      lines: {},
      say: {
        discover: e => `Discover ${e.u} at time ${e.time}: gray.`,
        close: e => `${e.u} finishes at time ${e.time}: black.`,
        classify: e => `${e.u} → ${e.v} is a ${e.kind} edge.`,
      },
      key: {classify: e => (e.kind === 'back' ? 'DFS: gray, times d/f, a back edge (dashed red).' : e.u === 'e' ? 'Every edge classified: tree, back, forward, cross.' : null)},
    });
  }

  /* 2. Graph: BFS layers, then a topological order strip */
  {
    const p = yield* open('Graph: BFS layers, topological order');
    const nodes = ['s', 'a', 'b', 'c', 'd', 'e'];
    const edges: [string, string, number][] = [['s', 'a', 1], ['s', 'b', 1], ['a', 'c', 1], ['b', 'c', 1], ['c', 'd', 1], ['b', 'e', 1], ['e', 'd', 1]];
    const at = fit(A.stage, {s: [0, 0.5], a: [1.3, 1.4], b: [1.3, -0.4], c: [2.6, 0.5], e: [2.6, -1.3], d: [3.9, -0.4]}, {pad: 100});
    const g = new GraphView(T, {nodes: at, edges, weights: false, tagBelow: ['b', 'e', 'd']});
    const c = code(A);
    const strip = new OrderStrip(T, {position: [A.panel.x + 150, A.panel.y + 140], label: 'order'});
    p.add([g.root, strip.root]);
    yield* all(g.appear(), c.root.opacity(1, DUR.travel));
    yield* playGraph({T, g, code: c, cap, strip}, collect(bfs(nodes, edges, 's')).events, {
      lines: {},
      say: {discover: e => `${e.u} is in layer ${e.layer}.`},
      key: {settle: e => (e.u === 'd' ? 'BFS: each vertex tagged with its layer.' : null)},
    });
    const order = collect(dfs(nodes, edges)).events.filter(e => e.t === 'order');
    yield* playGraph({T, g, code: c, cap, strip}, order, {
      lines: {},
      say: {order: e => `${e.u} finishes: it goes to the front of the order.`},
      key: {order: e => (e.u === 's' ? 'Topological order: vertices fly into the strip.' : null)},
    });
  }

  /* 3. Graph: MST edges accepted or rejected */
  {
    const p = yield* open('Graph: spanning tree, edges taken or skipped');
    const nodes = ['p', 'q', 'r', 's', 't'];
    const edges: [string, string, number][] = [['p', 'q', 4], ['p', 'r', 1], ['q', 'r', 2], ['q', 's', 5], ['r', 's', 8], ['r', 't', 3], ['s', 't', 6]];
    const at = fit(A.stage, {p: [0, 0], q: [1.6, 1], r: [1.6, -1], s: [3.2, 1], t: [3.2, -1]}, {pad: 100});
    const g = new GraphView(T, {nodes: at, edges, directed: false});
    const c = code(A);
    p.add(g.root);
    yield* all(g.appear(), c.root.opacity(1, DUR.travel));
    yield* playGraph({T, g, code: c, cap}, collect(kruskal(nodes, edges)).events as GraphEvent[], {
      lines: {},
      say: {accept: e => `Take ${e.u}–${e.v}: it joins two trees.`, reject: e => `Skip ${e.u}–${e.v}: it would close a cycle.`},
      key: {reject: e => (e.u === 'q' && e.v === 'r' ? 'Kruskal: taken edges green, a skipped edge dashed.' : null),
            accept: e => (e.u === 'q' && e.v === 's' ? 'The spanning tree is complete.' : null)},
    });
  }

  /* 4. Layout B, array: lift, probe with the badge, shift, drop; pointers and variables */
  {
    const p = yield* open('Layout B · array: insertion sort');
    const a = new ArrayView(T, [3, 1, 2, 5], B.stage, {indices: 0});
    const c = code(B, {fontSize: 28, lineHeight: 40});
    const ptr = new Pointers(T).add('j', T.current).add('i', T.frontier);
    const vars = new VarsPanel(T, ['j', 'key'], {position: [B.panel.x + 20, B.panel.y + 60]});
    const badge = new CompareBadge(T);
    p.add([a.root, ptr.root, vars.root, badge.root]);
    yield* all(a.appear(), c.root.opacity(1, DUR.travel));
    const ev: ArrayEvent[] = [{t: 'range', lo: 0, hi: 3}, ...collect(insertion([3, 1, 2, 5])).events];
    let probes = 0;
    yield* playArray({a, code: c, cap, ptr, vars, badge}, ev, {
      lines: {lift: '\\mathit{key}\\gets A[j]', probe: 'i\\ge0', shift: 'A[i+1]\\gets A[i]', drop: 'A[i+1]\\gets\\mathit{key}', done: 'return'},
      say: {
        lift: e => `Take key = A[${e.i}] out of the array.`,
        probe: e => `Is A[${e.i}] > key = ${e.key}?`,
        shift: e => `Shift A[${e.from}] one place right.`,
        drop: e => `Drop key into A[${e.i}].`,
        done: () => 'Sorted.',
      },
      key: {
        probe: () => (++probes === 2 ? 'Badge: A[i] > key, shown true; pointers i, j; variables.' : null),
        drop: e => (e.i === 0 ? 'The held key dropped into its place.' : null),
        done: () => 'Every cell final.',
      },
    });
    yield* a.range(1, 0);
  }

  /* 5. Array: split and merge */
  {
    const p = yield* open('Array: split and merge');
    const a = new ArrayView(T, [4, 1, 3, 6, 2, 5], {x: -900, y: -420, w: 1800, h: 820}, {top: -300, levelH: 130, indices: false});
    p.add(a.root);
    yield* a.appear();
    let merges = 0;
    yield* playArray({a, cap}, collect(mergeSort([4, 1, 3, 6, 2, 5])).events, {
      say: {split: e => `Split ${e.lo}..${e.hi} after ${e.mid}.`, merge: e => `Merge ${e.lo}..${e.mid} with ${e.mid + 1}..${e.hi}.`, done: () => 'Merged back into one sorted row.'},
      key: {split: e => (e.lo === 0 && e.hi === 1 ? 'Split: each range drops a level, the halves move apart.' : null),
            merge: () => (++merges === 3 ? 'Merge: cells rise into place in sorted order.' : null)},
    });
  }

  /* 6. Array: bars, buckets */
  {
    const p = yield* open('Array: bars, buckets');
    const bars = new ArrayView(T, [5, 2, 8, 3, 6], {x: -900, y: -400, w: 820, h: 780}, {bars: true, cellW: 100});
    const cells = new ArrayView(T, [21, 13, 32, 11, 23], {x: 40, y: -420, w: 860, h: 820}, {top: -290});
    cells.buckets(['0', '1', '2', '3'], 260);
    p.add([bars.root, cells.root]);
    yield* all(bars.appear(), cells.appear());
    yield* cap.say('Bars: a swap lifts one bar over the other. Cells go to buckets by their last digit.');
    yield* bars.compare(0, 1, false);
    yield* bars.swap(0, 1);
    yield* bars.setCell([0, 1], 'idle');
    for (const [i, b] of [[0, 1], [1, 3], [2, 2], [3, 1], [4, 3]] as [number, number][]) yield* cells.toBucket(i, b);
    yield* key('Buckets', 'Bars after a swap; cells dropped into buckets 1, 2, 3.');
    yield* cells.gather();
    yield* key('Gather', 'The buckets emptied back into the row, in bucket order.');
  }

  /* 7. Layout C: a heap as tree and array, linked */
  {
    const p = yield* open('Layout C · heap: tree and array, linked');
    const heap = (keys: number[]): TreeShape => ({
      root: 'n0',
      nodes: Object.fromEntries(keys.map((k, i) => [`n${i}`, {keys: [k], children: [2 * i + 1, 2 * i + 2].filter(j => j < keys.length).map(j => `n${j}`)}])),
    });
    const tree = new TreeView(T, C.stage, {radius: 34});
    const arr = new ArrayView(T, [1, 3, 2, 7, 4, ''], C.stage2!, {top: C.stage2!.y + 60});
    const c = code(C);
    p.add([tree.root, arr.root]);
    yield* all(c.root.opacity(1, DUR.travel), arr.appear());
    const slotOf = (id: string) => Number(id.slice(1));
    const S = {tree, cap, code: c, array: arr, slotOf};
    yield* playTree(S, [{t: 'build', tree: heap([1, 3, 2, 7, 4])}, {t: 'op', op: parseOps('insert 0')[0]}], {say: {op: () => 'insert(0): it goes into the next free place.'}});
    yield* all(tree.show(heap([1, 3, 2, 7, 4, 0])), arr.write(5, 0));
    yield* playTree(S, [{t: 'visit', id: 'n5'}, {t: 'swap', a: 'n5', b: 'n2'}, {t: 'swap', a: 'n2', b: 'n0'}, {t: 'done'}], {
      say: {swap: () => "0 is smaller than its parent: the keys swap, in both views."},
      key: {swap: e => (e.b === 'n0' ? 'Sift-up: keys swap in the tree and the array at once.' : null)},
    });
  }

  /* 8. Tree: search path, insert, recolour, fields, rotation */
  {
    const p = yield* open('Tree: insert, recolour, fields, rotation');
    const tree = new TreeView(T, A.stage);
    const badge = new CompareBadge(T);
    const c = code(A);
    p.add([tree.root, badge.root]);
    yield* c.root.opacity(1, DUR.travel);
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
    yield* playTree({tree, cap, code: c, badge}, ev, {
      say: {
        compare: e => `${e.key} ${e.result} ${e.with}: go ${e.result === '<' ? 'left' : 'right'}.`,
        shape: e => (e.how === 'insert' ? '5 becomes a red leaf.' : 'Rotate right at 4: 2 becomes the root.'),
        field: () => 'A stored field changes: the height h.',
        recolor: e => `${e.id} is recoloured ${e.color}.`,
      },
      key: {
        compare: e => (e.id === 'f' ? 'Search path in blue; the badge compares 5 with 6.' : null),
        shape: e => (e.how === 'insert' ? 'Inserted: a new red leaf; red and black nodes.' : 'Rotation: nodes glide, links follow.'),
      },
    });
  }

  /* 9. Tree: a multi-key node splits */
  {
    const p = yield* open('Tree: a B-tree node splits');
    const tree = new TreeView(T, A.stage, {keyW: 60, levelH: 170});
    const c = code(A);
    p.add(tree.root);
    yield* c.root.opacity(1, DUR.travel);
    const full: TreeShape = {root: 'r', nodes: {r: {keys: [20], children: ['L', 'R']}, L: {keys: [3, 7, 10, 14, 18], children: []}, R: {keys: [25, 30], children: []}}};
    const split: TreeShape = {root: 'r', nodes: {r: {keys: [10, 20], children: ['L', 'M', 'R']}, L: {keys: [3, 7], children: []}, M: {keys: [14, 18], children: []}, R: {keys: [25, 30], children: []}}};
    yield* playTree({tree, cap, code: c}, [
      {t: 'build', tree: full},
      {t: 'shape', tree: split, how: 'split', at: 'r', up: {key: 10, from: 'L', to: 'r'}},
      {t: 'done'},
    ], {
      say: {build: () => 'The left node holds five keys, one too many.', shape: () => 'It splits: the middle key 10 moves up into the parent.'},
      key: {build: () => 'A node with five keys, before the split.', shape: () => 'After the split: 10 in the parent, two halves below.'},
    });
  }

  /* 10. Table: a DP cell from the cells it uses, fill order, traceback */
  {
    const p = yield* open('Table: dynamic programming');
    const x = 'ACB', y = 'AB';
    const tb = new TableView(T, A.stage, {rows: x.length + 1, cols: y.length + 1, rowLabels: ['', ...x], colLabels: ['', ...y], cellW: 110, cellH: 84});
    const c = code(A);
    p.add(tb.root);
    yield* all(tb.appear(), c.root.opacity(1, DUR.travel));
    let n = 0;
    yield* playTable({table: tb, cap, code: c}, collect(lcs(x, y)).events, {
      say: {base: () => 'Base cases: the first row and column are 0.', order: () => 'Fill order: row by row.',
            cell: e => `L[${e.at[0]}][${e.at[1]}] from ${e.from.length} cell${e.from.length > 1 ? 's' : ''}.`, trace: () => 'Traceback from the corner.'},
      key: {cell: () => (++n === 4 ? 'A cell from the cells it uses: arrows and the expression.' : null), trace: () => 'Traceback: the path lit back to the start.'},
    });
  }

  /* 11. Table: 1D table, matrix */
  {
    const p = yield* open('Table: one row, a matrix');
    const fib = new TableView(T, half(A.stage, 0), {rows: 1, cols: 7, colLabels: ['0', '1', '2', '3', '4', '5', '6']});
    const m = new TableView(T, half(A.stage, 1), {rows: 3, cols: 3, matrix: true, name: 'A', cellW: 90, cellH: 66});
    const c = code(A);
    p.add([fib.root, m.root]);
    yield* all(fib.appear(), m.appear(), c.root.opacity(1, DUR.travel));
    yield* playTable({table: fib, cap}, [
      {t: 'base', cells: [[0, 0]], value: 0}, {t: 'base', cells: [[0, 1]], value: 1},
      ...[2, 3, 4, 5, 6].map(k => ({t: 'cell' as const, at: [0, k] as [number, number], value: [0, 1, 1, 2, 3, 5, 8][k], from: [[0, k - 2], [0, k - 1]] as [number, number][]})),
    ], {say: {cell: e => `F(${e.at[1]}) = F(${e.at[1] - 2}) + F(${e.at[1] - 1}).`}});
    yield* m.fill([[2, 0, 1], [0, 3, 0], [1, 0, 2]]);
    yield* m.setCell([[0, 0], [1, 1], [2, 2]], 'current');
    yield* key('Row and matrix', 'A one-row table filled left to right; a matrix with its diagonal lit.');
  }

  /* 12. Pointer: a linked list, hash chains */
  {
    const p = yield* open('Pointers: a list, hash chains');
    const list = new PointerView(T, half(A.stage, 0, 3));
    const hash = new PointerView(T, {...half(A.stage, 1, 3), h: (A.stage.h * 2) / 3}, {rowH: 84});
    const c = code(A);
    p.add([list.root, hash.root]);
    yield* c.root.opacity(1, DUR.travel);
    const L0 = listShape([['a', 3], ['b', 8], ['c', 12]]);
    const L1 = listShape([['a', 3], ['b', 8], ['n', 10], ['c', 12]]);
    yield* playPointer({view: list, cap, code: c}, [
      {t: 'build', shape: L0}, {t: 'op', op: parseOps('insert 10')[0]},
      {t: 'visit', id: 'head'}, {t: 'follow', from: 'head', to: 'a'}, {t: 'follow', from: 'a', to: 'b'},
      {t: 'shape', shape: L1, how: 'insert', at: 'n'},
    ] as PointerEvent[], {say: {follow: e => `Follow the link ${e.from} → ${e.to}.`, shape: () => 'The new node is linked in; the links swing.'}});
    yield* playPointer({view: hash, cap}, [
      {t: 'build', shape: chainShape([[['x', 12], ['y', 4]], [], [['z', 6]], [['w', 7], ['v', 3]]])},
      {t: 'visit', id: 'slot3'}, {t: 'follow', from: 'slot3', to: 'w'}, {t: 'follow', from: 'w', to: 'v'}, {t: 'found', id: 'v'},
    ] as PointerEvent[], {
      say: {visit: () => 'h(3) = 3: walk the chain of slot 3.', found: () => 'Found 3.'},
      key: {found: () => 'A list after an insertion; a hash table with chains, 3 found.'},
    });
  }

  /* 13. Pointer: a skip list */
  {
    const p = yield* open('Pointers: a skip list');
    const sk = new PointerView(T, A.stage, {colW: 140, rowH: 100});
    const c = code(A);
    p.add(sk.root);
    yield* c.root.opacity(1, DUR.travel);
    yield* playPointer({view: sk, cap, code: c}, [
      {t: 'build', shape: skipShape([[3, 1], [6, 3], [9, 1], [12, 2], [17, 1]])}, {t: 'op', op: parseOps('find 12')[0]},
      {t: 'visit', id: '−∞@2'}, {t: 'follow', from: '−∞@2', to: '6@2'}, {t: 'follow', from: '6@2', to: '6@1'},
      {t: 'follow', from: '6@1', to: '12@1'}, {t: 'found', id: '12@1'}, {t: 'done'},
    ] as PointerEvent[], {
      say: {follow: e => (e.to.endsWith('@1') && e.from.startsWith('6@2') ? 'Nothing below 12 further right: go down a level.' : `Move to ${e.to.split('@')[0]}.`), found: () => 'Found 12 on level 1.'},
      key: {found: () => 'Skip list: levels of links; the search path in blue.'},
    });
  }

  /* 14. Pointer: union–find with path compression */
  {
    const p = yield* open('Pointers: union–find');
    const uf = new PointerView(T, A.stage, {colW: 130, rowH: 130});
    const c = code(A);
    p.add(uf.root);
    yield* c.root.opacity(1, DUR.travel);
    const par = {a: 'a', b: 'a', c: 'b', d: 'c', e: 'e', f: 'e'};
    yield* playPointer({view: uf, cap, code: c}, [
      {t: 'build', shape: forestShape(par)}, {t: 'op', op: parseOps('find d')[0]},
      {t: 'visit', id: 'd'}, {t: 'follow', from: 'd', to: 'c'}, {t: 'follow', from: 'c', to: 'b'}, {t: 'follow', from: 'b', to: 'a'},
      {t: 'shape', shape: forestShape({...par, c: 'a', d: 'a'}), how: 'compress', at: 'a'},
      {t: 'op', op: parseOps('union a e')[0]},
      {t: 'shape', shape: forestShape({...par, c: 'a', d: 'a', e: 'a'}), how: 'union', at: 'e'}, {t: 'done'},
    ] as PointerEvent[], {
      say: {follow: e => `Parent of ${e.from} is ${e.to}.`, shape: e => (e.how === 'compress' ? 'Path compression: c and d now point at the root a.' : 'Union: the root e points at a.')},
      key: {visit: () => 'A forest of parent pointers, before find(d).', shape: e => (e.how === 'compress' ? 'Path compression: the links swing to the root.' : null)},
    });
  }

  /* 15. Timeline: intervals on an axis */
  {
    const p = yield* open('Timeline: intervals');
    const tl = new TimelineView(T, A.stage, {t0: 0, t1: 10, rows: 5});
    const c = code(A);
    p.add(tl.root);
    yield* c.root.opacity(1, DUR.travel);
    yield* playTimeline({line: tl, cap, code: c}, [
      {t: 'show', bars: [{id: 'c', start: 0, end: 6}, {id: 'a', start: 1, end: 4}, {id: 'e', start: 6, end: 9}, {id: 'b', start: 3, end: 5}, {id: 'd', start: 5, end: 7}]},
      {t: 'sort', order: ['a', 'b', 'c', 'd', 'e']},
      {t: 'consider', id: 'a'}, {t: 'accept', id: 'a'}, {t: 'sweep', at: 4},
      {t: 'consider', id: 'b'}, {t: 'reject', id: 'b', by: 'a'}, {t: 'consider', id: 'c'}, {t: 'reject', id: 'c', by: 'a'},
      {t: 'consider', id: 'd'}, {t: 'accept', id: 'd'}, {t: 'sweep', at: 7},
      {t: 'consider', id: 'e'}, {t: 'reject', id: 'e', by: 'd'}, {t: 'done'},
    ], {
      say: {sort: () => 'Sorted by finishing time.', accept: e => `Take ${e.id}.`, reject: e => `Skip ${e.id}: it overlaps ${e.by}.`, sweep: e => `The sweep line moves to ${e.at}.`},
      key: {sort: () => 'Intervals as bars, re-sorted by finishing time.', done: () => 'Taken bars green, skipped ones faded; the sweep line.'},
    });
  }
});
