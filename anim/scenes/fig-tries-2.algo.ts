// note-source: 8b519e99
// Trie insert and search (notes/cs/data-structures/tries): the trie of the note's figure, built by inserting a, an, and, ant, be one
// letter at a time (a missing child is created, the word's last node gets its end flag), then three searches.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {parseOps} from '../src/lib/ops.ts';
import {trieShape, type TreeEvent, type TreeShape} from '../src/lib/families/tree-events.ts';

export const example = {script: 'insert a, insert an, insert and, insert ant, insert be, find an, find b, find bat'};

type Result = {words: string[]; finds: boolean[]};

export default defineAlgorithm<typeof example, TreeEvent, Result>({
  example,
  *run({script}) {
    const ops = parseOps(script);
    const whole = trieShape(ops.filter(o => o.op === 'insert').map(o => String(o.args[0]))); // every node the script will ever create
    const have = new Set(['^']), ends = new Set<string>();
    // the trie as it is now: the nodes made so far, and the end flags set so far
    const now = (): TreeShape => ({
      root: '^',
      nodes: Object.fromEntries([...have].map(id => {
        const n = whole.nodes[id];
        return [id, {...n, children: n.children.filter(c => c !== null && have.has(c)), end: ends.has(id) || undefined}];
      })),
    });
    const finds: boolean[] = [];
    yield {t: 'build', tree: now()};
    for (const op of ops) {
      const w = String(op.args[0]);
      yield {t: 'op', op};
      yield {t: 'visit', id: '^'};
      let v = '^', missing = false;
      for (let i = 1; i <= w.length; i++) {
        const id = w.slice(0, i);
        if (!have.has(id)) {
          if (op.op === 'find') {
            missing = true;
            break;
          }
          have.add(id);
          yield {t: 'shape', tree: now(), how: 'insert', at: id};
        }
        v = id;
        yield {t: 'visit', id};
      }
      if (op.op === 'insert') {
        ends.add(v);
        yield {t: 'shape', tree: now(), how: 'replace', at: v};
      } else {
        const ok = !missing && ends.has(v);
        finds.push(ok);
        yield {t: 'found', id: ok ? v : null};
      }
    }
    yield {t: 'done'};
    return {words: [...ends].sort(), finds};
  },
  reference({script}) {
    const S = new Set<string>();
    const finds: boolean[] = [];
    for (const o of parseOps(script)) {
      const w = String(o.args[0]);
      if (o.op === 'insert') S.add(w);
      else finds.push(S.has(w));
    }
    return {words: [...S].sort(), finds};
  },
  random(rand) {
    const word = () => Array.from({length: 1 + Math.floor(rand() * 4)}, () => 'abc'[Math.floor(rand() * 3)]).join('');
    const ops = Array.from({length: 3 + Math.floor(rand() * 8)}, () => `${rand() < 0.6 ? 'insert' : 'find'} ${word()}`);
    return {script: ops.join(', ')};
  },
  agree: (got, want) => JSON.stringify(got) === JSON.stringify(want),
});
