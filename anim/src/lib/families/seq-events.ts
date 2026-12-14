/**
 * Events of the sequence family (meta/SPEC.md §18.4 item 6): a stack, a
 * queue and a deque, as an abstract row (or column) of items, and a queue in
 * a circular buffer (fixed slots, head and tail indices that wrap round).
 * `seqScript` runs an operation script and yields the events. Plain TS (no
 * rendering imports).
 */
import {defineAlgorithm} from '../algo.ts';
import {parseOps, type Op} from '../ops.ts';

export type Key = number | string;
export type End = 'front' | 'back';
export type SeqKind = 'stack' | 'queue' | 'deque';

export type SeqEvent =
  | {t: 'op'; op: Op}
  | {t: 'test'; what: 'full' | 'empty'; yes: boolean; n: number} // the guard of an operation (`tests: true`)
  | {t: 'push'; end: End; value: Key; slot?: number; head?: number; tail?: number; n?: number} // slot, head, tail, n: an array's, after the push
  | {t: 'pop'; end: End; value: Key | null; slot?: number; head?: number; tail?: number; n?: number} // value null: it was empty (underflow)
  | {t: 'peek'; end: End; value: Key | null}
  | {t: 'done'};

/** The operations each kind understands, by the names the notes use. */
const OPS: Record<SeqKind, Record<string, [End, 'push' | 'pop' | 'peek']>> = {
  stack: {push: ['back', 'push'], pop: ['back', 'pop'], top: ['back', 'peek'], peek: ['back', 'peek']},
  queue: {enqueue: ['back', 'push'], dequeue: ['front', 'pop'], front: ['front', 'peek'], peek: ['front', 'peek']},
  deque: {push_front: ['front', 'push'], push_back: ['back', 'push'], pop_front: ['front', 'pop'], pop_back: ['back', 'pop'],
          front: ['front', 'peek'], back: ['back', 'peek']},
};

/**
 * The events of a script on an empty structure, and its items at the end.
 * With `cap`, the structure lives in an array of that many slots. A queue or
 * a deque is a circular buffer: `head` the first item's slot, `n` the number
 * of items, the next free slot (head + n) mod cap (`tail`); push_front moves
 * head back, pop_back leaves head alone; a push on a full buffer is an
 * error. A stack in an array has its items in slots 0..n-1 (`head` 0): a
 * push writes slot n, a pop takes slot n - 1. `start` and `head`: items
 * already in it, from slot `head` on. `tests`: the guards (n = m, n = 0)
 * are events of their own.
 */
export function* seqScript(kind: SeqKind, script: string | Op[], o: {cap?: number; start?: Key[]; head?: number; tests?: boolean} = {}): Generator<SeqEvent, Key[], void> {
  const items: Key[] = [...(o.start ?? [])];
  const cap = o.cap;
  let head = kind === 'stack' ? 0 : o.head ?? 0; // a buffer that starts part-used: its items from slot `head`
  const tail = () => (cap ? (head + items.length) % cap : 0);
  for (const op of typeof script === 'string' ? parseOps(script) : script) {
    const what = OPS[kind][op.op];
    if (!what) throw new Error(`${kind}: unknown operation ${op.op}`);
    const [end, act] = what;
    yield {t: 'op', op};
    if (act === 'push') {
      const v = op.args[0];
      if (o.tests && cap !== undefined && kind !== 'stack') yield {t: 'test', what: 'full', yes: items.length === cap, n: items.length};
      if (cap !== undefined && items.length === cap) throw new Error(`${kind}: the array is full`);
      let slot = 0;
      if (cap !== undefined) {
        if (kind === 'stack') slot = items.length;
        else if (end === 'back') slot = tail();
        else slot = head = (head - 1 + cap) % cap;
      }
      if (end === 'back') items.push(v);
      else items.unshift(v);
      if (cap !== undefined) yield {t: 'push', end, value: v, slot, head, tail: tail(), n: items.length};
      else yield {t: 'push', end, value: v};
    } else if (act === 'pop') {
      if (o.tests) yield {t: 'test', what: 'empty', yes: items.length === 0, n: items.length};
      const v = items.length ? (end === 'back' ? items.pop()! : items.shift()!) : null;
      if (cap !== undefined && v !== null) {
        let slot = 0;
        if (end === 'front') {
          slot = head;
          head = (head + 1) % cap;
        } else slot = kind === 'stack' ? items.length : (head + items.length) % cap;
        yield {t: 'pop', end, value: v, slot, head, tail: tail(), n: items.length};
      } else yield {t: 'pop', end, value: v};
    } else yield {t: 'peek', end, value: items.length ? (end === 'back' ? items[items.length - 1] : items[0]) : null};
  }
  yield {t: 'done'};
  return items;
}

