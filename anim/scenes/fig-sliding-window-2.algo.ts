// note-source: c39f6d31
// Longest window without a repeated character (notes/cs/algorithm-patterns/sliding-window): the string abcabcbb.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';

export const example: string[] = [...'abcabcbb'];
export const letters = ['a', 'b', 'c'];

export default defineAlgorithm<string[], ArrayEvent, number>({
  example,
  *run(s) {
    const c = new Map<string, number>();
    const name = (a: string) => `c[${a}]`;
    for (const a of letters) yield {t: 'var', name: name(a), value: 0};
    yield {t: 'var', name: 'best', value: 0};
    let l = 0, best = 0, at: [number, number] = [0, -1];
    yield {t: 'pointer', name: 'ℓ', i: 0};
    for (let r = 0; r < s.length; r++) {
      c.set(s[r], (c.get(s[r]) ?? 0) + 1);
      yield {t: 'pointer', name: 'r', i: r};
      yield {t: 'var', name: name(s[r]), value: c.get(s[r])!};
      const dup = c.get(s[r])! > 1;
      if (!dup && r - l + 1 > best) {
        best = r - l + 1;
        at = [l, r];
        yield {t: 'var', name: 'best', value: best};
      }
      yield {t: 'range', lo: l, hi: r};
      let shrank = false;
      while (c.get(s[r])! > 1) {
        yield {t: 'compare', i: l, j: r, op: '=', result: true};
        c.set(s[l], c.get(s[l])! - 1);
        yield {t: 'var', name: name(s[l]), value: c.get(s[l])!};
        l++;
        yield {t: 'pointer', name: 'ℓ', i: l};
        shrank = true;
      }
      if (shrank) {
        if (r - l + 1 > best) {
          best = r - l + 1;
          at = [l, r];
          yield {t: 'var', name: 'best', value: best};
        }
        yield {t: 'range', lo: l, hi: r};
      }
    }
    yield {t: 'range', lo: 1, hi: 0};
    yield {t: 'final', i: Array.from({length: best}, (_, x) => at[0] + x)};
    return best;
  },
  reference(s) {
    let best = 0;
    for (let i = 0; i < s.length; i++) for (let j = i; j < s.length; j++) if (new Set(s.slice(i, j + 1)).size === j - i + 1) best = Math.max(best, j - i + 1);
    return best;
  },
  random: rand => Array.from({length: 2 + Math.floor(rand() * 9)}, () => letters[Math.floor(rand() * 3)]),
});
