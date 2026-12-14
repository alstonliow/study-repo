// Insert 7 in the skip list of fig-skip-lists-1, with the coins heads, heads, tails.
import {makeScene2D} from '@motion-canvas/2d';
import {FS} from '../src/lib/theme';
import {pointerScene} from '../src/lib/scenes/pointer';
import algorithm, {example} from './fig-skip-lists-3.algo.ts';

export default makeScene2D(function* (view) {
  yield* pointerScene(view, {
    algorithm, input: example, vars: ['x', 'i'], trail: true, coin: true, view: {keyW: 72, keyH: 56, fontSize: FS.body, tagX: -28},
    intro: 'To insert 7, search for it and remember where the search left each list. Then splice 7 in, going up while a coin shows heads.',
    beats: () => {
      let level = 0;
      return {
        lines: {
          build: '^Input', op: '^Input', var: e => (e.name === 'x' ? '^Input' : e.value === 0 ? 'splice $x$ into $L_0$' : '$i\\gets i+1$'),
          visit: 'search for', test: 'search for', follow: 'search for',
          shape: e => (e.how === 'tag' ? 'search for' : level === 0 ? 'splice $x$ into $L_0$' : 'splice $x$ into $L_i$ after'),
          coin: 'while a fair coin',
          done: 'while a fair coin',
        },
        say: {
          op: () => 'insert(7).',
          var: e => (e.name === 'x' ? 'x = 7.' : `i = ${e.value}.`),
          visit: () => 'The search starts at the top sentinel.',
          shape: e => {
            if (e.how === 'tag') return `The walk leaves list L${String(e.shape.nodes[e.at!].tagUp).slice(1)} here: this node is ${e.shape.nodes[e.at!].tagUp}.`;
            if (e.how === 'make') return `A new node 7 for list L${level}; the nodes to its right make room.`;
            if (e.how === 'link') return `7 points at the node after it${level ? ' and down to its copy' : ''}.`;
            if (e.how === 'swing') return `p${level} now points at 7 instead.`;
            return `7 is in L${level}.`;
          },
          coin: e => (e.heads ? 'Heads: 7 goes up one more list.' : 'Tails: stop.'),
          done: () => 'The tower of 7 is three nodes high.',
        },
        slow: {shape: e => e.how === 'tag' ? e.at === '6@0' : e.how === 'move' && level < 2, coin: () => false},
        key: {
          shape: e => {
            if (e.how === 'tag' && e.at === '6@0') return 'The search is over: p3, p2, p1 and p0 are all 6.';
            if (e.how === 'move') {
              const l = level++;
              return l === 0 ? '7 is spliced into L0, between 6 and 8.' : l === 1 ? 'Heads: 7 is also in L1, after p1 = 6 and pointing down.' : null;
            }
            return null;
          },
          coin: e => (e.heads ? null : 'Tails after two heads: 7 stays at three lists, L0, L1 and L2.'),
          done: () => 'Each splice changed O(1) pointers; the search cost dominates.',
        },
      };
    },
  });
});
