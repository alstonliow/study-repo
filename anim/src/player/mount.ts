// The animation player (meta/SPEC.md §18.5), shared by the website and the
// viewer page; loaded through player.ts, which is its entry.
//
// The page writes the markup (build/web.py on the website, viewer/index.html):
//
//   <div class="anim" data-anim="<id>" [data-compare="<id>" data-compare-by="step|key|time"] tabindex="0">
//     <div class="anim-stage">
//       <div class="anim-view">
//         <div class="anim-screen"> poster images (.anim-poster .k-light/.k-dark) </div>
//         <p class="anim-say"></p>
//         <div class="anim-code"></div>
//       </div>
//       <div class="anim-bar"></div>
//     </div>
//     <ol class="anim-keys"> <li><button data-frame="<frame>"> .anim-k-p with the images, .anim-k-t, .anim-k-c </button></li> ... </ol>
//   </div>
//
// mount() puts the canvas in .anim-screen (cropped to the drawing: the title,
// the narration and the pseudocode column of the scene are text on the page),
// the narration in .anim-say, the note's pseudocode or the list of steps in
// .anim-code, one track and the controls in .anim-bar, and makes the key-frame
// buttons seek. Compare mode: compare.ts. Styles: player.css (colours from the
// --anim-* variables the page sets). Keys act only while the player has focus.
import type {StepMark} from '../lib/contract.ts';
import {codePanel} from './code.ts';
import {createEngine, type Engine, type Theme} from './engine.ts';
import {layoutProblems} from './layout.ts';
import {stepList} from './list.ts';
import {formatHash, KEY_DELAY, liveLines, nextOnLine, settle, stepAt, type SyncBy} from './steps.ts';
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
  prev: 'M6 5h2.5v14H6zM19 5v14L9.5 12z',
  play: 'M8 5v14l11-7z',
  pause: 'M7 5h4v14H7zM13 5h4v14h-4z',
  next: 'M15.5 5H18v14h-2.5zM5 5v14l9.5-7z',
  replay: 'M12 5V1.5L7 6l5 4.5V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z',
  list: 's:M9.5 6h11M9.5 12h11M9.5 18h11M4 6h1.5M4 12h1.5M4 18h1.5',
  compare: 's:M3.5 5.5h7v13h-7zM13.5 5.5h7v13h-7zM12 3v18',
  full: 'M4 4h6v2H6v4H4zM14 4h6v6h-2V6h-4zM4 14h2v4h4v2H4zM18 14h2v6h-6v-2h4z',
  unfull: 'M8 4h2v6H4V8h4zM14 4h2v4h4v2h-6zM4 14h6v6H8v-4H4zM14 14h6v2h-4v4h-2z',
};
const svg = (name: keyof typeof ICON, cls = '') => {
  const d = ICON[name], stroke = d.startsWith('s:');
  return `<svg viewBox="0 0 24 24" aria-hidden="true"${cls ? ` class="${cls}"` : ''}><path ${stroke ? 'class="s" ' : ''}d="${stroke ? d.slice(2) : d}"/></svg>`;
};
const btn = (act: string, label: string, key: string, icon: string, extra = '') =>
  `<button type="button" class="anim-b${extra}" data-do="${act}" data-tip data-key="${key}" aria-label="${label}">${icon}</button>`;

