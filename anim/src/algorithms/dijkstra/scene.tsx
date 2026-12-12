import {Txt, makeScene2D} from '@motion-canvas/2d';
import {all, waitFor} from '@motion-canvas/core';
import {FONT, useTheme} from '../../lib/theme';
import {GraphView, GraphSpec} from '../../lib/graph';
import {ArrayTable, Caption, CodePanel, QueueView} from '../../lib/panels';
import {fly, ring, roll, shake} from '../../lib/fx';
import {mark, resetMarks} from '../../lib/marks';

// ---------------------------------------------------------------- input
const S = 1.55;
const at = (x: number, y: number): [number, number] => [-900 + x * S, -335 + y * 1.5];
const SPEC: GraphSpec = {
  nodes: {
    s: at(60, 200),
    a: at(210, 80),
    b: at(210, 320),
    c: at(370, 80),
    d: at(370, 320),
    t: at(505, 200),
  },
  edges: [
    ['s', 'a', 4], ['s', 'b', 2], ['b', 'a', 1], ['a', 'c', 5], ['b', 'c', 10],
    ['b', 'd', 8], ['c', 'd', 1], ['c', 't', 6], ['d', 't', 3],
  ],
  tagBelow: ['b', 'd'],
};
const SRC = 's', DST = 't';

const PSEUDO = `\
for each v: d[v] ← ∞, π[v] ← nil
d[s] ← 0;  Q ← V              ▷ min-heap on d
while Q ≠ ∅
    u ← EXTRACT-MIN(Q)
    for each edge (u, v)
        if d[u] + w(u,v) < d[v]
            d[v] ← d[u] + w(u,v);  π[v] ← u
            DECREASE-KEY(Q, v)`;

const fmt = (x: number) => (x === Infinity ? '∞' : String(x));

