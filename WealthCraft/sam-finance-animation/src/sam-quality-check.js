import { SAM_SCENES, SCENE_DATA } from './sam-scenes.js';
import { PROP_TYPES } from './sam-props.js';
import { EXPRESSIONS } from './sam-expressions.js';
import { SAM_GROUPS, resetSam } from './sam-rig.js';

const result = (errors = [], warnings = []) => ({ valid: errors.length === 0, errors, warnings });

export function validateScene(scene) {
  const errors = [];
  if (!scene) return result(['Scene is missing.']);
  if (!/^SCENE_\d{3}$/.test(scene.id || '')) errors.push(`Invalid scene id: ${scene.id}`);
  if (!scene.name) errors.push(`${scene.id}: missing name`);
  if (!scene.category) errors.push(`${scene.id}: missing category`);
  if (typeof scene.create !== 'function') errors.push(`${scene.id}: create() is not a function`);
  if (scene.expression === 'confused') errors.push(`${scene.id}: confused expression is banned`);
  if (scene.expression && !EXPRESSIONS.includes(scene.expression)) errors.push(`${scene.id}: unknown expression ${scene.expression}`);
  for (const prop of scene.props || []) {
    if (!PROP_TYPES.includes(prop)) errors.push(`${scene.id}: unknown prop ${prop}`);
  }
  return result(errors);
}

export function validateSceneRegistry() {
  const errors = [];
  const ids = Object.keys(SAM_SCENES);
  if (ids.length !== 200) errors.push(`Expected 200 scenes, found ${ids.length}`);
  if (SCENE_DATA.length !== 200) errors.push(`Expected 200 scene definitions, found ${SCENE_DATA.length}`);
  const seen = new Set();
  for (let i = 1; i <= 200; i++) {
    const id = `SCENE_${String(i).padStart(3,'0')}`;
    if (!SAM_SCENES[id]) errors.push(`Missing ${id}`);
    if (seen.has(id)) errors.push(`Duplicate ${id}`);
    seen.add(id);
  }
  const names = new Set();
  for (const scene of Object.values(SAM_SCENES)) {
    errors.push(...validateScene(scene).errors);
    if (names.has(scene.name)) errors.push(`Duplicate scene name: ${scene.name}`);
    names.add(scene.name);
  }
  return { ...result(errors), implemented: ids.length, total: 200 };
}

export function validateSamGeometry(sam) {
  const errors = [], warnings = [];
  if (!sam?.svg) return result(['Sam SVG instance is missing.']);
  for (const name of SAM_GROUPS) {
    const el = name.endsWith('Hand') ? sam[name]?.group : name.endsWith('Eye') ? sam[name]?.group : sam[name];
    if (!el) errors.push(`Missing rig group: ${name}`);
  }
  const ids = [...sam.svg.querySelectorAll('[id]')].map(el => el.id);
  ids.filter((id, i) => ids.indexOf(id) !== i).forEach(id => errors.push(`Duplicate SVG id: ${id}`));
  sam.svg.querySelectorAll('*').forEach(el => {
    const transform = el.getAttribute('transform') || '';
    if (/NaN|undefined|Infinity/.test(transform)) errors.push(`Invalid transform on ${el.tagName}: ${transform}`);
  });
  for (const side of ['left','right']) {
    const hand = validateHandGeometry(sam[side + 'Hand']);
    errors.push(...hand.errors.map(e => `${side} hand: ${e}`));
  }
  if (sam.expression === 'confused') errors.push('Confused expression is banned.');
  return { ...result(errors, warnings), elementCount: sam.svg.querySelectorAll('*').length };
}

export function validateHandGeometry(hand) {
  const errors = [];
  if (!hand?.group || !hand?.front || !hand?.back || !hand?.propSlot) {
    return result(['Hand group/back/prop-slot/front layers are missing.']);
  }
  const fingers = hand.front.querySelectorAll('[data-finger]');
  if (fingers.length !== 5) errors.push(`Expected 5 fingers, found ${fingers.length}`);
  const names = [...fingers].map(f => f.dataset.finger).sort().join(',');
  if (names !== 'index,little,middle,ring,thumb') errors.push(`Unexpected digits: ${names}`);
  fingers.forEach(finger => {
    const joints = finger.querySelectorAll('[data-joint]');
    if (joints.length < 2) errors.push(`${finger.dataset.finger} has fewer than 2 joint groups`);
    joints.forEach(joint => {
      if (!joint._sam) errors.push(`${finger.dataset.finger} joint has no pivot state`);
    });
  });
  return result(errors);
}

export function validatePropAttachment(sam, prop) {
  const errors = [];
  if (!prop) return result(['Prop is missing.']);
  if (!sam.svg.contains(prop)) errors.push('Prop is not inside the Sam stage SVG.');
  if (prop.dataset.gripped) {
    const side = prop.dataset.gripped;
    if (prop.parentNode !== sam[side + 'Hand'].propSlot) {
      errors.push(`Gripped prop is not in the ${side} hand prop slot.`);
    }
    if (!['grip','pinch'].includes(sam[side + 'Hand'].group.dataset.handType)) {
      errors.push(`${side} hand is not in grip pose while holding a prop.`);
    }
  }
  if (!prop._sam || ![prop._sam.x, prop._sam.y, prop._sam.sx, prop._sam.sy].every(Number.isFinite)) {
    errors.push('Prop transform state is invalid.');
  }
  return result(errors);
}

export function validateSceneBounds(scene, sam) {
  const errors = [], warnings = [];
  if (!sam?.root?._sam) return result(['Sam root state is missing.']);
  const { x, y, sx } = sam.root._sam;
  if (![x, y, sx].every(Number.isFinite)) errors.push(`${scene?.id}: root transform is not finite`);
  // Peeking/exit scenes intentionally leave the stage; flag only absurd values.
  if (Math.abs(x) > 1300 || Math.abs(y) > 1500) errors.push(`${scene?.id}: Sam is far outside the stage (${x},${y})`);
  if (sx === 0) errors.push(`${scene?.id}: Sam scale is zero`);
  return result(errors, warnings);
}

export function validateAllScenes(sam, options = {}) {
  const registry = validateSceneRegistry();
  const errors = [...registry.errors];
  const tested = [];
  for (const def of SCENE_DATA) {
    try {
      const tl = SAM_SCENES[def.id].create(sam);
      if (!tl || typeof tl.seek !== 'function') throw new Error('create() did not return a GSAP timeline');
      tl.seek(Math.min(0.65, tl.duration() * 0.4));
      const geo = validateSamGeometry(sam);
      errors.push(...geo.errors.map(e => `${def.id}: ${e}`));
      errors.push(...validateSceneBounds(def, sam).errors);
      for (const prop of sam.props) {
        errors.push(...validatePropAttachment(sam, prop).errors.map(e => `${def.id}: ${e}`));
      }
      tl.seek(tl.duration());
      tl.kill();
      resetSam(sam);
      const after = validateSamGeometry(sam);
      errors.push(...after.errors.map(e => `${def.id} after reset: ${e}`));
      tested.push(def.id);
    } catch (err) {
      errors.push(`${def.id}: ${err.message}`);
      try { resetSam(sam); } catch {}
    }
  }
  return {
    valid: errors.length === 0,
    implemented: registry.implemented,
    tested: tested.length,
    total: 200,
    errors,
    warnings: []
  };
}
