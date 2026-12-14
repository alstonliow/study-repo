// A scene as an mp4, for reviewing motion (meta/SPEC.md §18.7): every other
// frame (30 fps) of one theme, rendered by the player and piped to ffmpeg.
// Usage: node scripts/video.mjs <id> [light|dark]   ANIM_DIST, ANIM_OUT as in export.mjs.
// Writes <ANIM_OUT>/<id>/<id>-<theme>.mp4. Not part of any check; needs ffmpeg.
import puppeteer from 'puppeteer-core';
import {spawn} from 'node:child_process';
import {mkdirSync} from 'node:fs';
import {serve} from './serve.mjs';

const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const DIST = process.env.ANIM_DIST ?? 'dist', OUT = process.env.ANIM_OUT ?? 'output';
const [id, theme = 'dark'] = process.argv.slice(2);
if (!id) {
  console.error('usage: node scripts/video.mjs <id> [light|dark]');
  process.exit(2);
}
const port = Number(process.env.EXPORT_PORT ?? 5182);
const server = await serve(port);
const browser = await puppeteer.launch({executablePath: CHROME, headless: 'new', args: process.env.CI ? ['--no-sandbox'] : []});
const dir = new URL(`../${OUT}/${id}/`, import.meta.url);
mkdirSync(dir, {recursive: true});
const file = new URL(`${id}-${theme}.mp4`, dir).pathname;
try {
  const page = await browser.newPage();
  await page.goto(`http://127.0.0.1:${port}/viewer/index.html?id=${id}&export=1&dist=${DIST}&out=${OUT}`);
  await page.waitForFunction('window.__ready === true', {timeout: 120000});
  const n = await page.evaluate(() => window.__duration());
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-',
                              '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-movflags', '+faststart', file], {stdio: ['pipe', 'inherit', 'inherit']});
  for (let f = 0; f <= n; f += 2) {
    const url = await page.evaluate((f, t) => window.__frame(f, t), f, theme);
    if (!ff.stdin.write(Buffer.from(url.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
    if (f % 600 === 0) process.stdout.write(`\r${id} ${theme}: ${Math.round((100 * f) / n)}%`);
  }
  ff.stdin.end();
  await new Promise((ok, bad) => ff.on('close', c => (c ? bad(new Error(`ffmpeg exited ${c}`)) : ok())));
  console.log(`\n${file}`);
} finally {
  await browser.close();
  server.close();
}
