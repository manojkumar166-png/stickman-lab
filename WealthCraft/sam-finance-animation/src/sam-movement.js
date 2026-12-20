// Natural locomotion and entrances. Walk stride, root travel and step count
// are matched so stance feet travel backwards at body speed (no skating).
import { makeTimeline, tweenState, fromToState, setState } from './sam-geometry.js';
import { applyPose, armTo } from './sam-poses.js';
import { samBlink, samGlance } from './sam-expressions.js';
import { setHand } from './sam-hands.js';

export function samWalk(sam, options = {}) {
  const dir = options.direction === 'left' ? -1 : 1;
  const steps = options.steps || 4;
  const duration = options.duration || 2.2;
  const distance = options.distance ?? steps * 112;
  const swing = options.swing || 11;
  const tl = makeTimeline(options);
  const startX = options.fromX ?? (sam.home.x - dir * distance / 2);
  const startY = options.y ?? sam.home.y;
  tl.call(() => { setHand(sam,'left','relaxed'); setHand(sam,'right','relaxed'); }, null, 0);
  fromToState(tl, sam.root, { x: startX, y: startY, opacity: 1 },
    { x: startX + dir * distance, y: startY }, 0, duration, 'none');
  tweenState(tl, sam.torso, { r: dir * 2.5 }, 0, duration * 0.25);
  const step = duration / steps;
  for (let i = 0; i <= steps; i++) {
    const at = i * step;
    const phase = i % 2 === 0 ? 1 : -1; // left leg forward on even contacts
    const d = Math.min(step, duration - at);
    if (d <= 0) break;
    // Contact -> passing -> next contact, with knee bend on the swinging leg.
    tweenState(tl, sam.leftThigh, { r: -dir * swing * phase }, at, d, 'sine.inOut');
    tweenState(tl, sam.rightThigh, { r: dir * swing * phase }, at, d, 'sine.inOut');
    tweenState(tl, sam.leftShin, { r: dir * (phase > 0 ? 4 : 17) }, at, d * 0.55, 'sine.out');
    tweenState(tl, sam.leftShin, { r: dir * 3 }, at + d * 0.55, d * 0.45, 'sine.in');
    tweenState(tl, sam.rightShin, { r: dir * (phase > 0 ? 17 : 4) }, at, d * 0.55, 'sine.out');
    tweenState(tl, sam.rightShin, { r: dir * 3 }, at + d * 0.55, d * 0.45, 'sine.in');
    tweenState(tl, sam.leftFoot, { r: dir * swing * phase * 0.35 }, at, d, 'sine.inOut');
    tweenState(tl, sam.rightFoot, { r: -dir * swing * phase * 0.35 }, at, d, 'sine.inOut');
    // Opposite arm swing.
    tweenState(tl, sam.leftUpperArm, { r: dir * 8 * phase }, at, d, 'sine.inOut');
    tweenState(tl, sam.rightUpperArm, { r: -dir * 8 * phase }, at, d, 'sine.inOut');
    tweenState(tl, sam.leftForearm, { r: 8 }, at, d, 'sine.inOut');
    tweenState(tl, sam.rightForearm, { r: -8 }, at, d, 'sine.inOut');
    tweenState(tl, sam.leftHand.group, { r: -168 }, at, d);
    tweenState(tl, sam.rightHand.group, { r: 168 }, at, d);
    // Two small bobs per full stride, lowest at foot contact.
    tweenState(tl, sam.root, { y: startY - 9 }, at, d * 0.5, 'sine.out');
    tweenState(tl, sam.root, { y: startY }, at + d * 0.5, d * 0.5, 'sine.in');
    tweenState(tl, sam.head, { r: dir * 1.6 * phase }, at, d, 'sine.inOut');
  }
  const end = duration;
  tweenState(tl, sam.leftThigh, { r: 0 }, end, 0.22);
  tweenState(tl, sam.rightThigh, { r: 0 }, end, 0.22);
  tweenState(tl, sam.leftShin, { r: 0 }, end, 0.22);
  tweenState(tl, sam.rightShin, { r: 0 }, end, 0.22);
  tweenState(tl, sam.torso, { r: 0 }, end, 0.25);
  tweenState(tl, sam.head, { r: 0 }, end, 0.25);
  return tl;
}

