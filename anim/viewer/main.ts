// Viewer for one algorithm animation: playback, step navigation, day/night,
// and the static key-frame figures. Also drives the PNG export (?export=1).
import {Player, Project, Stage, Vector2} from '@motion-canvas/core';

interface Mark {
  time: number;
  title: string;
  caption: string;
  key: boolean;
  frame: number;
}

const q = new URLSearchParams(location.search);
const ID = q.get('id') ?? 'fig-dijkstra-2';
const EXPORT = q.has('export');
let theme: 'dark' | 'light' =
  (q.get('theme') as any) ?? (localStorage.getItem('anim-theme') as any) ?? 'dark';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

/**
 * Text that overlaps other text or leaves the canvas, at the current frame
 * (meta/SPEC.md §18.7 item 3). Text nodes are Txt (a `text` signal, no
 * children) and Latex (a `tex` signal); a node counts while it is visible.
 */
function layoutProblems(scene: any, size: Vector2): string[] {
  type Box = {x0: number; y0: number; x1: number; y1: number; what: string};
  const boxes: Box[] = [];
  const visible = (n: any) => {
    let o = 1;
    for (let p = n; p; p = p.parent?.()) o *= p.opacity?.() ?? 1;
    return o > 0.05;
  };
  const walk = (n: any) => {
    const isTex = typeof n.tex === 'function';
    const isTxt = !isTex && typeof n.text === 'function' && !n.children?.().length;
    if (((isTxt && String(n.text()).trim()) || isTex) && visible(n)) {
      const s = n.size(), m: DOMMatrix = n.localToWorld();
      const pts = [[-s.x / 2, -s.y / 2], [s.x / 2, -s.y / 2], [-s.x / 2, s.y / 2], [s.x / 2, s.y / 2]]
        .map(([x, y]) => new DOMPoint(x, y).matrixTransform(m));
      const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
      const what = isTex ? `$${String(n.tex()).replace(/^\{\\color\{[^}]*\}\s*|\}$/g, '')}$` : `"${n.text()}"`;
      boxes.push({x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys), what});
    }
    if (!isTex) for (const c of n.children?.() ?? []) walk(c);
  };
  walk(scene.getView());
  const out: string[] = [];
  const slack = 4;   // world coordinates are canvas pixels, origin top left
  for (const b of boxes)
    if (b.x0 < -slack || b.x1 > size.x + slack || b.y0 < -slack || b.y1 > size.y + slack) out.push(`${b.what} leaves the canvas`);
  for (let i = 0; i < boxes.length; i++)
    for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i], b = boxes[j];
      const ox = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), oy = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0);
      if (ox > slack && oy > slack) out.push(`${a.what} overlaps ${b.what}`);
    }
  return out;
}

