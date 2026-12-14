// Picture in picture (meta/SPEC.md §18.5). Where the browser has Document
// Picture-in-Picture (Chrome, Edge), the whole stage (canvas, pseudocode and
// controls) moves into the floating window and back when it closes; the page
// keeps a placeholder of the same size. Elsewhere (Safari) the canvas is
// streamed into a video that goes picture-in-picture: the whole frame, its own
// pseudocode column included, without controls. Firefox has neither, and the
// button is not shown.
import {TOKENS} from '../lib/tokens.gen.ts';
import type {Engine, Theme} from './engine.ts';

const dpip = () => (globalThis as any).documentPictureInPicture as {requestWindow(o: object): Promise<Window>; window: Window | null} | undefined;
const videoPip = () =>
  typeof document !== 'undefined' && (document as any).pictureInPictureEnabled && 'captureStream' in HTMLCanvasElement.prototype;

export const pipSupport = () => !!dpip() || !!videoPip();

let video: HTMLVideoElement | null = null;

export async function pip(root: HTMLElement, stage: HTMLElement, E: Engine, pause: () => void, onKey: (e: KeyboardEvent) => void) {
  const D = dpip();
  if (D) {
    if (D.window) return D.window.close();
    const w = await D.requestWindow({width: Math.min(1100, screen.availWidth - 40), height: 640});
    const doc = w.document;
    for (const s of [...document.styleSheets]) {
      try {
        const st = doc.createElement('style');
        st.textContent = [...s.cssRules].map(r => r.cssText).join('\n');
        doc.head.append(st);
      } catch {
        if (s.href) {
          const l = doc.createElement('link');
          l.rel = 'stylesheet';
          l.href = s.href;
          doc.head.append(l);
        }
      }
    }
    const shell = doc.createElement('div');
    shell.className = `${root.className} anim-in-pip`;
    shell.tabIndex = 0;
    const paint = () => {
      const t = (root.dataset.theme as Theme) || 'light';
      shell.dataset.theme = t;
      for (const [k, v] of Object.entries(TOKENS[t])) doc.documentElement.style.setProperty(`--anim-${k}`, v);
    };
    paint();
    const watch = new MutationObserver(paint);
    watch.observe(root, {attributes: true, attributeFilter: ['data-theme']});
    const hold = document.createElement('button');
    hold.type = 'button';
    hold.className = 'anim-pip-hold';
    hold.setAttribute('aria-label', 'Back from picture in picture');
    hold.style.height = `${stage.offsetHeight}px`;
    hold.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="s" d="M3.5 5.5h17v13h-17zM12.5 11.5h6v5h-6z"/></svg>';
    hold.onclick = () => w.close();
    stage.replaceWith(hold);
    shell.append(stage);
    doc.body.className = 'anim-pip-body';
    doc.body.append(shell);
    root.classList.add('anim-pip');
    doc.addEventListener('keydown', e => {
      if (!stage.contains(e.target as Node)) onKey(e);
    });
    shell.focus();
    w.addEventListener('pagehide', () => {
      watch.disconnect();
      hold.replaceWith(stage);
      root.classList.remove('anim-pip');
    });
    return;
  }
  if (!videoPip()) return;
  if (document.pictureInPictureElement) return void document.exitPictureInPicture();
  if (!video) {
    video = document.createElement('video');
    video.className = 'anim-pip-video';
    video.muted = true;
    video.playsInline = true;
    video.setAttribute('aria-hidden', 'true');
    root.append(video);
    video.addEventListener('leavepictureinpicture', () => root.classList.remove('anim-pip'));
    // the video's own play and pause drive the animation
    video.addEventListener('pause', () => document.pictureInPictureElement === video && pause());
  }
  video.srcObject = E.canvas.captureStream(60);
  await video.play();
  await E.render();
  await video.requestPictureInPicture();
  root.classList.add('anim-pip');
}
