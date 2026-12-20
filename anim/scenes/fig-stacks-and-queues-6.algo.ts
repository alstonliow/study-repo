// note-source: 283e5509
// Queue on a singly linked list: enqueue 4, 7, 2, then dequeue until it is empty (tail returns to none).
import {defineAlgorithm} from '../src/lib/algo.ts';
import {parseOps} from '../src/lib/ops.ts';
import type {Key, PointerEvent, PtrLink, PtrNode, PtrShape} from '../src/lib/families/pointer-events.ts';

export const example = {script: 'enqueue 4, enqueue 7, enqueue 2, dequeue, dequeue, dequeue'};

interface Q {
  items: [string, Key][]; // the nodes in the order of the list, a pending node last
  linked: number; // how many of the first items are joined by next links
  head: string | null;
  tail: string | null;
}

/** The queue's shape: a head box and, under the list, a tail box; each box points at a node or says none. */
function shape(q: Q, drop?: string): PtrShape {
  const col = (id: string | null) => (id === null ? 0 : 1.4 + q.items.findIndex(x => x[0] === id) * 1.25);
  const nodes: Record<string, PtrNode> = {
    head: {keys: ['head'], at: [0, 0], shape: 'box', ...(q.head ? {} : {tag: 'none'})},
    tail: {keys: ['tail'], at: [q.tail ? col(q.tail) : 0, 1], shape: 'box', ...(q.tail ? {} : {tag: 'none'})},
  };
  q.items.forEach(([id, k], i) => (nodes[id] = {keys: [k], at: [1.4 + i * 1.25, id === drop ? -1 : 0], shape: 'box'}));
  const links: PtrLink[] = [];
  if (q.head) links.push({from: 'head', to: q.head});
  if (q.tail) links.push({from: 'tail', to: q.tail});
  for (let i = 0; i + 1 < q.items.length && i < q.linked; i++) links.push({from: q.items[i][0], to: q.items[i + 1][0]});
  return {nodes, links};
}

export default defineAlgorithm<typeof example, PointerEvent, Key[]>({
  example,
  *run({script}) {
    const q: Q = {items: [], linked: 0, head: null, tail: null};
    let made = 0;
    yield {t: 'build', shape: shape(q)};
    for (const op of parseOps(script)) {
      yield {t: 'op', op};
      if (op.op === 'enqueue') {
        const id = `n${++made}`;
        q.items.push([id, op.args[0]]);
        yield {t: 'shape', shape: shape(q), how: 'make', at: id};
        const empty = q.tail === null;
        yield {t: 'test', id: 'tail', yes: empty, text: empty ? 'tail is none: the queue is empty.' : 'tail points at a node: the queue has items.'};
        if (empty) {
          q.head = id;
          yield {t: 'shape', shape: shape(q), how: 'swing', at: 'head'};
        } else {
          q.linked = q.items.length - 1;
          yield {t: 'shape', shape: shape(q), how: 'link', at: q.tail!};
        }
        q.tail = id;
        q.linked = q.items.length - 1;
        yield {t: 'shape', shape: shape(q), how: 'swing', at: 'tail'};
      } else {
        if (q.head === null) {
          yield {t: 'test', id: 'head', yes: true, text: 'head is none: the queue is empty.'};
          continue;
        }
        yield {t: 'test', id: 'head', yes: false, text: 'head points at a node: there is an item.'};
        const [first, x] = q.items[0];
        yield {t: 'var', name: 'x', value: x};
        q.head = q.items.length > 1 ? q.items[1][0] : null;
        q.linked = Math.max(0, q.linked - 1);
        const gone = shape(q, first);
        yield {t: 'shape', shape: gone, how: 'swing', at: 'head', ring: [first]};
        q.items.shift();
        yield {t: 'shape', shape: shape(q), how: 'delete', at: first};
        const empty = q.head === null;
        yield {t: 'test', id: 'head', yes: empty, text: empty ? 'head is none now: the queue is empty.' : 'head points at a node: the queue goes on.'};
        if (empty) {
          q.tail = null;
          q.linked = 0;
          yield {t: 'shape', shape: shape(q), how: 'swing', at: 'tail'};
        }
      }
    }
    yield {t: 'done'};
    return q.items.map(i => i[1]);
  },
  reference: ({script}) => {
    const items: Key[] = [];
    for (const op of parseOps(script)) (op.op === 'enqueue' ? items.push(op.args[0]) : items.shift());
    return items;
  },
  random: rand => {
    let n = 0;
    const ops: string[] = [];
    for (let k = 0; k < 7; k++) {
      if (n === 0 || rand() < 0.55) (ops.push(`enqueue ${1 + Math.floor(rand() * 9)}`), n++);
      else (ops.push('dequeue'), n--);
    }
    return {script: ops.join(', ')};
  },
});
