// Pseudocode lines are found by text, exactly once (meta/SPEC.md §18.3 item 3).
import {test} from 'node:test';
import assert from 'node:assert/strict';
import type {PseudoLine} from '../src/lib/data.ts';
import {line} from '../src/lib/lines.ts';

const L = ['while $Q$ is not empty do', '$u\\gets Q.\\mathrm{delete\\_min}()$', 'if $d(v)>d(u)+w(u,v)$ then', 'end if']
  .map((text, i): PseudoLine => ({n: i + 1, depth: 0, parts: [], text}));

test('a unique match gives its index', () => assert.equal(line(L, 'delete'), 1));
test('maths matches as TeX source', () => assert.equal(line(L, 'd(v)>d(u)'), 2));
test('no match throws', () => assert.throws(() => line(L, 'decrease_key'), /matches 0 lines/));
test('an ambiguous match throws and lists the lines', () => assert.throws(() => line(L, 'if'), /matches 2 lines[\s\S]*end if/));
test('a trailing #k picks the k-th of several equal lines', () => {
  const M = ['for $j$ do', '$B[j]\\gets A[j]$', 'for $j$ do', '$B[j]\\gets A[j]$'].map((text, i): PseudoLine => ({n: i + 1, depth: 0, parts: [], text}));
  assert.equal(line(M, 'B[j]\\gets A[j]#2'), 3);
  assert.throws(() => line(M, 'B[j]\\gets A[j]#3'), /only 2 lines match/);
});
