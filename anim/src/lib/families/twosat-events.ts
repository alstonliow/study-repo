/**
 * 2-satisfiability as graph events (meta/SPEC.md §18.4 item 5): the implication graph grows clause by clause, its strongly connected
 * components are numbered in topological order (Kosaraju), and each variable is set from the order of its two literals' components.
 * Plain TS, run under node by the tests. A literal is `x` or `¬x`.
 */
import type {GraphEvent} from './graph-events.ts';

export interface TwoSat {
  vars: string[];
  clauses: [string, string][];
}
export interface TwoSatResult {
  sat: boolean;
  assignment: Record<string, boolean>;
  /** The returned assignment satisfies every clause (true when unsatisfiable: nothing to check). */
  valid: boolean;
}

export const neg = (l: string) => (l.startsWith('¬') ? l.slice(1) : '¬' + l);

/** The strongly connected components of a digraph in topological order of the condensation (Kosaraju: the sources come first). */
export function sccTopological(nodes: string[], edges: [string, string][]): string[][] {
  const seen = new Set<string>(), finished: string[] = [];
  const out = (u: string, es: [string, string][]) => es.filter(e => e[0] === u).map(e => e[1]).sort((a, b) => nodes.indexOf(a) - nodes.indexOf(b));
  const dfs = (u: string) => {
    seen.add(u);
    for (const v of out(u, edges)) if (!seen.has(v)) dfs(v);
    finished.push(u);
  };
  for (const v of nodes) if (!seen.has(v)) dfs(v);
  const rev = edges.map(([a, b]) => [b, a] as [string, string]);
  const done = new Set<string>(), comps: string[][] = [];
  const back = (u: string, comp: string[]) => {
    done.add(u);
    comp.push(u);
    for (const v of out(u, rev)) if (!done.has(v)) back(v, comp);
  };
  for (const v of [...finished].reverse()) if (!done.has(v)) {
    const comp: string[] = [];
    back(v, comp);
    comps.push(comp.sort((a, b) => nodes.indexOf(a) - nodes.indexOf(b)));
  }
  return comps;
}

export const literals = (f: TwoSat) => f.vars.flatMap(v => [v, '¬' + v]);

export function* twoSatRun(f: TwoSat): Generator<GraphEvent, TwoSatResult, void> {
  const nodes = literals(f);
  const edges: [string, string][] = [];
  for (const [a, b] of f.clauses) {
    const added: [string, string][] = [[neg(a), b], [neg(b), a]];
    edges.push(...added);
    yield {t: 'clause', a, b, edges: added};
  }
  const comps = sccTopological(nodes, edges);
  const comp: Record<string, number> = {};
  comps.forEach((c, i) => c.forEach(v => (comp[v] = i + 1)));
  for (const [i, c] of comps.entries()) yield {t: 'component', nodes: c, index: i + 1};
  const assignment: Record<string, boolean> = {};
  for (const x of f.vars) {
    if (comp[x] === comp['¬' + x]) {
      yield {t: 'finish', value: {}, parent: {}};
      return {sat: false, assignment: {}, valid: true};
    }
    assignment[x] = comp[x] > comp['¬' + x];
    yield {t: 'assign', u: x, value: assignment[x], low: Math.min(comp[x], comp['¬' + x]), high: Math.max(comp[x], comp['¬' + x])};
  }
  yield {t: 'finish', value: {}, parent: {}};
  return {sat: true, assignment, valid: holds(f, assignment)};
}

export const holds = (f: TwoSat, a: Record<string, boolean>) =>
  f.clauses.every(c => c.some(l => (l.startsWith('¬') ? !a[l.slice(1)] : a[l])));

/** Brute force over all assignments. */
export function twoSatReference(f: TwoSat): boolean {
  for (let m = 0; m < 1 << f.vars.length; m++) {
    const a: Record<string, boolean> = {};
    f.vars.forEach((v, i) => (a[v] = !!(m >> i & 1)));
    if (holds(f, a)) return true;
  }
  return false;
}

export function randomTwoSat(rand: () => number): TwoSat {
  const n = 2 + Math.floor(rand() * 3);
  const vars = ['x', 'y', 'z', 'w'].slice(0, n);
  const lit = () => (rand() < 0.5 ? '' : '¬') + vars[Math.floor(rand() * n)];
  const clauses: [string, string][] = Array.from({length: 1 + Math.floor(rand() * 6)}, () => [lit(), lit()]);
  return {vars, clauses};
}