export function samRun(sam, options = {}) {
  const tl = samWalk(sam, { steps: 6, duration: 1.55, swing: 25, distance: 720, ...options });
  tweenState(tl, sam.torso, { r: (options.direction === 'left' ? -1 : 1) * 8 }, 0, 0.3);
  armTo(tl, sam, 'left', { upper: -42, fore: -78, hand: 160, handType: 'fist' }, 0, 0.25);
  armTo(tl, sam, 'right', { upper: -42, fore: -78, hand: 160, handType: 'fist' }, 0, 0.25);
  return tl;
}

const PEEK = {
  left:          { from: [-470, 360], to: [-92, 360], head: 7 },
  right:         { from: [1010, 360], to: [758, 360], head: -7 },
  top:           { from: [340, -520], to: [340, -118], head: -4 },
  bottom:        { from: [340, 1130], to: [340, 742], head: 4 },
  'top-left':    { from: [-470, -560], to: [-150, -255], head: 8 },
  'top-right':   { from: [1010, -560], to: [830, -255], head: -8 },
  'bottom-left': { from: [-470, 1130], to: [-150, 742], head: 8 },
  'bottom-right':{ from: [1010, 1130], to: [830, 742], head: -8 },
  behind:        { from: [-260, 340], to: [225, 340], head: 6 }
};
export function samPeek(sam, edge = 'left', options = {}) {
  const p = PEEK[edge] || PEEK.left;
  const to = options.to || p.to;
  const from = options.from || p.from;
  const duration = options.duration || 0.72;
  const tl = makeTimeline(options);
  fromToState(tl, sam.root, { x: from[0], y: from[1], opacity: 1, r: 0 },
    { x: to[0], y: to[1] }, 0, duration, 'power3.out');
  // Slight overshoot settle and head tilt toward the explanation.
  tweenState(tl, sam.root, { x: to[0] + (edge.includes('right') ? -10 : 10) }, duration, 0.16, 'sine.out');
  tweenState(tl, sam.root, { x: to[0] }, duration + 0.16, 0.2, 'sine.inOut');
  tweenState(tl, sam.head, { r: options.headTilt ?? p.head }, duration * 0.55, 0.32, 'power2.out');
  tl.add(samGlance(sam, edge.includes('right') ? 'left' : 'right', { duration: 0.25 }), duration * 0.6);
  tl.add(samBlink(sam), duration + 0.28);
  if (options.wave !== false) {
    const side = edge.includes('right') ? 'left' : 'right';
    armTo(tl, sam, side, { upper: -112, fore: -42, hand: 176, handType: 'wave' }, duration * 0.7, 0.42, 'back.out(1.5)');
    tweenState(tl, sam[side + 'Hand'].group, { r: (side === 'left' ? -1 : 1) * 158 }, duration + 0.18, 0.16, 'sine.inOut');
    tweenState(tl, sam[side + 'Hand'].group, { r: (side === 'left' ? -1 : 1) * 188 }, duration + 0.34, 0.16, 'sine.inOut');
    tweenState(tl, sam[side + 'Hand'].group, { r: (side === 'left' ? -1 : 1) * 176 }, duration + 0.5, 0.16, 'sine.inOut');
  }
  return tl;
}

