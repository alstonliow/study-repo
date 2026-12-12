// Every scene's algorithm agrees with its reference on the example and on random
// inputs (meta/SPEC.md §18.2 item 2). Run: npm test (node --test, no build).
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync} from 'node:fs';
import {collect, rng, type Algorithm} from '../src/lib/algo.ts';

const dir = new URL('../scenes/', import.meta.url);
const files = readdirSync(dir).filter(f => f.endsWith('.algo.ts'));

for (const f of files) {
  test(f, async () => {
    const a = (await import(new URL(f, dir).href)).default as Algorithm<unknown, {t: string}, unknown>;
    const agree = (got: unknown, want: unknown) => (a.agree ? a.agree(got, want) : (assert.deepEqual(got, want), true));
    const inputs = [a.example];
    if (a.random) {
      const rand = rng(20261213);
      for (let k = 0; k < 200; k++) inputs.push(a.random(rand));
    }
    for (const x of inputs) {
      const {events, result} = collect(a.run(x));
      assert.ok(events.length > 0, 'a run yields events');
      assert.ok(events.every(e => typeof e.t === 'string'), 'every event has a type');
      assert.ok(agree(result, a.reference(x)), `disagrees with the reference on ${JSON.stringify(x)}`);
    }
  });
}

test('every scene has its algorithm file', () => {
  const scenes = readdirSync(dir).filter(f => f.endsWith('.tsx')).map(f => f.slice(0, -4));
  for (const s of scenes) assert.ok(files.includes(`${s}.algo.ts`), `scenes/${s}.algo.ts is missing`);
});
