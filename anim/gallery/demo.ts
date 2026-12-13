// Small runs that feed the gallery (gallery.tsx) with real events of each
// family. Not tied to any note; plain TS.
import type {ArrayEvent} from '../src/lib/families/array-events.ts';
import type {GraphEvent} from '../src/lib/families/graph-events.ts';
import type {TableEvent, Cell} from '../src/lib/families/table-events.ts';

export function* insertion(a0: number[]): Generator<ArrayEvent> {
  const a = [...a0];
  for (let j = 1; j < a.length; j++) {
    yield {t: 'pointer', name: 'j', i: j};
    yield {t: 'var', name: 'j', value: j};
    const key = a[j];
    yield {t: 'var', name: 'key', value: key};
    yield {t: 'lift', i: j};
    let i = j - 1;
    yield {t: 'pointer', name: 'i', i};
    for (;;) {
      if (i < 0) break;
      const more = a[i] > key;
      yield {t: 'probe', i, key, op: '>', result: more};
      if (!more) break;
      a[i + 1] = a[i];
      yield {t: 'shift', from: i, to: i + 1};
      i--;
      yield {t: 'pointer', name: 'i', i: i < 0 ? null : i};
    }
    a[i + 1] = key;
    yield {t: 'drop', i: i + 1};
  }
  yield {t: 'pointer', name: 'i', i: null};
  yield {t: 'pointer', name: 'j', i: null};
  yield {t: 'done', values: a};
}

export function* mergeSort(a0: number[]): Generator<ArrayEvent> {
  const a = [...a0];
  function* go(lo: number, hi: number): Generator<ArrayEvent> {
    if (lo >= hi) return;
    const mid = (lo + hi) >> 1;
    yield {t: 'split', lo, mid, hi};
    yield* go(lo, mid);
    yield* go(mid + 1, hi);
    const idx = Array.from({length: hi - lo + 1}, (_, k) => lo + k);
    const order = idx.sort((x, y) => a[x] - a[y] || x - y);
    const vals = order.map(k => a[k]);
    vals.forEach((v, k) => (a[lo + k] = v));
    yield {t: 'merge', lo, mid, hi, order};
  }
  yield* go(0, a.length - 1);
  yield {t: 'done', values: a};
}

type E = [string, string, number];

/** DFS over all vertices in order, with times and edge classes. */
export function* dfs(nodes: string[], edges: E[]): Generator<GraphEvent> {
  const d: Record<string, number> = {}, f: Record<string, number> = {};
  let time = 0;
  function* visit(u: string, from?: string): Generator<GraphEvent> {
    d[u] = ++time;
    yield {t: 'discover', u, from, time: d[u]};
    for (const [x, v] of edges) {
      if (x !== u) continue;
      if (d[v] === undefined) yield* visit(v, u);
      else yield {t: 'classify', u, v, kind: f[v] === undefined ? 'back' : d[u] < d[v] ? 'forward' : 'cross'};
    }
    f[u] = ++time;
    yield {t: 'close', u, time: f[u]};
    yield {t: 'order', u, at: 'front'};
  }
  for (const u of nodes) if (d[u] === undefined) yield* visit(u);
}

/** BFS layers from s. */
export function* bfs(nodes: string[], edges: E[], s: string): Generator<GraphEvent> {
  const layer: Record<string, number> = {[s]: 0};
  yield {t: 'discover', u: s, layer: 0};
  const q = [s];
  while (q.length) {
    const u = q.shift()!;
    for (const [x, v] of edges)
      if (x === u && layer[v] === undefined) {
        layer[v] = layer[u] + 1;
        q.push(v);
        yield {t: 'discover', u: v, from: u, layer: layer[v]};
      }
    yield {t: 'settle', u};
  }
  void nodes;
}

/** Kruskal: edges by weight, taken unless they close a cycle. */
export function* kruskal(nodes: string[], edges: E[]): Generator<GraphEvent> {
  const p: Record<string, string> = Object.fromEntries(nodes.map(v => [v, v]));
  const find = (v: string): string => (p[v] === v ? v : (p[v] = find(p[v])));
  for (const [u, v] of [...edges].sort((x, y) => x[2] - y[2])) {
    const a = find(u), b = find(v);
    if (a === b) yield {t: 'reject', u, v};
    else {
      p[a] = b;
      yield {t: 'accept', u, v};
    }
  }
}

/** LCS length table of x and y, with its fill order and traceback. */
export function* lcs(x: string, y: string): Generator<TableEvent> {
  const m = x.length, n = y.length;
  const L = Array.from({length: m + 1}, () => Array(n + 1).fill(0));
  const order: Cell[] = [];
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) order.push([i, j]);
  yield {t: 'base', cells: [...Array.from({length: n + 1}, (_, j): Cell => [0, j]), ...Array.from({length: m}, (_, i): Cell => [i + 1, 0])], value: 0};
  yield {t: 'order', cells: order};
  for (const [i, j] of order) {
    if (x[i - 1] === y[j - 1]) {
      L[i][j] = L[i - 1][j - 1] + 1;
      yield {t: 'cell', at: [i, j], value: L[i][j], from: [[i - 1, j - 1]], expr: `${L[i - 1][j - 1]} + 1 = ${L[i][j]}`};
    } else {
      L[i][j] = Math.max(L[i - 1][j], L[i][j - 1]);
      yield {t: 'cell', at: [i, j], value: L[i][j], from: [[i - 1, j], [i, j - 1]], expr: `max(${L[i - 1][j]}, ${L[i][j - 1]}) = ${L[i][j]}`};
    }
  }
  const path: Cell[] = [];
  let [i, j] = [m, n];
  while (i > 0 && j > 0) {
    path.push([i, j]);
    if (x[i - 1] === y[j - 1]) i--, j--;
    else if (L[i - 1][j] >= L[i][j - 1]) i--;
    else j--;
  }
  path.push([i, j]);
  yield {t: 'trace', path};
  yield {t: 'done'};
}
