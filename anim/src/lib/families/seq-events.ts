/**
 * Events of the sequence family (meta/SPEC.md §18.4 item 6): a stack, a
 * queue and a deque, as an abstract row (or column) of items, and a queue in
 * a circular buffer (fixed slots, head and tail indices that wrap round).
 * `seqScript` runs an operation script and yields the events. Plain TS (no
 * rendering imports).
 */
import {parseOps, type Op} from '../ops.ts';

export type Key = number | string;
export type End = 'front' | 'back';
export type SeqKind = 'stack' | 'queue' | 'deque';

export type SeqEvent =
  | {t: 'op'; op: Op}
  | {t: 'push'; end: End; value: Key; slot?: number; head?: number; tail?: number} // slot, head, tail: a circular buffer's, after the push
  | {t: 'pop'; end: End; value: Key | null; slot?: number; head?: number; tail?: number} // value null: it was empty (underflow)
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
 * With `cap` (a queue only), the queue lives in a circular buffer of that
 * many slots: CLRS's ENQUEUE and DEQUEUE, head the first item's slot, tail
 * the next free slot; an enqueue on a full buffer is an error. `start` and
 * `head`: items already in it, from slot `head` on.
 */
export function* seqScript(kind: SeqKind, script: string | Op[], o: {cap?: number; start?: Key[]; head?: number} = {}): Generator<SeqEvent, Key[], void> {
  const items: Key[] = [...(o.start ?? [])];
  const cap = o.cap;
  if (cap !== undefined && kind !== 'queue') throw new Error('a circular buffer holds a queue');
  let head = o.head ?? 0, tail = cap ? (head + items.length) % cap : 0; // a buffer that starts part-used: its items from slot `head`
  for (const op of typeof script === 'string' ? parseOps(script) : script) {
    const what = OPS[kind][op.op];
    if (!what) throw new Error(`${kind}: unknown operation ${op.op}`);
    const [end, act] = what;
    yield {t: 'op', op};
    if (act === 'push') {
      const v = op.args[0];
      if (cap !== undefined && items.length === cap) throw new Error('queue: the circular buffer is full');
      if (end === 'back') items.push(v);
      else items.unshift(v);
      if (cap !== undefined) {
        const slot = tail;
        tail = (tail + 1) % cap;
        yield {t: 'push', end, value: v, slot, head, tail};
      } else yield {t: 'push', end, value: v};
    } else if (act === 'pop') {
      const v = items.length ? (end === 'back' ? items.pop()! : items.shift()!) : null;
      if (cap !== undefined && v !== null) {
        const slot = head;
        head = (head + 1) % cap;
        yield {t: 'pop', end, value: v, slot, head, tail};
      } else yield {t: 'pop', end, value: v};
    } else yield {t: 'peek', end, value: items.length ? (end === 'back' ? items[items.length - 1] : items[0]) : null};
  }
  yield {t: 'done'};
  return items;
}
