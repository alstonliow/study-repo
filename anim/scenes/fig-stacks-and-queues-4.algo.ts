// note-source: f40901d9
// Queue on a circular buffer: 12 slots, five items in slots 6..10, three enqueues (the free slot wraps) and a dequeue.
import {seqAlgorithm} from '../src/lib/families/seq-events.ts';

export const example = {start: [15, 6, 9, 8, 4], cap: 12, head: 6, script: 'enqueue 17, enqueue 3, enqueue 5, dequeue'};
export default seqAlgorithm('queue', example);
