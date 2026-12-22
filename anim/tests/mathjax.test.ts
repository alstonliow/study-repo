// The website's MathJax and the runtime's own never meet (meta/SPEC.md §18.5),
// so the two scripts may load in either order. Run: npm test; the built files
// are checked after a build (npm run check, DIST_REQUIRE=1).
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import {createRequire} from 'node:module';
import {runInNewContext} from 'node:vm';
import ts from 'typescript';
import {ownMathJax} from '../scripts/own-mathjax.ts';

/** The one mathjax-full module of the runtime that reads the global while it loads. */
const packages = createRequire(import.meta.url).resolve('mathjax-full/js/input/tex/AllPackages.js');

/** Evaluate it as a module (a function, so its `var` is its own), beside the page's
 * MathJax 4 as it is once loaded: a loader without preLoad. */
const evaluate = (code: string) => {
  const exports: {AllPackages?: string[]} = {};
  runInNewContext(`(function () {\n${code}\n})()`, {MathJax: {loader: {}}, require: () => ({}), exports});
  return exports.AllPackages;
};

test('the bundled MathJax does not take the page\'s for its own', () => {
  const source = readFileSync(packages, 'utf8');
  assert.throws(() => evaluate(source), /preLoad is not a function/);   // why the build rewrites it
  const out = ownMathJax().transform(source, packages);
  assert.ok(out);
  assert.ok(evaluate(out)?.includes('base'));
});

/** Where a built file names `MathJax` as a variable or a property: after minifying, only the global keeps that name. */
function reaches(file: URL): string[] {
  const src = readFileSync(file, 'utf8'), found: string[] = [];
  const walk = (n: ts.Node) => {
    if (ts.isIdentifier(n) && n.text === 'MathJax') found.push(`${file.pathname}: ${src.slice(Math.max(0, n.pos - 40), n.end + 40)}`);
    ts.forEachChild(n, walk);
  };
  walk(ts.createSourceFile(file.pathname, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS));
  return found;
}

const REQUIRE = process.env.DIST_REQUIRE === '1';

test('no built file reads or writes the global MathJax', {skip: !REQUIRE && 'after a build (npm run check)'}, () => {
  const dist = new URL('../dist/', import.meta.url);
  const files = ['', 'chunks/', 'scenes/'].flatMap(d => readdirSync(new URL(d, dist)).filter(f => f.endsWith('.js')).map(f => new URL(d + f, dist)));
  assert.ok(files.some(f => /\/runtime-[\w-]+\.js$/.test(f.pathname)), 'the runtime chunk is missing');
  assert.deepEqual(files.flatMap(reaches), []);
});
