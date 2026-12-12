# Algorithm animations

Motion Canvas scenes for the algorithm notes, one project per algorithm, each in
a day and a night theme. A scene produces both outputs from one script: the
animation (played in `viewer/`) and the static key frames (`output/<algo>/`).

```
src/lib/theme.ts     palettes (dark/light) by role; fonts
src/lib/graph.tsx    GraphView: nodes, weighted edges, states, travel pulse, focus
src/lib/panels.tsx   CodePanel (pseudocode + line focus), ArrayTable, QueueView, Caption
src/lib/fx.tsx       roll (value change), fly (value moves), ring, shake
src/lib/marks.ts     mark(title, {key, caption}): steps for the viewer, key frames for figures
src/algorithms/<a>.ts + <a>/scene.tsx   one algorithm
viewer/              player page: steps, scrubber ticks, speed, day/night, figures
scripts/export.mjs   renders key frames (both themes) to output/<a>/ + manifest.json
```

```
npm install
npm run dev              # Motion Canvas editor
npm run build            # project bundle + viewer
npm run export -- dijkstra
npm run serve            # http://127.0.0.1:5180/viewer/index.html?a=dijkstra
```

Viewer keys: Space play/pause, ←/→ step, Shift+←/→ key frame, `,`/`.` one frame, `t` theme.
