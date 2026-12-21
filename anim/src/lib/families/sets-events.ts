/**
 * Small-to-large merging as events of the sets family (meta/SPEC.md §18.4 item 5, round 10): a rooted tree with a colour per vertex;
 * the set of distinct colours of every subtree is built bottom-up by merging the smaller set into the larger. Plain TS, run under
 * node by the tests.
 */
export interface SetTree {
  root: string;
  children: Record<string, string[]>;
  colour: Record<string, number>;
}

export type SetEvent =
  | {t: 'start'; v: string; colour: number} // S(v) = {colour(v)}
  | {t: 'merge'; v: string; c: string; sizes: [number, number]; swap: boolean} // Merge(S(v), S(c)): A and B, swapped if |A| < |B|
  | {t: 'insert'; v: string; x: number; fresh: boolean; from: string; into: string} // x of the smaller container goes into the larger; fresh: not there yet
  | {t: 'merged'; v: string; c: string; swap: boolean; kept: number[]} // the merge is over; the larger container (now S(v)) holds `kept`
  | {t: 'answer'; v: string; value: number; moves: number} // ans(v) = |S(v)|, after `moves` insertions in all
  | {t: 'done'; total: number};

export interface SetResult {
  ans: Record<string, number>;
  /** Insertions made in all (each element moved from the smaller container). */
  moves: number;
}

export function* setsRun(t: SetTree): Generator<SetEvent, SetResult, void> {
  const ans: Record<string, number> = {};
  let moves = 0;
  // the container of each vertex: the elements in insertion order
  const S: Record<string, number[]> = {};
  function* solve(v: string): Generator<SetEvent, void, void> {
    for (const c of t.children[v] ?? []) yield* solve(c);
    S[v] = [t.colour[v]];
    yield {t: 'start', v, colour: t.colour[v]};
    for (const c of t.children[v] ?? []) {
      const swap = S[v].length < S[c].length;
      yield {t: 'merge', v, c, sizes: [S[v].length, S[c].length], swap};
      const [large, small] = swap ? [S[c], S[v]] : [S[v], S[c]];
      for (const x of small) {
        const fresh = !large.includes(x);
        if (fresh) large.push(x);
        moves++;
        yield {t: 'insert', v, x, fresh, from: swap ? v : c, into: swap ? c : v};
      }
      S[v] = large;
      delete S[c];
      yield {t: 'merged', v, c, swap, kept: [...large]};
    }
    ans[v] = S[v].length;
    yield {t: 'answer', v, value: ans[v], moves};
  }
  yield* solve(t.root);
  yield {t: 'done', total: moves};
  return {ans, moves};
}

/** Distinct colours of each subtree, counted directly. */
export function setsReference(t: SetTree): SetResult {
  const ans: Record<string, number> = {};
  const all = (v: string): number[] => [t.colour[v], ...(t.children[v] ?? []).flatMap(all)];
  const walk = (v: string) => {
    ans[v] = new Set(all(v)).size;
    (t.children[v] ?? []).forEach(walk);
  };
  walk(t.root);
  return {ans, moves: 0};
}

export function randomSetTree(rand: () => number): SetTree {
  const n = 2 + Math.floor(rand() * 9);
  const ids = Array.from({length: n}, (_, i) => String(i + 1));
  const children: Record<string, string[]> = {};
  for (const id of ids) children[id] = [];
  for (let i = 1; i < n; i++) children[ids[Math.floor(rand() * i)]].push(ids[i]);
  const colour = Object.fromEntries(ids.map(id => [id, 1 + Math.floor(rand() * 4)]));
  return {root: '1', children, colour};
}
