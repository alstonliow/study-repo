// The animation player (meta/SPEC.md §18.5), shared by the website and the
// viewer page; loaded through player.ts, which is its entry.
//
// The page writes the markup (build/web.py on the website, viewer/index.html):
//
//   <div class="anim" data-anim="<id>" data-theme="light|dark" tabindex="0">
//     <div class="anim-stage">
//       <div class="anim-screen"> poster images (.anim-poster .k-light/.k-dark), button.anim-go </div>
//       <div class="anim-bar"></div>
//     </div>
//     <ol class="anim-keys"> <li><button data-frame="<frame>"> images, .anim-k-t, .anim-k-c </button></li> ... </ol>
//   </div>
//
// mount() puts the canvas in .anim-screen and the controls in .anim-bar, and
// makes the key-frame buttons seek. Styles: player.css (colours from variables
// the page sets). Keys act only while the player has focus.
import {Player, Project, Stage, Vector2} from '@motion-canvas/core';
import type {StepMark} from '../lib/contract.ts';
import {marksOf} from '../lib/marks.ts';
import {layoutProblems} from './layout.ts';

export type Theme = 'light' | 'dark';

/** Frames after a key mark at which its key frame is taken: the mark's animations have settled. */
export const KEY_DELAY = 12;

export interface Controller {
  setTheme(t: Theme): void;
  /** Pause the render loop while the player is off screen. */
  setActive(on: boolean): void;
  /** Key frames of a theme as PNG data URLs, with layout problems (scripts/export.mjs). */
  keyFrames(t: Theme): Promise<{title: string; caption: string; frame: number; png: string; problems: string[]}[]>;
  /** The scene's length in frames (60 per second). */
  duration(): number;
  /** Frame f as a JPEG data URL (scripts/video.mjs). */
  frame(f: number, t: Theme): Promise<string>;
  /** Every mark with its frame, unfiltered (scene contract v2, src/lib/contract.ts; scripts/export.mjs). */
  marks(): StepMark[];
}

interface Step {
  frame: number;
  title: string;
  caption: string;
  key: boolean;
}

const ICON = {
  prevKey: 'M6 5h2v14H6zM20 5v14L9 12z',
  prev: 'M16 5v14L5 12z',
  play: 'M8 5v14l11-7z',
  pause: 'M7 5h4v14H7zM13 5h4v14h-4z',
  next: 'M8 5v14l11-7z',
  nextKey: 'M16 5h2v14h-2zM4 5v14l11-7z',
  full: 'M4 4h6v2H6v4H4zM14 4h6v6h-2V6h-4zM4 14h2v4h4v2H4zM18 14h2v6h-6v-2h4z',
};
const svg = (d: string, cls = '') => `<svg viewBox="0 0 24 24"${cls ? ` class="${cls}"` : ''}><path d="${d}"/></svg>`;

