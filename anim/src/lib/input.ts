/**
 * Inputs a reader may give a scene (meta/SPEC.md §18.2 item 1), reserved for
 * "run it on your own input" (phase 0c and later): a schema of the input, a
 * validator that says what is wrong with an input in words a reader
 * understands, and an auto-layout hook that places an input the scene has
 * never seen. Interface only: no scene offers a UI for it yet. An algorithm
 * file declares its input with `input` (src/lib/algo.ts); tests/contract.test.ts
 * checks that its example and its random inputs pass.
 * Plain TS (no rendering imports).
 */

/** The shape of an input, as small and closed as the scenes need. */
export type Schema =
  | {kind: 'int'; min?: number; max?: number}
  | {kind: 'number'; min?: number; max?: number}
  | {kind: 'name'; pattern?: string} // a vertex or key name: letters, digits, primes
  | {kind: 'list'; of: Schema; min?: number; max?: number; distinct?: boolean}
  | {kind: 'tuple'; of: Schema[]}
  | {kind: 'record'; fields: Record<string, Schema>}
  | {kind: 'oneOf'; values: (string | number)[]}
  | {kind: 'ops'; ops: string[]; max?: number} // an operation script (src/lib/ops.ts), the operations allowed
  | {kind: 'graph'; directed?: boolean; weights?: {min?: number; max?: number; int?: boolean}; maxNodes?: number; source?: boolean; loops?: boolean};

/** Positions of an input's items in figure coordinates (y up), which `fit` (layouts.ts) maps into the stage. */
export type Placement = Record<string, [number, number]>;

/** The auto-layout hook: where the items of an input go, for an input the scene has no hand-made layout for. */
export type AutoLayout<I> = (input: I) => Placement;

export interface InputSpec<I> {
  schema: Schema;
  /** Rules the schema cannot say (Dijkstra: no negative weight); problems as sentences, [] if none. */
  check?: (input: I) => string[];
  layout?: AutoLayout<I>;
}

const NAME = /^[A-Za-z0-9][A-Za-z0-9']*$/;

/** Problems with `x` against the schema, as sentences; [] if it fits. `at` names the place in the input. */
export function validate(s: Schema, x: unknown, at = 'the input'): string[] {
  const range = (v: number, o: {min?: number; max?: number}) =>
    (o.min !== undefined && v < o.min ? [`${at} is ${v}, below ${o.min}`] : []).concat(o.max !== undefined && v > o.max ? [`${at} is ${v}, above ${o.max}`] : []);
  switch (s.kind) {
    case 'int':
      return Number.isInteger(x) ? range(x as number, s) : [`${at} must be a whole number`];
    case 'number':
      return typeof x === 'number' && Number.isFinite(x) ? range(x, s) : [`${at} must be a number`];
    case 'name':
      return typeof x === 'string' && (s.pattern ? new RegExp(s.pattern) : NAME).test(x) ? [] : [`${at} must be a name`];
    case 'oneOf':
      return s.values.includes(x as string | number) ? [] : [`${at} must be one of ${s.values.join(', ')}`];
    case 'list': {
      if (!Array.isArray(x)) return [`${at} must be a list`];
      const out = x.flatMap((v, i) => validate(s.of, v, `item ${i + 1} of ${at}`));
      if (s.min !== undefined && x.length < s.min) out.push(`${at} needs at least ${s.min} items`);
      if (s.max !== undefined && x.length > s.max) out.push(`${at} has more than ${s.max} items`);
      if (s.distinct && new Set(x.map(v => JSON.stringify(v))).size !== x.length) out.push(`${at} repeats an item`);
      return out;
    }
    case 'tuple':
      if (!Array.isArray(x) || x.length !== s.of.length) return [`${at} must have ${s.of.length} parts`];
      return s.of.flatMap((t, i) => validate(t, x[i], `part ${i + 1} of ${at}`));
    case 'record': {
      if (!x || typeof x !== 'object' || Array.isArray(x)) return [`${at} must have the fields ${Object.keys(s.fields).join(', ')}`];
      const r = x as Record<string, unknown>;
      return Object.entries(s.fields).flatMap(([k, t]) => (k in r ? validate(t, r[k], k) : [`${at} has no ${k}`]));
    }
    case 'ops': {
      if (!Array.isArray(x)) return [`${at} must be a list of operations`];
      const out = x.flatMap((o: any, i) => (o && s.ops.includes(o.op) ? [] : [`operation ${i + 1} is not one of ${s.ops.join(', ')}`]));
      if (s.max !== undefined && x.length > s.max) out.push(`${at} has more than ${s.max} operations`);
      return out;
    }
    case 'graph': {
      const g = x as {nodes?: unknown; edges?: unknown; source?: unknown};
      if (!g || !Array.isArray(g.nodes) || !Array.isArray(g.edges)) return [`${at} must be a graph: nodes and edges`];
      const out = validate({kind: 'list', of: {kind: 'name'}, min: 1, max: s.maxNodes, distinct: true}, g.nodes, 'the vertices');
      const V = new Set(g.nodes as string[]);
      (g.edges as unknown[]).forEach((e, i) => {
        const at = `edge ${i + 1}`;
        if (!Array.isArray(e) || e.length < (s.weights ? 3 : 2)) return void out.push(`${at} must be ${s.weights ? 'u, v, weight' : 'u, v'}`);
        for (const v of e.slice(0, 2)) if (!V.has(v)) out.push(`${at} uses ${String(v)}, which is not a vertex`);
        if (e[0] === e[1] && !s.loops) out.push(`${at} is a loop`);
        if (s.weights) out.push(...validate({kind: s.weights.int ? 'int' : 'number', min: s.weights.min, max: s.weights.max}, e[2], `the weight of ${at}`));
      });
      if (s.source && !V.has(g.source as string)) out.push('the source must be one of the vertices');
      return out;
    }
  }
}

/** The vertices on a circle, the first on top, clockwise: the fallback auto-layout of a graph. */
export const ringLayout: AutoLayout<{nodes: string[]}> = g =>
  Object.fromEntries(g.nodes.map((v, i) => {
    const a = Math.PI / 2 - (2 * Math.PI * i) / g.nodes.length;
    return [v, [Math.round(Math.cos(a) * 1000) / 1000, Math.round(Math.sin(a) * 1000) / 1000]];
  }));