async function main() {
  const project: Project = (await import(`../dist/.projects/${ID}.js`)).default;
  await document.fonts.ready;

  const base = project.meta.getFullRenderingSettings();
  const settings = {...base, fps: 60, size: new Vector2(1920, 1080), resolutionScale: 1};
  const stage = new Stage();
  stage.configure(settings);
  const player = new Player(project, settings, {paused: true, loop: false});
  const seekAndWait = (f: number) => seekAndWaitImpl(player, f);

  const canvas = stage.finalBuffer;
  canvas.className = 'screen';
  $('screen').prepend(canvas);

  let marks: Mark[] = [];
  let duration = 0;
  const fps = settings.fps;

  player.onRender.subscribe(async () => {
    await stage.render(player.playback.currentScene, player.playback.previousScene);
  });

  const ready = new Promise<void>(res => {
    player.onRecalculated.subscribe(() => {
      const raw = ((globalThis as any).__marks ?? []) as Omit<Mark, 'frame'>[];
      if (raw.length >= marks.length) {
        marks = raw.map(m => ({...m, frame: Math.round(m.time * fps)}));
        // de-duplicate titles that occur at the same frame
        marks = marks.filter((m, i) => i === 0 || m.frame !== marks[i - 1].frame || m.key);
      }
      drawTicks();
      res();
    });
  });
  player.onDurationChanged.subscribe(d => {
    duration = d;
    ($('scrub') as HTMLInputElement).max = String(d);
    drawTicks();
  });
  await player.configure(settings);
  player.setVariables({theme});

  if (EXPORT) {
    await ready;
    (window as any).__export = async (th: string) => {
      await setTheme(th as any);
      const out: {title: string; caption: string; png: string; frame: number}[] = [];
      for (const m of marks.filter(m => m.key)) {
        const f = Math.min(m.frame + 12, duration);
        await seekAndWait(f);
        await stage.render(player.playback.currentScene, player.playback.previousScene);
        out.push({title: m.title, caption: m.caption, frame: m.frame, png: canvas.toDataURL('image/png'),
                  problems: layoutProblems(player.playback.currentScene as any, settings.size)});
      }
      return out;
    };
    (window as any).__ready = true;
    return;
  }

  // ------------------------------------------------------------ controls
  const scrub = $('scrub') as HTMLInputElement;
  const play = $('play');
  let playing = false;
  let want = -1; // frame of a seek still in flight, so repeated key presses chain

  const setPlaying = (p: boolean) => {
    if (p && player.onFrameChanged.current >= duration) player.requestSeek(0);
    playing = p;
    player.togglePlayback(p);
    play.classList.toggle('on', p);
  };
  player.onFrameChanged.subscribe(f => {
    if (f === want) want = -1;
    scrub.value = String(f);
    scrub.style.setProperty('--p', `${(100 * f) / Math.max(1, duration)}%`);
    const cur = [...marks].reverse().find(m => m.frame <= f);
    $('step').textContent = cur ? cur.title : '';
    $('time').textContent = `${(f / fps).toFixed(1)} s`;
    document.querySelectorAll<HTMLElement>('.fig').forEach(el => {
      el.classList.toggle('here', cur?.key === true && Number(el.dataset.frame) === cur.frame);
    });
    if (playing && f >= duration) setPlaying(false);
  });

  const stepTo = (dir: 1 | -1, keyOnly = false) => {
    const f = want >= 0 ? want : player.onFrameChanged.current;
    const list = marks.filter(m => !keyOnly || m.key);
    const target =
      dir > 0 ? list.find(m => m.frame > f + 1) : [...list].reverse().find(m => m.frame < f - 1);
    setPlaying(false);
    want = target ? target.frame : dir > 0 ? duration : 0;
    player.requestSeek(want);
  };

  play.onclick = () => setPlaying(!playing);
  $('prev').onclick = () => stepTo(-1);
  $('next').onclick = () => stepTo(1);
  $('prevKey').onclick = () => stepTo(-1, true);
  $('nextKey').onclick = () => stepTo(1, true);
  scrub.oninput = () => {
    setPlaying(false);
    player.requestSeek(Number(scrub.value));
  };
  ($('speed') as HTMLSelectElement).onchange = e =>
    player.setSpeed(Number((e.target as HTMLSelectElement).value));
  canvas.onclick = () => setPlaying(!playing);

  document.addEventListener('keydown', e => {
    if ((e.target as HTMLElement).tagName === 'SELECT') return;
    if (e.key === ' ') (e.preventDefault(), setPlaying(!playing));
    else if (e.key === 'ArrowRight') e.shiftKey ? stepTo(1, true) : stepTo(1);
    else if (e.key === 'ArrowLeft') e.shiftKey ? stepTo(-1, true) : stepTo(-1);
    else if (e.key === '.') (setPlaying(false), player.requestNextFrame());
    else if (e.key === ',') (setPlaying(false), player.requestPreviousFrame());
    else if (e.key === 't') setTheme(theme === 'dark' ? 'light' : 'dark');
  });
  document.querySelectorAll<HTMLButtonElement>('[data-theme]').forEach(b => {
    b.onclick = () => setTheme(b.dataset.theme as any);
  });

  function drawTicks() {
    const box = $('ticks');
    box.innerHTML = '';
    if (!duration) return;
    for (const m of marks) {
      const i = document.createElement('i');
      i.className = m.key ? 'key' : '';
      i.style.left = `${(100 * m.frame) / duration}%`;
      i.title = m.title;
      box.appendChild(i);
    }
  }

  async function setTheme(t: 'dark' | 'light') {
    theme = t;
    localStorage.setItem('anim-theme', t);
    document.documentElement.dataset.theme = t;
    document.querySelectorAll<HTMLButtonElement>('[data-theme]').forEach(b =>
      b.classList.toggle('on', b.dataset.theme === t),
    );
    const f = player.onFrameChanged.current;
    player.setVariables({theme: t});
    player.requestSeek(f);
    loadFigures();
  }

  async function loadFigures() {
    const grid = $('figs');
    try {
      const man = await (await fetch(`../output/${ID}/manifest.json`, {cache: 'no-store'})).json();
      grid.innerHTML = '';
      man.figures.forEach((fig: any, i: number) => {
        const el = document.createElement('figure');
        el.className = 'fig';
        el.dataset.frame = String(fig.frame);
        el.innerHTML = `<img src="../output/${ID}/${theme}/${fig.file}" alt="">
          <figcaption><b>${i + 1}</b><span class="t">${fig.title}</span><span class="c">${fig.caption}</span></figcaption>`;
        el.onclick = () => {
          setPlaying(false);
          player.requestSeek(fig.frame + 12);
          $('stage').scrollIntoView({behavior: 'smooth'});
        };
        grid.appendChild(el);
      });
      $('figsec').hidden = false;
    } catch {
      $('figsec').hidden = true;
    }
  }

  await ready;
  await setTheme(theme);
}

async function seekAndWaitImpl(player: Player, f: number) {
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

main();