export function samEnter(sam, direction = 'left', options = {}) {
  if (direction === 'walk-left' || direction === 'walk-right') {
    return samWalk(sam, { direction: direction.endsWith('left') ? 'left' : 'right', ...options });
  }
  const tl = makeTimeline(options);
  const home = [options.x ?? sam.home.x, options.y ?? sam.home.y];
  const from = {
    left: [-470, home[1]], right: [1010, home[1]], top: [home[0], -560],
    bottom: [home[0], 1120], drop: [home[0], -560], rise: [home[0], 1120],
    slide: [-470, home[1]]
  }[direction] || [-470, home[1]];
  fromToState(tl, sam.root, { x: from[0], y: from[1], opacity: 1 },
    { x: home[0], y: home[1] }, 0, options.duration || 0.8,
    direction === 'drop' ? 'bounce.out' : 'power3.out');
  tl.add(samBlink(sam), (options.duration || 0.8) + 0.1);
  return tl;
}
export function samExit(sam, direction = 'right', options = {}) {
  if (direction.startsWith('walk')) {
    return samWalk(sam, { direction: direction.endsWith('left') ? 'left' : 'right',
      fromX: sam.home.x, distance: 760, steps: 5, duration: options.duration || 1.9, ...options });
  }
  const tl = makeTimeline(options);
  const to = {
    left: [-470, sam.home.y], right: [1010, sam.home.y], top: [sam.home.x, -560],
    bottom: [sam.home.x, 1120], slide: [1010, sam.home.y]
  }[direction] || [1010, sam.home.y];
  tweenState(tl, sam.root, { x: to[0], y: to[1] }, 0, options.duration || 0.75, 'power2.in');
  return tl;
}

export function samSit(sam, options = {}) {
  const tl = makeTimeline(options);
  const d = options.duration || 0.55;
  tweenState(tl, sam.root, { y: (options.y ?? sam.home.y) + 74 }, 0, d, 'power2.inOut');
  applyPose(tl, sam, 'sit', { at: 0, duration: d });
  return tl;
}
export function samStand(sam, options = {}) {
  const tl = makeTimeline(options);
  const d = options.duration || 0.55;
  tweenState(tl, sam.root, { y: options.y ?? sam.home.y }, 0, d, 'power2.inOut');
  applyPose(tl, sam, 'neutral', { at: 0, duration: d });
  for (const side of ['left','right']) {
    tweenState(tl, sam[side+'Thigh'], { r: 0 }, 0, d);
    tweenState(tl, sam[side+'Shin'], { r: 0 }, 0, d);
    tweenState(tl, sam[side+'Foot'], { r: 0 }, 0, d);
  }
  return tl;
}

export function samClimb(sam, options = {}) {
  const tl = makeTimeline(options);
  const duration = options.duration || 2.0;
  const fromX = options.fromX ?? 120, fromY = options.fromY ?? 430;
  fromToState(tl, sam.root, { x: fromX, y: fromY, opacity: 1 },
    { x: fromX + (options.distanceX ?? 330), y: fromY - (options.rise ?? 250) },
    0, duration, 'sine.inOut');
  const steps = options.steps || 4, step = duration / steps;
  for (let i = 0; i < steps; i++) {
    const at = i * step, phase = i % 2 ? -1 : 1;
    tweenState(tl, sam.leftThigh, { r: -26 * phase }, at, step, 'sine.inOut');
    tweenState(tl, sam.rightThigh, { r: 26 * phase }, at, step, 'sine.inOut');
    tweenState(tl, sam.leftShin, { r: phase > 0 ? 34 : 8 }, at, step, 'sine.inOut');
    tweenState(tl, sam.rightShin, { r: phase > 0 ? 8 : 34 }, at, step, 'sine.inOut');
    tweenState(tl, sam.leftUpperArm, { r: 15 * phase }, at, step, 'sine.inOut');
    tweenState(tl, sam.rightUpperArm, { r: -15 * phase }, at, step, 'sine.inOut');
  }
  applyPose(tl, sam, 'celebrate', { at: duration, duration: 0.4 });
  return tl;
}

export function samDrive(sam, options = {}) {
  const tl = makeTimeline(options);
  const duration = options.duration || 1.8;
  tweenState(tl, sam.root, { y: (options.y ?? sam.home.y) + 64 }, 0, 0.4);
  applyPose(tl, sam, 'drive', { at: 0, duration: 0.45 });
  for (let i = 0; i < 4; i++) {
    const at = 0.5 + i * (duration / 4);
    tweenState(tl, sam.leftUpperArm, { r: 58 + (i % 2 ? 7 : -7) }, at, duration / 4, 'sine.inOut');
    tweenState(tl, sam.rightUpperArm, { r: -58 + (i % 2 ? 7 : -7) }, at, duration / 4, 'sine.inOut');
    tweenState(tl, sam.head, { r: i % 2 ? 3 : -3 }, at, duration / 4, 'sine.inOut');
  }
  return tl;
}
export { setState };
