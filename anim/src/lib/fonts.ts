// Fonts are bundled into the project (inlined as data URLs by Vite), so the
// editor, the viewer and the exported images all render the same glyphs.
import main from 'katex/dist/fonts/KaTeX_Main-Regular.woff2';
import bold from 'katex/dist/fonts/KaTeX_Main-Bold.woff2';
import italic from 'katex/dist/fonts/KaTeX_Math-Italic.woff2';
import serif from '@fontsource/source-serif-4/files/source-serif-4-latin-400-normal.woff2';
import serifItalic from '@fontsource/source-serif-4/files/source-serif-4-latin-400-italic.woff2';
import serifBold from '@fontsource/source-serif-4/files/source-serif-4-latin-600-normal.woff2';
import mono from '@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2';
import monoBold from '@fontsource/jetbrains-mono/files/jetbrains-mono-latin-600-normal.woff2';

// SourceSerif: the site's body face (Source Serif 4); CMU: Computer Modern, for symbols it lacks.
const faces = [
  new FontFace('SourceSerif', `url(${serif})`),
  new FontFace('SourceSerif', `url(${serifItalic})`, {style: 'italic'}),
  new FontFace('SourceSerif', `url(${serifBold})`, {weight: '600'}),
  new FontFace('CMU', `url(${main})`),
  new FontFace('CMU', `url(${bold})`, {weight: '700'}),
  new FontFace('CMUI', `url(${italic})`, {style: 'normal'}),
  new FontFace('Mono', `url(${mono})`),
  new FontFace('Mono', `url(${monoBold})`, {weight: '600'}),
];

if (typeof document !== 'undefined') {
  for (const f of faces) {
    document.fonts.add(f);
    f.load();
  }
}

export const fontsReady = Promise.all(faces.map(f => f.loaded));
