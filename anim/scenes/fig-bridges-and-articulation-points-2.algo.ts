// note-source: 1023fae6
// Bridges and articulation points by low-links (notes/cs/graph-algorithms/bridges-and-articulation-points): input and events.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {ringLayout} from '../src/lib/input.ts';
import type {GraphEvent, WeightedGraph} from '../src/lib/families/graph-events.ts';
import {lowlinkReference, lowlinkRun, randomConnected, type LowlinkResult} from '../src/lib/families/lowlink-events.ts';

/** The graph of exm-bridges-1: triangles 123 and 456 joined by the edge 34; the search starts at 1. */
export const example: WeightedGraph = {
  nodes: ['1', '2', '3', '4', '5', '6'],
  edges: [['1', '2', 1], ['2', '3', 1], ['3', '1', 1], ['3', '4', 1], ['4', '5', 1], ['5', '6', 1], ['6', '4', 1]],
  source: '1',
};

const sorted = (xs: string[]) => [...xs].sort();

export default defineAlgorithm<WeightedGraph, GraphEvent, LowlinkResult>({
  example,
  run: lowlinkRun,
  // the definition: delete each edge and each vertex in turn and test connectivity
  reference: g => ({tin: {}, low: {}, blocks: [], ...lowlinkReference(g)}),
  agree: (got, want) =>
    JSON.stringify(sorted(got.bridges)) === JSON.stringify(want.bridges) && JSON.stringify(sorted(got.cuts)) === JSON.stringify(want.cuts),
  random: randomConnected,
  input: {
    schema: {kind: 'graph', directed: false, weights: {min: 1, max: 1, int: true}, maxNodes: 8, source: true},
    check: g => {
      const seen = new Set<string>();
      return g.edges.flatMap(([u, v]) => {
        const k = [u, v].sort().join('-');
        return seen.has(k) ? [`the edge ${u}–${v} is given twice`] : (seen.add(k), []);
      });
    },
    layout: ringLayout,
  },
});
