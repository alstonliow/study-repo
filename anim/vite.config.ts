import {defineConfig} from 'vite';
import mc from '@motion-canvas/vite-plugin';
import ff from '@motion-canvas/ffmpeg';
const motionCanvas = ((mc as any).default ?? mc) as typeof mc;
const ffmpeg = ((ff as any).default ?? ff) as typeof ff;

// Every algorithm is one Motion Canvas project in src/algorithms/<name>.ts.
export default defineConfig({
  plugins: [motionCanvas({project: ['./src/algorithms/dijkstra.ts']}), ffmpeg()],
  build: {
    assetsInlineLimit: 1e7,
    rollupOptions: {output: {entryFileNames: '[name].js'}},
  },
});
