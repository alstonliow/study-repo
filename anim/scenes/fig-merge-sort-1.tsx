// Merge sort on the array of exm-merge-eight-items (notes/cs/sorting/merge-sort).
import {makeScene2D} from '@motion-canvas/2d';
import {mergeSortScene} from '../src/lib/scenes/msort';

export default makeScene2D(function* (view) {
  yield* mergeSortScene(view);
});