/** `base` is the folder of player.js, which holds scenes/<id>.js. */
export async function mount(root: HTMLElement, id: string, theme: Theme, base: string): Promise<Controller> {
  const project: Project = (await import(/* @vite-ignore */ new URL(`scenes/${id}.js`, base).href)).default;
  // an error inside the scene (a failed pseudocode match, say) goes to the console, where export.mjs sees it
  project.logger.onLogged.subscribe(p => {
    if (p.level === 'error') console.error(`${id}: ${p.message}${p.stack ? `\n${p.stack}` : ''}`);
  });
  await document.fonts.ready;

  const rendering = project.meta.getFullRenderingSettings();
  const settings = {...rendering, fps: 60, size: new Vector2(1920, 1080), resolutionScale: 1};
  const fps = settings.fps;
  const stage = new Stage();
  stage.configure(settings);
  const player = new Player(project, settings, {paused: true, loop: false});

  const q = <T extends HTMLElement>(s: string) => root.querySelector(s) as T;
  const screen = q('.anim-screen');
  const canvas = stage.finalBuffer;
  canvas.className = 'anim-canvas';
  screen.prepend(canvas);

  const bar = q('.anim-bar');
  bar.innerHTML = `
    <button class="anim-b" data-do="prevKey" aria-label="Previous key frame">${svg(ICON.prevKey)}</button>
    <button class="anim-b" data-do="prev" aria-label="Previous step">${svg(ICON.prev)}</button>
    <button class="anim-b anim-play" data-do="play" aria-label="Play">${svg(ICON.play, 'go')}${svg(ICON.pause, 'pause')}</button>
    <button class="anim-b" data-do="next" aria-label="Next step">${svg(ICON.next)}</button>
    <button class="anim-b" data-do="nextKey" aria-label="Next key frame">${svg(ICON.nextKey)}</button>
    <div class="anim-track"><div class="anim-ticks"></div><input class="anim-scrub" type="range" min="0" max="1" value="0" aria-label="Time"></div>
    <span class="anim-step"></span>
    <select class="anim-speed" aria-label="Speed"><option value="0.5">0.5×</option><option value="1" selected>1×</option><option value="1.5">1.5×</option><option value="2">2×</option></select>
    <button class="anim-b" data-do="full" aria-label="Full screen">${svg(ICON.full)}</button>`;
  const scrub = q<HTMLInputElement>('.anim-scrub');
  const playBtn = q('.anim-play');

  let steps: Step[] = [];
  let duration = 0;
  let playing = false;
  let want = -1; // frame of a seek still in flight, so repeated presses chain

  player.onRender.subscribe(async () => {
    await stage.render(player.playback.currentScene, player.playback.previousScene);
  });
  const ready = new Promise<void>(res => {
    player.onRecalculated.subscribe(() => {
      const raw = marksOf(id);
      if (raw.length >= steps.length) {
        steps = raw.map(m => ({...m, frame: Math.round(m.time * fps)}));
        steps = steps.filter((m, i) => i === 0 || m.frame !== steps[i - 1].frame || m.key);
      }
      drawTicks();
      res();
    });
  });
  player.onDurationChanged.subscribe(d => {
    duration = d;
    scrub.max = String(d);
    drawTicks();
  });
  await player.configure(settings);
  player.setVariables({theme});
  await ready;

  // ---------------------------------------------------------------- controls
  const started = () => root.classList.add('anim-on'); // hides the poster
  const seek = (f: number) => {
    started();
    want = f;
    player.requestSeek(f);
  };
  const setPlaying = (p: boolean) => {
    started();
    if (p && player.onFrameChanged.current >= duration) player.requestSeek(0);
    playing = p;
    player.togglePlayback(p);
    playBtn.classList.toggle('on', p);
    playBtn.setAttribute('aria-label', p ? 'Pause' : 'Play');
  };
  const keyButtons = [...root.querySelectorAll<HTMLButtonElement>('.anim-keys [data-frame]')];
  player.onFrameChanged.subscribe(f => {
    if (f === want) want = -1;
    scrub.value = String(f);
    scrub.style.setProperty('--p', `${(100 * f) / Math.max(1, duration)}%`);
    const cur = [...steps].reverse().find(m => m.frame <= f);
    q('.anim-step').textContent = cur ? cur.title : '';
    for (const b of keyButtons) b.classList.toggle('here', cur?.key === true && Number(b.dataset.frame) === cur.frame);
    if (playing && f >= duration) setPlaying(false);
  });
  const stepTo = (dir: 1 | -1, keyOnly = false) => {
    const f = want >= 0 ? want : player.onFrameChanged.current;
    const list = steps.filter(m => !keyOnly || m.key);
    const t = dir > 0 ? list.find(m => m.frame > f + 1) : [...list].reverse().find(m => m.frame < f - 1);
    setPlaying(false);
    seek(t ? t.frame : dir > 0 ? duration : 0);
  };
  const act: Record<string, () => void> = {
    play: () => setPlaying(!playing),
    prev: () => stepTo(-1),
    next: () => stepTo(1),
    prevKey: () => stepTo(-1, true),
    nextKey: () => stepTo(1, true),
    full: () => (document.fullscreenElement ? document.exitFullscreen() : q('.anim-stage').requestFullscreen()),
  };
  bar.querySelectorAll<HTMLButtonElement>('[data-do]').forEach(b => (b.onclick = () => act[b.dataset.do!]()));
  scrub.oninput = () => (setPlaying(false), seek(Number(scrub.value)));
  q<HTMLSelectElement>('.anim-speed').onchange = e => player.setSpeed(Number((e.target as HTMLSelectElement).value));
  canvas.onclick = act.play;
  const go = root.querySelector<HTMLButtonElement>('.anim-go');
  if (go) go.onclick = () => (root.focus({preventScroll: true}), setPlaying(true));
  for (const b of keyButtons)
    b.onclick = () => {
      setPlaying(false);
      seek(Math.min(Number(b.dataset.frame) + KEY_DELAY, duration));
      q('.anim-stage').scrollIntoView({behavior: 'smooth', block: 'nearest'});
    };
  root.addEventListener('keydown', e => {
    if ((e.target as HTMLElement).tagName === 'SELECT' || e.metaKey || e.ctrlKey || e.altKey) return;
    const k: Record<string, () => void> = {
      ' ': act.play,
      ArrowRight: e.shiftKey ? act.nextKey : act.next,
      ArrowLeft: e.shiftKey ? act.prevKey : act.prev,
      '.': () => (setPlaying(false), started(), player.requestNextFrame()),
      ',': () => (setPlaying(false), started(), player.requestPreviousFrame()),
      f: act.full,
    };
    if (k[e.key]) (e.preventDefault(), k[e.key]());
  });
  root.classList.add('anim-ready');

  function drawTicks() {
    const box = q('.anim-ticks');
    box.innerHTML = '';
    if (!duration) return;
    for (const m of steps) {
      const i = document.createElement('i');
      if (m.key) i.className = 'key';
      i.style.left = `${(100 * m.frame) / duration}%`;
      box.appendChild(i);
    }
  }

  function setTheme(t: Theme) {
    theme = t;
    root.dataset.theme = t;
    player.setVariables({theme: t});
    player.requestSeek(player.onFrameChanged.current);
  }

  return {
    setTheme,
    setActive: on => (on ? player.activate() : (setPlaying(false), player.deactivate())),
    duration: () => duration,
    marks: () => marksOf(id).map(({time, ...m}) => ({...m, frame: Math.round(time * fps)})),
    async frame(f, t) {
      if (theme !== t) setTheme(t);
      await seekAndWait(player, f);
      await stage.render(player.playback.currentScene, player.playback.previousScene);
      return canvas.toDataURL('image/jpeg', 0.92);
    },
    async keyFrames(t) {
      setTheme(t);
      const out = [];
      for (const m of steps.filter(m => m.key)) {
        const f = Math.min(m.frame + KEY_DELAY, duration);
        await seekAndWait(player, f);
        await stage.render(player.playback.currentScene, player.playback.previousScene);
        out.push({title: m.title, caption: m.caption, frame: m.frame, png: canvas.toDataURL('image/png'),
                  problems: layoutProblems(player.playback.currentScene as any, settings.size)});
      }
      return out;
    },
  };
}

async function seekAndWait(player: Player, f: number) {
  player.requestSeek(f);
  for (let i = 0; i < 600; i++) {
    await new Promise(r => requestAnimationFrame(r));
    if (player.onFrameChanged.current === f) {
      await new Promise(r => requestAnimationFrame(r));
      return;
    }
  }
  throw new Error(`seek to ${f} timed out`);
}
