// Render the key frames of animations, day and night, to output/<id>/ with a
// manifest, and check them (meta/SPEC.md §18.7 item 3): 3–9 key frames, no text
// that overlaps other text or leaves the canvas, no error while the scene runs
// (a pseudocode match that fails throws). Exits 1 if any scene has a problem.
// Usage: node scripts/export.mjs [id ...]      (default: every built scene)
// ANIM_DIST, ANIM_OUT: other build and output folders; KEYS_MAX: another limit
// (the gallery: dist-gallery/, output-gallery/, no limit to speak of).
import puppeteer from 'puppeteer-core';
import {existsSync, readdirSync} from 'node:fs';
import {mkdir, rm, writeFile} from 'node:fs/promises';
import {readFileSync} from 'node:fs';
import {serve} from './serve.mjs';
import {contractDocs, contractProblems} from '../src/lib/contract.ts';

const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const DIST = process.env.ANIM_DIST ?? 'dist', OUT = process.env.ANIM_OUT ?? 'output';
const KEYS_MAX = Number(process.env.KEYS_MAX ?? 9);
const projects = new URL(`../${DIST}/scenes/`, import.meta.url);
const built = existsSync(projects) ? readdirSync(projects).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3)) : [];
const ids = process.argv.length > 2 ? process.argv.slice(2) : built;
// A full export also removes the key frames of scenes that no longer exist.
if (process.argv.length <= 2)
  for (const d of existsSync(new URL(`../${OUT}/`, import.meta.url)) ? readdirSync(new URL(`../${OUT}/`, import.meta.url)) : [])
    if (!built.includes(d)) await rm(new URL(`../${OUT}/${d}/`, import.meta.url), {recursive: true, force: true});
if (!ids.length) {
  console.error('nothing to export: run npm run build first');
  process.exit(1);
}
const port = Number(process.env.EXPORT_PORT ?? 5181);
const server = await serve(port);
// On CI runners (Ubuntu 24.04) Chrome's sandbox is not allowed to start; the pages are our own.
const sandbox = process.env.CI ? ['--no-sandbox'] : [];
const browser = await puppeteer.launch({executablePath: CHROME, headless: 'new', args: ['--window-size=1400,1000', ...sandbox]});
let failed = 0;
try {
  for (const id of ids) {
    const problems = [];
    const page = await browser.newPage();
    page.on('pageerror', e => problems.push(`error: ${e.message}`));
    // errors the scene logs (src/player/mount.ts prefixes them with the id); not the manifest's 404 before a first export
    page.on('console', m => m.type() === 'error' && m.text().startsWith(`${id}: `) && problems.push(m.text().split('\n')[0].slice(0, 300)));
    await page.goto(`http://127.0.0.1:${port}/viewer/index.html?id=${id}&export=1&dist=${DIST}&out=${OUT}`);
    await page.waitForFunction('window.__ready === true', {timeout: 120000}).catch(() => problems.push('the scene did not load'));
    const out = new URL(`../${OUT}/${id}/`, import.meta.url);
    await rm(out, {recursive: true, force: true});      // this scene's previous key frames only
    let figures = [];
    for (const theme of problems.length ? [] : ['dark', 'light']) {
      const shots = await page.evaluate(t => window.__export(t), theme);
      await mkdir(new URL(`${theme}/`, out), {recursive: true});
      figures = [];
      for (const [i, s] of shots.entries()) {
        const file = `${String(i + 1).padStart(2, '0')}.png`;
        await writeFile(new URL(`${theme}/${file}`, out), Buffer.from(s.png.split(',')[1], 'base64'));
        figures.push({file, title: s.title, caption: s.caption, frame: s.frame});
        for (const p of s.problems) problems.push(`${theme} ${file} (${s.title}): ${p}`);
      }
      if (shots.length < 3 || shots.length > KEYS_MAX) problems.push(`${theme}: ${shots.length} key frames, need 3 to ${KEYS_MAX}`);
    }
    if (figures.length) {
      // scene contract v2 (src/lib/contract.ts): the event → line + frame map and the steps, checked;
      // `split`: where the web player crops the canvas (src/lib/layouts.ts, CODE_SPLIT)
      const {marks, frames, split} = await page.evaluate(() => window.__contract());
      await writeFile(new URL('manifest.json', out), JSON.stringify({id, split, figures}, null, 2));
      // the scene's data: gen/<id>.json (a note's block), gallery/<id>.json (the gallery)
      const data = [`../gen/${id}.json`, `../gallery/${id}.json`].map(f => new URL(f, import.meta.url)).find(existsSync);
      const gen = JSON.parse(readFileSync(data, 'utf8'));
      const code = gen.algorithm.lines;
      const docs = contractDocs(id, marks, frames, 60, code);
      await writeFile(new URL('events.json', out), JSON.stringify(docs.events));
      await writeFile(new URL('steps.json', out), JSON.stringify(docs.steps));
      for (const p of contractProblems(docs.events, docs.steps, code.length, {strict: !!gen.note})) problems.push(`contract: ${p}`);
    }
    await page.close();
    const uniq = [...new Set(problems)];
    console.log(`${id}: ${figures.length} key frames${uniq.length ? `, ${uniq.length} problem(s)` : ''}`);
    for (const p of uniq) console.log(`  ${p}`);
    if (uniq.length) failed++;
  }
} finally {
  await browser.close();
  server.close();
}
process.exit(failed ? 1 : 0);
