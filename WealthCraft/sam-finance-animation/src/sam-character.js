import { stageMarkup, createSamSVG } from './sam-svg.js';
import { createSamRig, resetSam } from './sam-rig.js';
import { killTimeline } from './sam-geometry.js';

let counter = 0;
export function createSam(container, options = {}) {
  const uid = options.id || `sam-${++counter}`;
  container.innerHTML = stageMarkup(uid);
  const svg = container.querySelector('svg');
  svg.setAttribute('width', '100%');
  svg.setAttribute('height', '100%');
  const sam = createSamRig(svg);
  sam.uid = uid;
  sam.container = container;
  if (options.x !== undefined || options.y !== undefined || options.scale !== undefined) {
    sam.home = {
      x: options.x ?? sam.home.x,
      y: options.y ?? sam.home.y,
      sx: options.scale ?? sam.home.sx,
      sy: options.scale ?? sam.home.sy
    };
  }
  resetSam(sam, options);
  return sam;
}
export function destroySam(sam) {
  killTimeline(sam);
  sam?.container && (sam.container.innerHTML = '');
}
export { createSamSVG, createSamRig, resetSam };
