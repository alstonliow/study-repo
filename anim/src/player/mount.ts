// The animation player (meta/SPEC.md §18.5), shared by the website and the
// viewer page; loaded through player.ts, which is its entry.
//
// The page writes the markup (build/web.py on the website, viewer/index.html):
//
//   <div class="anim" data-anim="<id>" [data-compare="<id>" data-compare-by="step|key|time"] tabindex="0">
//     <div class="anim-stage">
//       <div class="anim-view">
//         <div class="anim-screen"> poster images (.anim-poster .k-light/.k-dark), button.anim-go </div>
//         <div class="anim-code"></div>
//       </div>
//       <div class="anim-bar"></div>
//     </div>
//     <ol class="anim-keys"> <li><button data-frame="<frame>"> images, .anim-k-t, .anim-k-c </button></li> ... </ol>
//   </div>
//
// mount() puts the canvas in .anim-screen (cropped left of the pseudocode
// column), the note's pseudocode as HTML in .anim-code, the controls, the
// event minimap and the mode switches in .anim-bar, and makes the key-frame
// buttons seek. Modes: scrollytelling (scrolly.ts), compare (compare.ts),
// picture-in-picture (pip.ts), full screen. Styles: player.css (colours from
// the --anim-* variables the page sets). Keys act only while the player has
// focus.
import type {StepMark} from '../lib/contract.ts';
import {codePanel} from './code.ts';
import {createEngine, type Engine, type Theme} from './engine.ts';
import {layoutProblems} from './layout.ts';
import {pip, pipSupport} from './pip.ts';
import {beats, eventAt, eventRole, formatHash, KEY_DELAY, liveLines, nextOnLine, settle, stepAt, type SyncBy} from './steps.ts';
import {thumbs} from './thumbs.ts';
import {floater, tooltips} from './tip.ts';

export type {Engine, Theme};
export {KEY_DELAY, createEngine};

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
  /** Show step k (from 0) settled, as a deep link does. */
  goStep(k: number): void;
  /** Number of navigable steps. */
  steps(): number;
  /** Start playing (the poster's play button before the player was mounted). */
  play(): void;
  /** Milliseconds from mount() to the first frame on screen. */
  firstFrameMs(): number;
  /** Where the web player crops the canvas: the fraction of its width left of the pseudocode column. */
  split(): number;
}

export interface MountOptions {
  /** Write `#<id>@<step>` to the address bar as the reader steps (the website). */
  link?: boolean;
  /** The compare partner's engine, when it lives in another build (the viewer's gallery demo). */
  partner?: (theme: Theme) => Promise<Engine>;
}

// Icons: 24 × 24 paths, filled with currentColor; stroked ones carry `s:`.
const ICON = {
  prevKey: 'M6 5h2v14H6zM20 5v14L9 12z',
  prev: 'M16 5v14L5 12z',
  play: 'M8 5v14l11-7z',
  pause: 'M7 5h4v14H7zM13 5h4v14h-4z',
  next: 'M8 5v14l11-7z',
  nextKey: 'M16 5h2v14h-2zM4 5v14l11-7z',
  full: 'M4 4h6v2H6v4H4zM14 4h6v6h-2V6h-4zM4 14h2v4h4v2H4zM18 14h2v6h-6v-2h4z',
  unfull: 'M8 4h2v6H4V8h4zM14 4h2v4h4v2h-6zM4 14h6v6H8v-4H4zM14 14h6v2h-4v4h-2z',
  scrolly: 's:M3.5 4.5h9v7h-9zM15.5 5.5h5M15.5 9.5h5M3.5 15.5h17M3.5 19.5h11',
  compare: 's:M3.5 5.5h7v13h-7zM13.5 5.5h7v13h-7zM12 3v18',
  pip: 's:M3.5 5.5h17v13h-17zM12.5 11.5h6v5h-6z',
  replay: 'M12 5V1.5L7 6l5 4.5V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z',
};
const svg = (name: keyof typeof ICON, cls = '') => {
  const d = ICON[name], stroke = d.startsWith('s:');
  return `<svg viewBox="0 0 24 24" aria-hidden="true"${cls ? ` class="${cls}"` : ''}><path ${stroke ? 'class="s" ' : ''}d="${stroke ? d.slice(2) : d}"/></svg>`;
};
const btn = (act: string, label: string, key: string, icon: string, extra = '') =>
  `<button type="button" class="anim-b${extra}" data-do="${act}" data-tip data-key="${key}" aria-label="${label}">${icon}</button>`;

