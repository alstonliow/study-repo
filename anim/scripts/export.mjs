// Render the key frames of one algorithm, day and night, to output/<algo>/.
// Usage: node scripts/export.mjs dijkstra
import puppeteer from 'puppeteer-core';
import {mkdir, writeFile} from 'node:fs/promises';
import {serve} from './serve.mjs';

const algo = process.argv[2] ?? 'dijkstra';
const port = 5181;
const server = await serve(port);
const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: 'new',
  args: ['--window-size=1400,1000'],
});
try {
  const page = await browser.newPage();
  page.on('pageerror', e => console.error('page error:', e.message));
  await page.goto(`http://127.0.0.1:${port}/viewer/index.html?a=${algo}&export=1`);
  await page.waitForFunction('window.__ready === true', {timeout: 120000});
  let figures;
  for (const theme of ['dark', 'light']) {
    const shots = await page.evaluate(t => window.__export(t), theme);
    const dir = new URL(`../output/${algo}/${theme}/`, import.meta.url);
    await mkdir(dir, {recursive: true});
    figures = [];
    for (const [i, s] of shots.entries()) {
      const file = `${String(i + 1).padStart(2, '0')}.png`;
      await writeFile(new URL(file, dir), Buffer.from(s.png.split(',')[1], 'base64'));
      figures.push({file, title: s.title, caption: s.caption, frame: s.frame});
    }
    console.log(`${theme}: ${shots.length} figures`);
  }
  await writeFile(new URL(`../output/${algo}/manifest.json`, import.meta.url), JSON.stringify({algo, figures}, null, 2));
} finally {
  await browser.close();
  server.close();
}
