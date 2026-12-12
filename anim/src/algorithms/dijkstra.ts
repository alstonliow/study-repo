import {makeProject} from '@motion-canvas/core';
import scene from './dijkstra/scene?scene';

export default makeProject({
  scenes: [scene],
  variables: {theme: 'dark'},
});