const reducedQ = typeof matchMedia !== 'undefined' ? matchMedia('(prefers-reduced-motion: reduce)') : null;
const reduced = () => !!reducedQ?.matches;

/** Run a DOM change as a view transition where the browser has them and motion is welcome. */
export function transition(stage: HTMLElement, change: () => void | Promise<void>): Promise<void> {
  const d = document as any;
  if (!d.startViewTransition || reduced()) return Promise.resolve(change());
  const name = `anim-${Math.random().toString(36).slice(2, 8)}`;
  stage.style.setProperty('view-transition-name', name);
  const t = d.startViewTransition(change);
  return t.finished.catch(() => {}).finally(() => stage.style.removeProperty('view-transition-name'));
}

/** `base` is the folder of player.js, which holds scenes/<id>.js. */
export async function mount(root: HTMLElement, id: string, theme: Theme, base: string, o: MountOptions = {}): Promise<Controller> {
  const t0 = performance.now();
  const q = <T extends HTMLElement>(s: string) => root.querySelector(s) as T;
  const stage = q('.anim-stage');
  const screen = q('.anim-screen');
  const E = await createEngine(id, base, theme);
  const {steps, events} = E;
  const frames = () => E.frames;

  // ---------------------------------------------------------------- canvas
  const canvas = E.canvas;
  canvas.className = 'anim-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  screen.prepend(canvas);
  // the centre button (the poster's, when the page wrote one): play, then replay at the end
  let go = root.querySelector<HTMLButtonElement>('.anim-go');
  if (!go) {
    go = document.createElement('button');
    go.className = 'anim-go';
    screen.append(go);
  }
  go.type = 'button';
  go.setAttribute('aria-label', 'Play');
  go.innerHTML = `${svg('play', 'g-play')}${svg('replay', 'g-replay')}`;
  go.onclick = () => (root.focus({preventScroll: true}), touch(), setPlaying(true));
  let codeBox = q('.anim-code');
  if (!codeBox) {
    // markup of an older page: add the view and the code panel
    const view = document.createElement('div');
    view.className = 'anim-view';
    screen.replaceWith(view);
    codeBox = document.createElement('div');
    codeBox.className = 'anim-code';
    view.append(screen, codeBox);
  }
  root.style.setProperty('--split', String(E.split));
  root.style.setProperty('--ar', `${Math.round(1920 * E.split)} / 1080`);
  root.classList.add('anim-cropped');

  // ---------------------------------------------------------------- code
  const code = codePanel(codeBox, E.data, liveLines(events), i => {
    const e = nextOnLine(events, i, E.frame());
    if (!e) return;
    touch();
    if (reduced()) return seek(Math.max(e.frame, e.end - 1));
    seek(e.frame);
    E.play(true, Math.max(e.frame, e.end - 1));
    syncPlay();
  });

  // ---------------------------------------------------------------- bar
  const bar = q('.anim-bar');
  const partnerId = root.dataset.compare;
  bar.innerHTML = `
    <div class="anim-track">
      <div class="anim-map" aria-hidden="true"></div>
      <div class="anim-ticks" aria-hidden="true"></div>
      <span class="anim-cursor" aria-hidden="true"></span>
      <input class="anim-scrub" type="range" min="0" max="${frames()}" value="0" step="1" aria-label="Time">
    </div>
    <div class="anim-row">
      <div class="anim-group">
        ${btn('prevKey', 'Previous key frame', 'Shift ←', svg('prevKey'))}
        ${btn('prev', 'Previous step', '←', svg('prev'))}
        ${btn('play', 'Play', 'Space', svg('play', 'go') + svg('pause', 'pause'), ' anim-play')}
        ${btn('next', 'Next step', '→', svg('next'))}
        ${btn('nextKey', 'Next key frame', 'Shift →', svg('nextKey'))}
      </div>
      <div class="anim-step" aria-hidden="true"><span class="anim-step-n"></span><span class="anim-step-t"></span></div>
      <div class="anim-group">
        <select class="anim-speed" aria-label="Speed" data-tip><option value="0.5">0.5×</option><option value="1" selected>1×</option><option value="1.5">1.5×</option><option value="2">2×</option></select>
        ${btn('scrolly', 'Scrollytelling', 'S', svg('scrolly'), ' anim-mode')}
        ${partnerId || o.partner ? btn('compare', 'Compare', 'C', svg('compare'), ' anim-mode') : ''}
        ${pipSupport() ? btn('pip', 'Picture in picture', 'P', svg('pip'), ' anim-mode') : ''}
        ${btn('full', 'Full screen', 'F', svg('full', 'go') + svg('unfull', 'pause'))}
      </div>
    </div>`;
  bar.setAttribute('role', 'toolbar');
  bar.setAttribute('aria-label', 'Animation controls');
  for (const b of bar.querySelectorAll('[data-do="scrolly"],[data-do="compare"]')) b.setAttribute('aria-pressed', 'false');
  const scrub = q<HTMLInputElement>('.anim-scrub');
  const playBtn = q('.anim-play');
  const live = document.createElement('div');
  live.className = 'anim-live';
  live.setAttribute('aria-live', 'polite');
  live.setAttribute('aria-atomic', 'true');
  root.append(live);
  tooltips(bar, stage);

  // minimap: one segment per event, coloured by its kind; ticks: steps and key frames
  const map = q('.anim-map');
  const dur = Math.max(1, frames());
  map.innerHTML = events
    .map(e => `<i data-role="${eventRole(e.t)}" style="left:${(100 * e.frame) / dur}%;width:${(100 * (e.end - e.frame)) / dur}%"></i>`)
    .join('');
  const segs = [...map.children] as HTMLElement[];
  q('.anim-ticks').innerHTML = steps
    .map(m => `<i${m.key ? ' class="key"' : ''} style="left:${(100 * m.frame) / dur}%"></i>`)
    .join('');

  // ---------------------------------------------------------------- state
  let want = -1; // frame of a seek still in flight, so repeated presses chain
  let touched = false; // the reader has used this player (only then does the address bar follow)
  let shown = -2; // the step shown last
  let firstFrame = 0;
  let slideshow = 0; // reduced motion: timer of the key-frame slideshow
  const touch = () => {
    touched = true;
    started();
  };
  const started = () => root.classList.add('anim-on'); // hides the poster
  const seek = (f: number) => {
    started();
    done = false;
    want = Math.max(0, Math.min(frames(), Math.round(f)));
    E.seek(want);
  };
  // the centre button: play before the start, replay at the end, nothing in between
  let done = false; // the reduced-motion slideshow has shown its last key frame
  const syncPlay = () => {
    const on = E.playing() || !!slideshow;
    playBtn.classList.toggle('on', on);
    playBtn.setAttribute('aria-label', on ? 'Pause' : 'Play');
    root.classList.toggle('anim-playing', on);
    const end = !on && root.classList.contains('anim-on') && (done || E.frame() >= frames() - 1);
    root.classList.toggle('anim-ended', end);
    go.setAttribute('aria-label', end ? 'Replay' : 'Play');
  };
  const setPlaying = (p: boolean) => {
    if (p) started(); // pausing (a mode switch, say) leaves an unstarted player on its poster
    clearInterval(slideshow);
    slideshow = 0;
    if (p && reduced()) {
      // reduced motion: jump from key frame to key frame instead of playing (from the start again once over)
      const keys = steps.map((s, k) => (s.key ? k : -1)).filter(k => k >= 0);
      let cur = done ? -1 : E.frame();
      if (keys.every(k => settle(steps, k, frames()) <= cur + 1)) cur = -1;
      const hop = () => {
        const k = keys.find(k => settle(steps, k, frames()) > cur + 1);
        if (k === undefined) {
          setPlaying(false);
          done = true;
          return syncPlay();
        }
        cur = settle(steps, k, frames());
        seek(cur);
      };
      hop();
      slideshow = window.setInterval(hop, 3000 / speed);
    } else E.play(p);
    syncPlay();
  };
  let speed = 1;

  const keyButtons = [...root.querySelectorAll<HTMLButtonElement>('.anim-keys [data-frame]')];
  let lastLink = 0, linkTimer = 0;
  E.onFrame(f => {
    if (!firstFrame) firstFrame = performance.now() - t0;
    if (f === want) want = -1;
    scrub.value = String(f);
    scrub.style.setProperty('--p', `${(100 * f) / dur}%`);
    bar.style.setProperty('--p', `${(100 * f) / dur}`);
    const k = stepAt(steps, f);
    if (k !== shown) {
      shown = k;
      const cur = steps[k];
      q('.anim-step-n').textContent = k >= 0 ? `${k + 1}/${steps.length}` : '';
      q('.anim-step-t').textContent = cur ? cur.title : '';
      scrub.setAttribute('aria-valuetext', cur ? `Step ${k + 1} of ${steps.length}: ${cur.title}` : 'Start');
      code.light(cur?.lines ?? []);
      const ev = cur?.event ?? null;
      segs.forEach((s, i) => s.classList.toggle('now', events[i]?.i === ev));
      for (const b of keyButtons) b.classList.toggle('here', cur?.key === true && Number(b.dataset.frame) === cur.frame);
      if (cur && touched && root.classList.contains('anim-on')) live.textContent = `${cur.title}. ${cur.say}`;
      for (const cb of stepListeners) cb(k);
      if (o.link && touched && k >= 0) {
        // the address bar follows the reader, at most four times a second
        clearTimeout(linkTimer);
        const write = () => {
          lastLink = performance.now();
          history.replaceState(history.state, '', formatHash(id, shown));
        };
        if (performance.now() - lastLink > 250) write();
        else linkTimer = window.setTimeout(write, 250);
      }
    }
    if (!E.playing() && !slideshow) syncPlay();
  });
  const stepListeners: ((k: number) => void)[] = [];

  // Steps land where they have settled. Forward by one step plays that step's
  // motion and stops there (a press while it plays finishes it at once and goes
  // on); back, key frames and reduced motion jump.
  let goal = -1;
  const stepTo = (dir: 1 | -1, keyOnly = false) => {
    const f = goal >= 0 && E.playing() ? goal : want >= 0 ? want : E.frame();
    setPlaying(false);
    touch();
    const ks = steps.map((_, k) => k).filter(k => !keyOnly || steps[k].key);
    const at = ks.map(k => settle(steps, k, frames()));
    const i = dir > 0 ? at.findIndex(x => x > f + 1) : at.map(x => x < f - 1).lastIndexOf(true);
    const to = i >= 0 ? at[i] : dir > 0 ? frames() : 0;
    if (dir < 0 || keyOnly || reduced() || i < 0) return seek(to);
    const from = Math.max(f, steps[ks[i]].frame);
    if (from !== E.frame()) seek(from);
    goal = to;
    E.play(true, to);
    syncPlay();
  };
  const goStep = (k: number) => {
    k = Math.max(0, Math.min(steps.length - 1, k));
    setPlaying(false);
    seek(settle(steps, k, frames()));
  };

  // ---------------------------------------------------------------- modes
  let mode: 'scrolly' | 'compare' | null = null;
  let leave: (() => void) | null = null;
  const ctx = () => ({root, stage, engine: E, base, theme, seek, goStep, setPlaying, touch, reduced,
    transition: (c: () => void) => transition(stage, c),
    onStep: (cb: (k: number) => void): void => void stepListeners.push(cb),
    onTheme: (cb: (t: Theme) => void): void => void themeListeners.push(cb)});
  const themeListeners: ((t: Theme) => void)[] = [];
  const setMode = async (m: typeof mode) => {
    const next = mode === m ? null : m;
    const prev = leave;
    leave = null;
    mode = next;
    for (const b of bar.querySelectorAll<HTMLElement>('[data-do="scrolly"],[data-do="compare"]'))
      b.setAttribute('aria-pressed', String(b.dataset.do === next));
    setPlaying(false);
    if (next === 'scrolly') {
      const {scrolly} = await import('./scrolly.ts');
      await transition(stage, () => {
        prev?.();
        leave = scrolly(ctx());
      });
    } else if (next === 'compare') {
      const {compare} = await import('./compare.ts');
      const by = (root.dataset.compareBy as SyncBy) || 'step';
      const load = o.partner ?? ((t: Theme) => createEngine(partnerId!, base, t));
      prev?.();
      leave = await compare(ctx(), load, by);
    } else await transition(stage, () => prev?.());
    if (next !== 'scrolly') stage.scrollIntoView({behavior: 'auto', block: 'nearest'});
    root.focus({preventScroll: true});
  };
  const full = () => {
    const fs = document.fullscreenElement;
    const go = () => (fs ? document.exitFullscreen() : stage.requestFullscreen?.() ?? (stage as any).webkitRequestFullscreen?.());
    try {
      void Promise.resolve(go()).catch(() => {});
    } catch {
      /* no full screen here */
    }
  };
  document.addEventListener('fullscreenchange', () => {
    const on = document.fullscreenElement === stage;
    stage.querySelector('[data-do="full"]')?.classList.toggle('on', on);
    stage.querySelector('[data-do="full"]')?.setAttribute('aria-label', on ? 'Exit full screen' : 'Full screen');
  });

  const act: Record<string, () => void> = {
    play: () => (touch(), setPlaying(!(E.playing() || slideshow))),
    prev: () => stepTo(-1),
    next: () => stepTo(1),
    prevKey: () => stepTo(-1, true),
    nextKey: () => stepTo(1, true),
    full,
    scrolly: () => void setMode('scrolly'),
    compare: () => void setMode('compare'),
    pip: () => void pip(root, stage, E, () => setPlaying(false), onKey).catch(() => {}),
  };
  bar.querySelectorAll<HTMLButtonElement>('[data-do]').forEach(b => (b.onclick = () => act[b.dataset.do!]()));
  scrub.oninput = () => (setPlaying(false), touch(), seek(Number(scrub.value)));
  q<HTMLSelectElement>('.anim-speed').onchange = e => {
    speed = Number((e.target as HTMLSelectElement).value);
    E.setSpeed(speed);
  };
  // a click anywhere on a screen toggles play, as in a video player, with a brief mark in the centre
  const flash = document.createElement('div');
  flash.className = 'anim-flash';
  flash.setAttribute('aria-hidden', 'true');
  screen.append(flash);
  stage.addEventListener('click', e => {
    const t = e.target as HTMLElement;
    if (!t.closest('.anim-screen') || t.closest('.anim-go')) return;
    act.play();
    const on = E.playing() || !!slideshow;
    flash.innerHTML = on ? svg('play') : svg('pause');
    flash.classList.remove('on');
    void flash.offsetWidth;
    flash.classList.add('on');
  });
  for (const b of keyButtons)
    b.onclick = () => {
      setPlaying(false);
      touch();
      seek(Math.min(Number(b.dataset.frame) + KEY_DELAY, frames()));
      stage.scrollIntoView({behavior: reduced() ? 'auto' : 'smooth', block: 'nearest'});
    };
  const onKey = (e: KeyboardEvent): void => {
    if (e.key === 'Enter' && e.target === root) return void (e.preventDefault(), act.play());
    const t = e.target as HTMLElement;
    if (t.tagName === 'SELECT' || e.metaKey || e.ctrlKey || e.altKey) return;
    if (t.closest('.anim-code') && (e.key === ' ' || e.key === 'Enter')) return; // a pseudocode line is a button
    const n = Number(e.key);
    const keys = steps.filter(s => s.key);
    const k: Record<string, () => void> = {
      ' ': act.play,
      k: act.play,
      ArrowRight: e.shiftKey ? act.nextKey : act.next,
      ArrowLeft: e.shiftKey ? act.prevKey : act.prev,
      '.': () => (setPlaying(false), touch(), E.player.requestNextFrame()),
      ',': () => (setPlaying(false), touch(), E.player.requestPreviousFrame()),
      Home: () => (setPlaying(false), touch(), seek(0)),
      End: () => (setPlaying(false), touch(), seek(frames())),
      f: act.full,
      s: act.scrolly,
      ...(partnerId || o.partner ? {c: act.compare} : {}),
      ...(pipSupport() ? {p: act.pip} : {}),
      Escape: () => (mode ? void setMode(null) : undefined),
    };
    if (n >= 1 && n <= keys.length && !e.shiftKey)
      return void (e.preventDefault(), setPlaying(false), touch(), seek(Math.min(keys[n - 1].frame + KEY_DELAY, frames())));
    const fn = k[e.key.length === 1 ? e.key.toLowerCase() : e.key];
    if (fn) (e.preventDefault(), fn());
  };
  root.addEventListener('keydown', onKey);
  stage.addEventListener('keydown', e => !root.contains(stage) && onKey(e)); // the stage in a picture-in-picture window

  // ---------------------------------------------------------------- minimap peek
  const track = q('.anim-track');
  const cursor = q('.anim-cursor');
  const peek = floater(stage, 'anim-peek');
  peek.el.innerHTML = '<canvas width="240" height="225"></canvas><span class="anim-peek-k"></span><span class="anim-peek-t"></span>';
  const pc = peek.el.querySelector('canvas')!;
  const standIn = (f: number, t: Theme) => {
    const b = [...keyButtons].reverse().find(b => Number(b.dataset.frame) <= f) ?? keyButtons[0];
    return b?.querySelector<HTMLImageElement>(`img.k-${t}`) ?? null;
  };
  const th = thumbs(id, base, standIn);
  let peekAt = -1;
  const draw = (src: CanvasImageSource) => {
    const w = (src as HTMLImageElement).naturalWidth || (src as HTMLCanvasElement).width;
    const h = (src as HTMLImageElement).naturalHeight || (src as HTMLCanvasElement).height;
    const g = pc.getContext('2d')!;
    g.clearRect(0, 0, pc.width, pc.height);
    g.drawImage(src, 0, 0, w * E.split, h, 0, 0, pc.width, pc.height);
  };
  pc.width = Math.round(225 * (1920 * E.split) / 1080);
  track.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const r = track.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    const f = Math.round(x * frames());
    const ev = eventAt(events, f);
    const k = stepAt(steps, f);
    cursor.style.left = `${100 * x}%`;
    const at = ev ? Math.max(ev.frame, Math.min(ev.end - 1, ev.key !== null ? ev.key + KEY_DELAY : ev.end - 1)) : f;
    if (at !== peekAt) {
      peekAt = at;
      const role = ev ? eventRole(ev.t) : 'sub';
      peek.el.dataset.role = role;
      (peek.el.querySelector('.anim-peek-k') as HTMLElement).textContent = ev ? ev.t : '';
      (peek.el.querySelector('.anim-peek-t') as HTMLElement).textContent = steps[k]?.title ?? '';
      th.get(at, (root.dataset.theme as Theme) || theme, src => peekAt === at && draw(src));
    }
    peek.show(cursor);
  });
  track.addEventListener('pointerleave', () => (peek.hide(), (peekAt = -1)));
  track.addEventListener('pointerdown', () => peek.hide());

  root.classList.add('anim-ready');
  root.setAttribute('aria-roledescription', 'animation');

  // ---------------------------------------------------------------- the controller
  function setTheme(t: Theme) {
    theme = t;
    root.dataset.theme = t;
    E.setTheme(t);
    for (const cb of themeListeners) cb(t);
  }
  return {
    setTheme,
    // off screen the render loop stops, unless the stage is in a picture-in-picture window
    setActive: on => (on ? E.setActive(true) : root.classList.contains('anim-pip') ? undefined : (setPlaying(false), E.setActive(false))),
    duration: () => frames(),
    marks: () => E.marks,
    goStep: k => (touch(), goStep(k)),
    steps: () => steps.length,
    firstFrameMs: () => firstFrame,
    play: () => (touch(), setPlaying(true)),
    split: () => E.split,
    async frame(f, t) {
      if (theme !== t) setTheme(t);
      await E.seekAndWait(f);
      await E.render();
      return canvas.toDataURL('image/jpeg', 0.92);
    },
    async keyFrames(t) {
      setTheme(t);
      const out = [];
      for (const m of beats(steps).filter(m => m.key)) {
        const f = Math.min(m.frame + KEY_DELAY, frames());
        await E.seekAndWait(f);
        await E.render();
        out.push({title: m.title, caption: m.caption, frame: m.frame, png: canvas.toDataURL('image/png'),
                  problems: layoutProblems(E.player.playback.currentScene as any, E.size)});
      }
      return out;
    },
  };
}
