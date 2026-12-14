// Trie insert and search: a, an, and, ant, be inserted letter by letter, then search an, b, bat.
import {makeScene2D} from '@motion-canvas/2d';
import {trieScene} from '../src/lib/scenes/trie';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import algorithm, {example} from './fig-tries-2.algo.ts';

export default makeScene2D(function* (view) {
  yield* trieScene(view, {
    algorithm, input: example,
    intro: 'A trie stores a set of strings by their prefixes: one node per prefix, a letter on each link, a flag on the node where a word ends.',
    beats: events => {
      // per event: its operation and word, the node it follows, and what the key frames say
      const info = new Map<TreeEvent, {kind: string; w: string; prev: TreeEvent | null}>();
      const made = new Set<TreeEvent>(); // a visit right after a node was created
      let kind = '', w = '', prev: TreeEvent | null = null;
      for (const e of events) {
        if (e.t === 'op') [kind, w] = [e.op.op, String(e.op.args[0])];
        info.set(e, {kind, w, prev});
        if (e.t === 'visit' && prev?.t === 'shape' && prev.how === 'insert') made.add(e);
        prev = e;
      }
      const last = (e: TreeEvent) => {
        const p = info.get(e)!.prev;
        return p && (p.t === 'visit' || p.t === 'shape') ? (p.t === 'visit' ? p.id : p.at!) : '^';
      };
      const ends = events.filter(e => e.t === 'shape' && e.how === 'replace');
      const keys = new Map<TreeEvent, string>();
      const firstInsert = events.find(e => e.t === 'shape' && e.how === 'insert')!;
      keys.set(firstInsert, 'insert(a): the root has no child a, so a new node slides out of it and the link is labelled a.');
      keys.set(ends[0], 'The walk is over, so the last node gets its end flag: a is a stored word, drawn thick.');
      keys.set(ends[3], 'and and ant share the node an: only d and t were created. Words with a common prefix share its path.');
      keys.set(ends[4], 'be starts a new branch. The node b is only a prefix: its end flag stays unset.');
      const finds = events.filter(e => e.t === 'found');
      keys.set(finds[0], 'search(an): a, then n, and the end flag of that node is set: true.');
      keys.set(finds[1], 'search(b): the walk succeeds, but the end flag of b is not set: false.');
      keys.set(finds[2], 'search(bat): b has no child a, so the walk fails at once: false.');
      const key = (e: TreeEvent) => keys.get(e) ?? null;
      const name = (id: string) => (id === '^' ? 'the root' : `"${id}"`);
      return {
        lines: {
          build: '^Input',
          op: e => (e.op.op === 'insert' ? '#1' : '#10'),
          visit: e => {
            const {kind: k} = info.get(e)!;
            if (e.t === 'visit' && e.id === '^') return k === 'insert' ? '#2' : '#11';
            return k === 'insert' ? (made.has(e) ? '#7' : ['#4', '#7']) : ['#13', '#16'];
          },
          shape: e => (e.how === 'insert' ? ['#4', '#5'] : '#9'),
          found: e => (e.id === null && last(e).length < info.get(e)!.w.length ? ['#13', '#14'] : '#18'),
        },
        say: {
          visit: e => (e.id === '^' ? 'Start at the root.' : made.has(e) ? `Move down to the new node ${name(e.id)}.` : `The link ${e.id.slice(-1)} leads to ${name(e.id)}.`),
          shape: e => (e.how === 'insert' ? `${name(last(e))} has no child ${e.at!.slice(-1)}: create it.` : `${name(e.at!)} ends a word: set its end flag.`),
          found: e => {
            const {w: word} = info.get(e)!, at = last(e);
            return e.id ? `${name(e.id)} is a stored word: return true.`
              : at.length < word.length ? `${name(at)} has no child ${word[at.length]}: return false.`
              : `The walk ends at ${name(at)}, but its end flag is not set: return false.`;
          },
        },
        key: {shape: key, found: key},
        slow: {shape: e => keys.has(e), found: e => keys.has(e)},
      };
    },
  });
});
