// note-source: a2177ce4
// Deque on a circular buffer of 6 slots: push_front moves head back past slot 0.
import {seqAlgorithm} from '../src/lib/families/seq-events.ts';

export const example = {start: [] as (number | string)[], cap: 6, head: 0, script: 'push_back 5, push_back 8, push_front 3, pop_back, pop_front'};
export default seqAlgorithm('deque', example);