/** The input of a stack, queue or deque scene: the items already in the array, its length and a script. */
export interface SeqInput {
  start: Key[];
  cap: number;
  head?: number;
  script: string;
}

/** Plain simulation of a script (the reference of every sequence scene): the items, front to back. */
export function seqReference(kind: SeqKind, {start, script}: SeqInput): Key[] {
  const items = [...start];
  for (const op of parseOps(script)) {
    const [end, act] = OPS[kind][op.op];
    if (act === 'push') (end === 'back' ? items.push(op.args[0]) : items.unshift(op.args[0]));
    else if (act === 'pop') (end === 'back' ? items.pop() : items.shift());
  }
  return items;
}

/** A random valid script (no push on a full array, no pop of an empty one) with its start. */
export function seqRandom(kind: SeqKind, rand: () => number): SeqInput {
  const cap = 4 + Math.floor(rand() * 6);
  const n0 = Math.floor(rand() * cap);
  const names = Object.entries(OPS[kind]).flatMap(([name, [, act]]) => (act === 'peek' ? [] : [[name, act] as const]));
  let n = n0;
  const ops: string[] = [];
  for (let k = 0; k < 6; k++) {
    const ok = names.filter(([, act]) => (act === 'push' ? n < cap : n > 0));
    const [name, act] = ok[Math.floor(rand() * ok.length)];
    ops.push(act === 'push' ? `${name} ${1 + Math.floor(rand() * 20)}` : name);
    n += act === 'push' ? 1 : -1;
  }
  return {start: Array.from({length: n0}, () => 1 + Math.floor(rand() * 20)), cap, head: kind === 'stack' ? 0 : Math.floor(rand() * cap), script: ops.join(', ')};
}

/** The algorithm of a stack, queue or deque scene: the script run through seqScript, with the guards as events. */
export function seqAlgorithm(kind: SeqKind, example: SeqInput) {
  return defineAlgorithm<SeqInput, SeqEvent, Key[]>({
    example,
    *run(i) {
      return yield* seqScript(kind, i.script, {cap: i.cap, start: i.start, head: i.head, tests: true});
    },
    reference: i => seqReference(kind, i),
    random: rand => seqRandom(kind, rand),
  });
}

/**
 * Events of the monotonic stack and the monotonic queue (a stack or a deque of indices beside the array A, an output
 * row). Indices are the notes' own, from 1; j = 0 in a test means the stack or deque is empty.
 */
export type MonoEvent =
  | {t: 'init'}
  | {t: 'visit'; i: number} // the for loop reaches i
  | {t: 'test'; j: number; i: number; yes: boolean} // A[j] <= A[i], j the top (or back) index
  | {t: 'pop'; j: number; i: number; end: End} // j leaves the stack, or an end of the deque
  | {t: 'push'; i: number}
  | {t: 'expire'; j: number; i: number; yes: boolean} // front(Q) <= i - k
  | {t: 'out'; i: number; at: number; front: number; value: number} // the window maximum, written at output slot `at`
  | {t: 'none'; j: number} // j is still on the stack at the end: next[j] = none
  | {t: 'done'};
