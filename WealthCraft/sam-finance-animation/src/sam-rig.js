import { JOINTS, initTransform, setState, killTimeline } from './sam-geometry.js';
import { setHand } from './sam-hands.js';
import { setExpression } from './sam-expressions.js';

export const SAM_GROUPS = Object.freeze([
  'root','shadow','torso','neck','head','hair','eyebrows','mouth','cheeks',
  'leftEye','rightEye','leftUpperArm','leftForearm','leftHand',
  'rightUpperArm','rightForearm','rightHand','leftThigh','leftShin','leftFoot',
  'rightThigh','rightShin','rightFoot','propBack','propFront','effects'
]);

const parse = el => {
  const m = /translate\(([-\d.]+)[ ,]([-\d.]+)\)(?: rotate\(([-\d.]+)\))?(?: scale\(([-\d.]+)[ ,]([-\d.]+)\))?/
    .exec(el.getAttribute('transform') || '');
  return m ? { x:+m[1], y:+m[2], r:+(m[3]||0), sx:+(m[4]||1), sy:+(m[5]||1) } : { x:0,y:0,r:0,sx:1,sy:1 };
};

export function createSamRig(svg) {
  const get = name => svg.querySelector(`[data-part="${name}"]`);
  const sam = { svg, activeTimeline: null, idleTimeline: null, props: [], expression: 'smiling', pivots: JOINTS };
  for (const name of SAM_GROUPS) sam[name] = get(name);
  // Hydrate every joint group with its exact pivot state.
  for (const name of SAM_GROUPS) {
    const el = sam[name];
    if (el && el.hasAttribute('transform')) {
      const p = parse(el);
      initTransform(el, p.x, p.y, { r: p.r, sx: p.sx, sy: p.sy });
    }
  }
  for (const side of ['left','right']) {
    const group = sam[side + 'Hand'];
    sam[side + 'Hand'] = {
      group,
      back: group.querySelector('[data-hand-layer="back"]'),
      propSlot: group.querySelector('[data-hand-layer="prop"]'),
      front: group.querySelector('[data-hand-layer="front"]')
    };
    const eye = sam[side + 'Eye'];
    sam[side + 'Eye'] = {
      group: eye,
      white: eye.querySelector('[data-eye="white"]'),
      pupil: eye.querySelector('[data-eye="pupil"]'),
      pupilShape: eye.querySelector('[data-eye="pupilShape"]'),
      lid: eye.querySelector('[data-eye="lid"]'),
      basePupil: [0,0], lidRest: 0.05
    };
    initTransform(sam[side + 'Eye'].pupil, 0, 0);
    initTransform(sam[side + 'Eye'].lid, 0, -12, { sy: 0.05 });
  }
  sam.brows = sam.eyebrows;
  sam.home = { x: sam.root._sam.x, y: sam.root._sam.y, sx: sam.root._sam.sx, sy: sam.root._sam.sy };
  return sam;
}

export function resetSam(sam, options = {}) {
  killTimeline(sam);
  // Remove scene props (held props live inside hand prop slots).
  for (const prop of sam.props.splice(0)) prop.remove();
  sam.propBack.innerHTML = '';
  sam.propFront.innerHTML = '';
  sam.effects.innerHTML = '';
  for (const side of ['left','right']) sam[side + 'Hand'].propSlot.innerHTML = '';

  setState(sam.root, { x: sam.home.x, y: sam.home.y, r: 0, sx: sam.home.sx, sy: sam.home.sy, opacity: 1 });
  setState(sam.torso, { r: 0 });
  setState(sam.head, { r: 0 });
  for (const side of ['left','right']) {
    const s = side === 'left' ? -1 : 1;
    setState(sam[side + 'UpperArm'], { r: 4 * s });
    setState(sam[side + 'Forearm'], { r: -6 * s });
    setState(sam[side + 'Hand'].group, { r: 168 * s });
    setState(sam[side + 'Thigh'], { r: 0 });
    setState(sam[side + 'Shin'], { r: 0 });
    setState(sam[side + 'Foot'], { r: 0 });
    setHand(sam, side, 'relaxed');
  }
  setExpression(sam, options.expression || 'smiling');
  sam.currentScene = null;
  return sam;
}
export { setExpression };
