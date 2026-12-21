// note-source: 0defa40a
// Block-cut tree (notes/cs/graph-algorithms/block-cut-trees): input and events.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {ringLayout} from '../src/lib/input.ts';
import type {GraphEvent, WeightedGraph} from '../src/lib/families/graph-events.ts';
import {blocksReference, lowlinkReference, lowlinkRun, randomConnected, type LowlinkResult} from '../src/lib/families/lowlink-events.ts';

/** The graph of exm-bct-1: triangles 123 and 345 share the vertex 3; the search starts at 1. */
export const example: WeightedGraph = {
  nodes: ['1', '2', '3', '4', '5'],
  edges: [['1', '2', 1], ['2', '3', 1], ['3', '1', 1], ['3', '4', 1], ['4', '5', 1], ['5', '3', 1]],
  source: '1',
};

const key = (bs: string[][]) => JSON.stringify(bs.map(b => b.join(',')).sort());

export default defineAlgorithm<WeightedGraph, GraphEvent, LowlinkResult>({
  example,
  run: g => lowlinkRun(g, {blocks: true}),
  // the edge-stack search of Hopcroft and Tarjan, and the cut vertices by deleting each vertex
  reference: g => ({tin: {}, low: {}, bridges: [], cuts: lowlinkReference(g).cuts, blocks: blocksReference(g)}),
  agree: (got, want) => key(got.blocks) === key(want.blocks) && JSON.stringify([...got.cuts].sort()) === JSON.stringify(want.cuts),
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