const SPEEDS = [1, 1.5, 2, 0.5];
/** Px a finger moves sideways before it scrubs the track or swipes a step; less is a tap, or the page scrolling. */
const SLOP = 8, SWIPE = 40;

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
  const {steps} = E;
  const frames = () => E.frames;

  // ---------------------------------------------------------------- canvas, narration
  const canvas = E.canvas;
  canvas.className = 'anim-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  screen.prepend(canvas);
  root.style.setProperty('--split', String(E.split));
  root.classList.add('anim-cropped');
  root.setAttribute('role', 'group');
  root.setAttribute('aria-roledescription', 'animation');
  root.setAttribute('aria-label', E.data.algorithm.caption.replace(/\$/g, ''));
  // the longest narration, unseen in the same place, keeps the room, so nothing below moves from step to step
  const sayBox = q('.anim-say');
  const room = steps.reduce((m, s) => (s.say.length > m.length ? s.say : m), '');
  sayBox.innerHTML = '<span class="anim-say-t" aria-atomic="true"></span><span class="anim-say-room" aria-hidden="true"></span>';
  sayBox.lastElementChild!.textContent = room;
  const said = sayBox.firstElementChild as HTMLElement;

  // ---------------------------------------------------------------- the panel: pseudocode or steps
  const code = codePanel(q('.anim-code'), E.data, liveLines(E.events), i => {
    const e = nextOnLine(E.events, i, E.frame());
    if (!e) return;
    setPlaying(false);
    touch();
    if (reduced()) return seek(Math.max(e.frame, e.end - 1));
    seek(e.frame);
    E.play(true, Math.max(e.frame, e.end - 1));
    syncPlay();
  });
  const list = stepList(steps, k => goStep(k));
  q('.anim-code').after(list.el);
  const setList = (on: boolean) => {
    root.classList.toggle('anim-listing', on);
    listBtn.setAttribute('aria-pressed', String(on));
    if (on) list.show(shown);
  };

  // ---------------------------------------------------------------- bar
  const bar = q('.anim-bar');
  const partnerId = root.dataset.compare;
  const dur = Math.max(1, frames());
  const canFull = !!(stage.requestFullscreen || (stage as any).webkitRequestFullscreen); // not on an iPhone
  bar.innerHTML = `
    <div class="anim-group anim-go">
      ${btn('prev', 'Previous step', '←', svg('prev'), ' anim-step-b')}
      ${btn('play', 'Play', 'Space', svg('play', 'g-play') + svg('pause', 'g-pause') + svg('replay', 'g-replay'), ' anim-play')}
      ${btn('next', 'Next step', '→', svg('next'), ' anim-step-b')}
    </div>
    <div class="anim-track">
      <div class="anim-segs" aria-hidden="true">${steps.map((s, k) => {
        const a = k ? s.frame : 0, b = steps[k + 1]?.frame ?? dur;
        return `<i${s.key ? ' class="key"' : ''} style="left:${(100 * a) / dur}%;width:${(100 * (b - a)) / dur}%"></i>`;
      }).join('')}</div>
      <span class="anim-head" aria-hidden="true"></span>
      <span class="anim-cursor" aria-hidden="true"></span>
      <input class="anim-scrub" type="range" min="1" max="${steps.length}" value="1" step="1" aria-label="Step">
    </div>
    <div class="anim-n" aria-hidden="true"></div>
    <div class="anim-group">
      <button type="button" class="anim-b anim-speed" data-do="speed" data-tip aria-label="Speed">1×</button>
      ${partnerId || o.partner ? btn('compare', 'Compare', 'C', svg('compare')) : ''}
      ${btn('list', 'Steps', 'S', svg('list'))}
      ${canFull ? btn('full', 'Full screen', 'F', svg('full', 'g-play') + svg('unfull', 'g-pause')) : ''}
    </div>`;
  bar.setAttribute('role', 'toolbar');
  bar.setAttribute('aria-label', 'Animation controls');
  const listBtn = q('[data-do="list"]');
  for (const b of bar.querySelectorAll('[data-do="list"],[data-do="compare"]')) b.setAttribute('aria-pressed', 'false');
  const scrub = q<HTMLInputElement>('.anim-scrub');
  const playBtn = q('.anim-play');
  const count = q('.anim-n');
  const track = q('.anim-track');
  const segs = [...q('.anim-segs').children] as HTMLElement[];
  tooltips(bar, stage);

  // ---------------------------------------------------------------- state
  let want = -1; // frame of a seek still in flight, so repeated presses chain
  let goal = -1; // the frame a step being played will stop at
  let touched = false; // the reader has used this player (only then does the address bar follow)
  let shown = -2; // the step shown last
  let firstFrame = 0;
  let slideshow = 0; // reduced motion: timer of the key-frame slideshow
  let done = false; // the reduced-motion slideshow has shown its last key frame
  let speed = 1;
  // before the start the poster shows the first key frame: that is the step the reader is at
  const poster = Math.max(0, steps.findIndex(s => s.key));
  const begun = () => root.classList.contains('anim-on'); // set by the first use: hides the poster
  const touch = () => {
    touched = true;
    started();
  };
  const started = () => root.classList.add('anim-on');
  const seek = (f: number) => {
    started();
    done = false;
    goal = -1;
    want = Math.max(0, Math.min(frames(), Math.round(f)));
    E.seek(want);
  };
  const syncPlay = () => {
    const on = E.playing() || !!slideshow;
    const end = !on && begun() && (done || E.frame() >= frames() - 1);
    playBtn.classList.toggle('on', on);
    playBtn.classList.toggle('end', end);
    playBtn.setAttribute('aria-label', on ? 'Pause' : end ? 'Replay' : 'Play');
    root.classList.toggle('anim-playing', on);
    // while it plays, a screen reader is not read a sentence every second
    said.setAttribute('aria-live', on && goal < 0 ? 'off' : 'polite');
  };
  const setPlaying = (p: boolean) => {
    if (p) started();
    clearInterval(slideshow);
    slideshow = 0;
    goal = -1;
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

  const keyButtons = [...root.querySelectorAll<HTMLButtonElement>('.anim-keys [data-frame]')];
  const stepListeners: ((k: number) => void)[] = [];
  let lastLink = 0, linkTimer = 0;
  /** Everything outside the canvas follows step k. */
  const show = (k: number) => {
    if (k === shown) return;
    shown = k;
    const cur = steps[k];
    said.textContent = cur ? cur.say : '';
    count.textContent = cur ? `${k + 1} / ${steps.length}` : '';
    scrub.value = String(k + 1);
    scrub.setAttribute('aria-valuetext', cur ? `Step ${k + 1} of ${steps.length}: ${cur.title}` : 'Start');
    segs.forEach((s, i) => (s.classList.toggle('now', i === k), s.classList.toggle('past', i < k)));
    if (root.classList.contains('anim-listing')) list.show(k);
    for (const b of keyButtons) {
      const here = cur?.key === true && Number(b.dataset.frame) === (cur.mark ?? cur.frame);
      if (here && !b.classList.contains('here')) reveal(b);
      b.classList.toggle('here', here);
      if (here) b.setAttribute('aria-current', 'step');
      else b.removeAttribute('aria-current');
    }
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
  };
  /** Bring a key-frame card into the strip's view; the page itself never moves. */
  const reveal = (b: HTMLElement) => {
    const strip = b.closest<HTMLElement>('.anim-keys')!, li = b.parentElement!;
    const x = li.offsetLeft - strip.offsetLeft;
    if (x < strip.scrollLeft || x + li.offsetWidth > strip.scrollLeft + strip.clientWidth)
      strip.scrollTo({left: x - 24, behavior: reduced() ? 'auto' : 'smooth'});
  };
  E.onFrame(f => {
    if (!firstFrame) firstFrame = performance.now() - t0;
    if (f === want) want = -1;
    if (!begun()) return; // the poster is on screen, not this frame
    bar.style.setProperty('--p', `${(100 * f) / dur}%`);
    // a step's second half may light other lines than its first
    code.light(E.parts[stepAt(E.parts, f)]?.lines ?? []);
    if (want < 0) show(stepAt(steps, f)); // on the way to a far frame the text already shows the target
    if (!E.playing() && !slideshow) syncPlay();
  });

  // Steps land where they have settled. Forward by one step plays that step's
  // motion and stops there (a press while it plays finishes it at once and goes
  // on); back, key frames and reduced motion jump, and the text follows at once,
  // before the canvas (a jump back runs the scene again from its start).
  const at = steps.map((_, k) => settle(steps, k, frames()));
  const here = () => (goal >= 0 && E.playing() ? goal : want >= 0 ? want : begun() ? E.frame() : at[poster]);
  const jump = (k: number) => {
    seek(k < 0 ? 0 : at[k]);
    show(k);
  };
  const stepTo = (dir: 1 | -1, keyOnly = false) => {
    const f = here();
    setPlaying(false);
    const fresh = !begun();
    touch();
    const ks = steps.map((_, k) => k).filter(k => !keyOnly || steps[k].key);
    const i = dir > 0 ? ks.findIndex(k => at[k] > f + 1) : ks.map(k => at[k] < f - 1).lastIndexOf(true);
    if (i < 0) return dir > 0 ? seek(frames()) : jump(keyOnly ? ks[0] ?? 0 : 0);
    const k = ks[i];
    if (dir < 0 || keyOnly || reduced()) return jump(k);
    const from = Math.max(f, steps[k].frame);
    if (fresh || from !== E.frame()) seek(from);
    show(k);
    goal = at[k];
    E.play(true, goal);
    syncPlay();
  };
  const goStep = (k: number) => {
    setPlaying(false);
    touch();
    jump(Math.max(0, Math.min(steps.length - 1, k)));
  };

  // ---------------------------------------------------------------- the track
  // A click shows that step settled; a drag moves freely and then plays on to
  // where the step settles. A finger scrubs only once it moves sideways, so
  // scrolling the page past the track changes nothing.
  let grab: {id: number; x: number; y: number; on: boolean} | null = null;
  const frameAt = (e: PointerEvent) => {
    const r = track.getBoundingClientRect();
    return Math.round(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * frames());
  };
  track.addEventListener('pointerdown', e => {
    if (e.button) return;
    e.preventDefault();
    root.focus({preventScroll: true});
    grab = {id: e.pointerId, x: e.clientX, y: e.clientY, on: false};
  });
  track.addEventListener('pointermove', e => {
    if (!grab || grab.id !== e.pointerId) return;
    const dx = Math.abs(e.clientX - grab.x), dy = Math.abs(e.clientY - grab.y);
    if (!grab.on && dx > (e.pointerType === 'mouse' ? 3 : SLOP) && dx > dy) {
      grab.on = true;
      track.setPointerCapture(e.pointerId);
      setPlaying(false);
      touch();
    }
    if (!grab.on) return;
    const f = frameAt(e);
    seek(f);
    show(stepAt(steps, f));
  });
  track.addEventListener('pointerup', e => {
    if (!grab || grab.id !== e.pointerId) return;
    const k = Math.max(0, stepAt(steps, frameAt(e)));
    if (!grab.on || reduced() || at[k] <= frameAt(e)) goStep(k);
    else {
      goal = at[k];
      E.play(true, goal);
      syncPlay();
    }
    grab = null;
  });
  track.addEventListener('pointercancel', () => (grab = null));
  // under the mouse: which step this is
  const tag = floater(stage, 'anim-tip');
  const cursor = q('.anim-cursor');
  track.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const k = Math.max(0, stepAt(steps, frameAt(e)));
    cursor.style.left = `${(100 * frameAt(e)) / dur}%`;
    tag.el.textContent = `${k + 1} · ${steps[k].say || steps[k].title}`;
    tag.show(cursor);
  });
  track.addEventListener('pointerleave', () => tag.hide());
  scrub.oninput = () => goStep(Number(scrub.value) - 1); // keyboard and assistive technology

  // ---------------------------------------------------------------- compare, full screen, speed
  let comparing: (() => void) | null = null, busy = false;
  const themeListeners: ((t: Theme) => void)[] = [];
  const setCompare = async () => {
    if (busy) return;
    busy = true;
    setPlaying(false);
    q('[data-do="compare"]').setAttribute('aria-pressed', String(!comparing));
    if (comparing) {
      const leave = comparing;
      comparing = null;
      await transition(stage, leave);
    } else {
      const {compare} = await import('./compare.ts');
      comparing = await compare(
        {root, stage, engine: E, theme, transition: c => transition(stage, c), onTheme: cb => void themeListeners.push(cb)},
        o.partner ?? ((t: Theme) => createEngine(partnerId!, base, t)), (root.dataset.compareBy as SyncBy) || 'step');
    }
    busy = false;
  };
  const isFull = () => (document.fullscreenElement ?? (document as any).webkitFullscreenElement) === stage;
  const full = () => {
    const d = document as any, s = stage as any;
    const go = isFull() ? (d.exitFullscreen ?? d.webkitExitFullscreen) : (s.requestFullscreen ?? s.webkitRequestFullscreen);
    void Promise.resolve(go?.call(isFull() ? d : s)).catch(() => {});
  };
  for (const ev of ['fullscreenchange', 'webkitfullscreenchange'])
    document.addEventListener(ev, () => {
      const b = stage.querySelector('[data-do="full"]');
      b?.classList.toggle('on', isFull());
      b?.setAttribute('aria-label', isFull() ? 'Exit full screen' : 'Full screen');
    });
  const setSpeed = () => {
    speed = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length];
    E.setSpeed(speed);
    q('.anim-speed').textContent = `${speed}×`;
    if (slideshow) setPlaying(true);
  };

  const act: Record<string, () => void> = {
    play: () => (touch(), setPlaying(!(E.playing() || slideshow))),
    prev: () => stepTo(-1),
    next: () => stepTo(1),
    list: () => setList(!root.classList.contains('anim-listing')),
    compare: () => void setCompare(),
    speed: setSpeed,
    full,
  };
  bar.querySelectorAll<HTMLButtonElement>('[data-do]').forEach(b => (b.onclick = () => act[b.dataset.do!]()));

  // a click on the drawing toggles play, as in a video player, with a brief mark in the centre;
  // a finger that swipes across it steps
  const flash = document.createElement('div');
  flash.className = 'anim-flash';
  flash.setAttribute('aria-hidden', 'true');
  screen.append(flash);
  let swipe: {x: number; y: number} | null = null, swiped = false;
  stage.addEventListener('click', e => {
    if (!(e.target as HTMLElement).closest('.anim-screen')) return;
    if (swiped) return void (swiped = false);
    root.focus({preventScroll: true});
    act.play();
    flash.innerHTML = svg(E.playing() || slideshow ? 'play' : 'pause');
    flash.classList.remove('on');
    void flash.offsetWidth;
    flash.classList.add('on');
  });
  screen.addEventListener('touchstart', e => {
    const t = e.touches[0];
    swiped = false;
    // one finger, not from the edge of the window (the browser's own back gesture)
    swipe = e.touches.length === 1 && t.clientX > 24 && t.clientX < innerWidth - 24 ? {x: t.clientX, y: t.clientY} : null;
  }, {passive: true});
  screen.addEventListener('touchend', e => {
    const t = e.changedTouches[0];
    const dx = swipe ? t.clientX - swipe.x : 0;
    if (!swipe || Math.abs(dx) < SWIPE || Math.abs(dx) < 2 * Math.abs(t.clientY - swipe.y)) return;
    swiped = true;
    setTimeout(() => (swiped = false), 400); // no click may follow
    stepTo(dx < 0 ? 1 : -1);
  });
  for (const b of keyButtons)
    b.onclick = () => {
      const f = Number(b.dataset.frame), k = steps.findIndex(s => s.key && (s.mark ?? s.frame) === f);
      if (k >= 0) goStep(k);
      stage.scrollIntoView({behavior: reduced() ? 'auto' : 'smooth', block: 'nearest'});
    };
  const onKey = (e: KeyboardEvent): void => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    // a focused button keeps its own Space and Enter
    const t = (e.target as HTMLElement).closest('button');
    if ((e.key === ' ' || e.key === 'Enter') && t) return;
    const n = Number(e.key);
    const keys = steps.map((_, k) => k).filter(k => steps[k].key);
    const nudge = (d: 1 | -1) => (setPlaying(false), touch(), d > 0 ? E.player.requestNextFrame() : E.player.requestPreviousFrame());
    const k: Record<string, () => void> = {
      ' ': act.play,
      k: act.play,
      Enter: act.play,
      ArrowRight: () => stepTo(1, e.shiftKey),
      ArrowLeft: () => stepTo(-1, e.shiftKey),
      '.': () => nudge(1),
      ',': () => nudge(-1),
      Home: () => goStep(0),
      End: () => goStep(steps.length - 1),
      s: act.list,
      ...(canFull ? {f: act.full} : {}),
      ...(partnerId || o.partner ? {c: act.compare} : {}),
    };
    if (n >= 1 && n <= keys.length && !e.shiftKey) return void (e.preventDefault(), goStep(keys[n - 1]));
    const fn = k[e.key.length === 1 ? e.key.toLowerCase() : e.key];
    if (fn) (e.preventDefault(), fn());
  };
  root.addEventListener('keydown', onKey);

  // before the start: the poster's step in the text, the lines and the track
  show(poster);
  code.light(steps[poster]?.lines ?? []);
  bar.style.setProperty('--p', `${(100 * at[poster]) / dur}%`);
  syncPlay();
  root.classList.add('anim-ready');

  // ---------------------------------------------------------------- the controller
  function setTheme(t: Theme) {
    theme = t;
    root.dataset.theme = t;
    E.setTheme(t);
    for (const cb of themeListeners) cb(t);
  }
  return {
    setTheme,
    // off screen the render loop stops
    setActive: on => (on ? E.setActive(true) : (setPlaying(false), E.setActive(false))),
    duration: () => frames(),
    marks: () => E.marks,
    goStep,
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
      for (const m of steps.filter(m => m.key)) {
        const mark = m.mark ?? m.frame;
        await E.seekAndWait(Math.min(mark + KEY_DELAY, frames()));
        await E.render();
        out.push({title: m.title, caption: m.caption, frame: mark, png: canvas.toDataURL('image/png'),
                  problems: layoutProblems(E.player.playback.currentScene as any, E.size)});
      }
      return out;
    },
  };
}