// ---------------------------------------------------------------- scene
export default makeScene2D(function* (view) {
  const T = useTheme();
  resetMarks();
  view.fill(T.bg);

  const V = Object.keys(SPEC.nodes);
  const g = new GraphView(T, SPEC);
  const code = new CodePanel(T, PSEUDO, {position: [500, -278], width: 820, height: 330});
  const table = new ArrayTable(T, V, ['d', 'π'], {position: [500, 92], cellW: 100});
  const queue = new QueueView(T, {position: [130, 262]});
  const cap = new Caption(T, {position: [0, 440]});
  const title = (
    <Txt
      text="Dijkstra's algorithm"
      position={[-900, -470]}
      offset={[-1, 0]}
      fontFamily={FONT.serif}
      fontSize={52}
      fill={T.ink}
      opacity={0}
    />
  ) as Txt;
  view.add(title);
  view.add(g.root);
  view.add(code.root);
  view.add(table.root);
  view.add(queue.root);
  view.add(cap.root);
  const fx = g.fx;

  // ---- intro
  yield* all(title.opacity(1, 0.8), g.appear());
  yield* cap.say('Shortest paths from s, with non-negative edge weights.');
  yield* all(code.root.opacity(1, 0.6), table.root.opacity(1, 0.6), queue.root.opacity(1, 0.6));

  // ---- initialise
  const dist: Record<string, number> = {};
  const prev: Record<string, string | null> = {};
  const done = new Set<string>();
  V.forEach(v => ((dist[v] = Infinity), (prev[v] = null)));
  dist[SRC] = 0;

  mark('Set up');
  yield* all(code.focus(0, 1), cap.say('Every estimate starts at ∞; only the source is known: d[s] = 0.'));
  table.fillRow('π', '–');
  yield* all(g.showTags('∞'), ...V.map(v => table.set('d', v, '∞', undefined, false)));
  yield* all(g.setNode(SRC, 'frontier'), roll(g.tag(SRC), '0', T.frontier), ring(fx, g.pos(SRC), g.r, T.frontier));
  yield* all(table.set('d', SRC, '0', T.frontier), queue.update(V.map(v => [v, dist[v]])));
  mark('Initialize', {key: true, caption: 'd[s] = 0, every other d = ∞; all vertices in Q.'});
  yield* waitFor(1.2);

  // ---- main loop
  while (done.size < V.length) {
    const cand = V.filter(v => !done.has(v) && dist[v] < Infinity);
    if (!cand.length) break;
    const u = cand.reduce((a, b) => (dist[b] < dist[a] ? b : a));

    mark(`Extract ${u}`);
    yield* all(code.focus(2, 3), cap.say(`EXTRACT-MIN removes ${u}: it has the smallest key in Q, d[${u}] = ${dist[u]}.`));
    const from = queue.chipAt(u)!;
    done.add(u);
    yield* all(
      fly(fx, `${u}`, from, g.pos(u), {font: FONT.math, size: 34, color: T.current, toSize: 44}, 0.7),
      queue.update(V.filter(v => !done.has(v)).map(v => [v, dist[v]])),
    );
    yield* all(g.setNode(u, 'current'), g.pulse(u, T.current), g.focus(u));
    yield* cap.say(`d[${u}] = ${dist[u]} is now final: any other route to ${u} is at least as long.`);
    yield* waitFor(0.4);

    const updates: [string, number, number][] = [];
    for (const e of g.out(u)) {
      const v = e.v, w = Number(e.w.text());
      const nd = dist[u] + w, old = dist[v], better = nd < old;
      const before = g.edgeState(u, v);

      mark(`Relax ${u}→${v}`);
      yield* all(code.focus(4, 5), g.setEdge(u, v, 'active'), cap.say(`Relax ${u} → ${v}: is going through ${u} shorter?`));
      yield* g.travel(u, v);

      // the candidate sum appears beside the edge
      const mid = g.edgeMid(u, v, -66);
      const sum = (
        <Txt
          text={`${dist[u]} + ${w} = ${nd}`}
          position={mid}
          fontFamily={FONT.serif}
          fontSize={36}
          fill={T.frontier}
          opacity={0}
          shadowColor={T.bg}
          shadowBlur={12}
        />
      ) as Txt;
      fx.add(sum);
      yield* all(sum.opacity(1, 0.35), cap.say(`d[${u}] + w(${u},${v}) = ${nd}   ${better ? '<' : '≥'}   d[${v}] = ${fmt(old)}`));
      yield* waitFor(0.5);

      if (better) {
        dist[v] = nd;
        const oldParent = prev[v];
        prev[v] = u;
        updates.push([v, old, nd]);
        mark(`Update d[${v}]`);
        yield* all(code.focus(6, 7), sum.fill(T.update, 0.3));
        yield* all(
          fly(fx, String(nd), mid, g.tag(v).position(), {font: FONT.serif, size: 36, color: T.update, toSize: 38}, 0.7),
          sum.opacity(0, 0.5),
          oldParent ? g.setEdge(oldParent, v, 'idle') : undefined,
        );
        g.tag(v).text(String(nd));
        yield* all(
          g.setNode(v, 'frontier'),
          ring(fx, g.pos(v), g.r, T.update),
          g.setEdge(u, v, 'tree'),
          table.set('d', v, String(nd), T.ink),
          table.set('π', v, u, T.ink),
          queue.update(V.filter(x => !done.has(x)).map(x => [x, dist[x]])),
          cap.say(`Shorter: d[${v}] ← ${nd}, π[${v}] ← ${u}, and ${v} moves up in Q.`),
        );
      } else {
        yield* all(sum.fill(T.reject, 0.25), g.setEdge(u, v, 'reject', 0.25));
        yield* shake(sum);
        yield* all(sum.opacity(0, 0.4), g.setEdge(u, v, before === 'active' ? 'idle' : before), cap.say(`Not shorter: d[${v}] stays ${fmt(old)}.`));
      }
      sum.remove();
      yield* waitFor(0.35);
    }

    // u is finished: recap the edges that improved something this round
    yield* all(g.setNode(u, 'final'), table.color('d', u, T.final), g.unfocus(), code.clear());
    const recap = updates.map(([v]) => g.setEdge(u, v, 'active', 0.3));
    const said = updates.length
      ? `${u} done.  ` + updates.map(([v, o, n]) => `d[${v}]: ${fmt(o)} → ${n}`).join(',  ')
      : `${u} done.  No estimate changed.`;
    yield* all(...recap, cap.say(said));
    mark(`After ${u}`, {key: true, caption: said});
    yield* waitFor(1.1);
    yield* all(...updates.map(([v]) => g.setEdge(u, v, prev[v] === u ? 'tree' : 'idle', 0.3)));
  }

  // ---- result: the shortest-path tree and the s→t path
  const path: string[] = [];
  for (let v: string | null = DST; v; v = prev[v]) path.unshift(v);
  yield* all(code.focus(2), cap.say('Q is empty. The edges π[v] → v form the shortest-path tree.'));
  yield* waitFor(1);
  const keep = new Set<string>(path);
  for (let i = 1; i < path.length; i++) keep.add(path[i - 1] + path[i]);
  yield* g.only(keep);
  for (let i = 1; i < path.length; i++) {
    yield* g.travel(path[i - 1], path[i], T.current, 0.45);
    yield* g.setEdge(path[i - 1], path[i], 'path', 0.2);
  }
  const ws = path.slice(1).map((v, i) => Number(g.edge(path[i], v).w.text()));
  const said = `Shortest ${SRC} → ${DST}:  ${path.join(' → ')},   ${ws.join(' + ')} = ${dist[DST]}`;
  yield* all(cap.say(said), ring(fx, g.pos(DST), g.r, T.current));
  mark('Done', {key: true, caption: said});
  yield* waitFor(2.5);
});
