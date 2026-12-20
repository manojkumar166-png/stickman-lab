// Reusable gesture/reaction timelines plus prop staging helpers.
import { makeTimeline, tweenState, fromToState, svgElement, initTransform } from './sam-geometry.js';
import { applyPose, armTo } from './sam-poses.js';
import { setExpression, samBlink, samGlance } from './sam-expressions.js';
import { createProp } from './sam-props.js';

export function addProp(sam, type, options = {}) {
  const prop = createProp(type, options);
  const layer = options.layer === 'front' ? sam.propFront : sam.propBack;
  layer.appendChild(prop);
  sam.props.push(prop);
  return prop;
}
export function propIn(tl, prop, options = {}) {
  const at = options.at ?? 0.12, d = options.duration || 0.5;
  const { x, y, sx } = prop._base || prop._sam;
  const style = options.style || 'rise';
  const from = {
    rise: { x, y: y + 90, sx: sx * 0.72, sy: sx * 0.72, opacity: 0 },
    pop: { x, y, sx: sx * 0.25, sy: sx * 0.25, opacity: 0 },
    slide: { x: x + 240, y, sx, sy: sx, opacity: 0 },
    drop: { x, y: y - 220, sx, sy: sx, opacity: 0 },
    fade: { x, y, sx, sy: sx, opacity: 0 }
  }[style] || { x, y: y + 90, sx: sx * 0.72, sy: sx * 0.72, opacity: 0 };
  fromToState(tl, prop, from, { x, y, sx, sy: sx, opacity: 1 }, at, d,
    style === 'drop' ? 'bounce.out' : 'back.out(1.55)');
  return tl;
}
export function propMotion(tl, prop, motion, options = {}) {
  if (!prop || !motion) return tl;
  const at = options.at ?? 0.85;
  const { x, y, sx } = prop._base || prop._sam;
  if (motion === 'float') {
    tweenState(tl, prop, { y: y - 18 }, at, 0.65, 'sine.inOut');
    tweenState(tl, prop, { y }, at + 0.65, 0.65, 'sine.inOut');
  } else if (motion === 'shake') {
    for (let i = 0; i < 5; i++) tweenState(tl, prop, { r: i % 2 ? 4 : -4 }, at + i * 0.09, 0.09, 'sine.inOut');
    tweenState(tl, prop, { r: 0 }, at + 0.45, 0.12);
  } else if (motion === 'pulse') {
    tweenState(tl, prop, { sx: sx * 1.08, sy: sx * 1.08 }, at, 0.28, 'back.out(2)');
    tweenState(tl, prop, { sx, sy: sx }, at + 0.28, 0.32, 'sine.inOut');
  } else if (motion === 'slide-left') {
    tweenState(tl, prop, { x: x - 90 }, at, 0.55, 'power2.inOut');
  } else if (motion === 'slide-right') {
    tweenState(tl, prop, { x: x + 90 }, at, 0.55, 'power2.inOut');
  } else if (motion === 'spin') {
    tweenState(tl, prop, { r: 360 }, at, 0.9, 'power1.inOut');
    tweenState(tl, prop, { r: 0 }, at + 0.9, 0.01);
  } else if (motion === 'grow') {
    tweenState(tl, prop, { sx: sx * 1.16, sy: sx * 1.16, y: y - 22 }, at, 0.7, 'power2.out');
  } else if (motion === 'shrink') {
    tweenState(tl, prop, { sx: sx * 0.82, sy: sx * 0.82, y: y + 18 }, at, 0.7, 'power2.out');
  }
  return tl;
}

export function burst(sam, tl, options = {}) {
  const x = options.x ?? 760, y = options.y ?? 520, at = options.at ?? 0.8;
  const g = svgElement('g', { 'data-effect': 'burst' });
  sam.effects.appendChild(g);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const c = svgElement('circle', { cx: 0, cy: 0, r: i % 2 ? 9 : 13, fill: i % 3 ? '#E9B84C' : '#7FB2E5' });
    g.appendChild(c);
    initTransform(c, x, y, { opacity: 0 });
    fromToState(tl, c, { x, y, opacity: 1, sx: 0.4, sy: 0.4 },
      { x: x + Math.cos(a) * 190, y: y + Math.sin(a) * 150, opacity: 0, sx: 1, sy: 1 },
      at, 0.75, 'power2.out');
  }
  return g;
}

export function samWave(sam, side = 'right', options = {}) {
  const tl = makeTimeline(options);
  const s = side === 'left' ? -1 : 1;
  applyPose(tl, sam, 'wave', { at: 0, duration: 0.42, side });
  for (let i = 0; i < 4; i++) {
    tweenState(tl, sam[side + 'Hand'].group, { r: s * (158 + (i % 2) * 34) }, 0.48 + i * 0.2, 0.2, 'sine.inOut');
    tweenState(tl, sam[side + 'Forearm'], { r: s * (-16 - (i % 2) * 14) }, 0.48 + i * 0.2, 0.2, 'sine.inOut');
  }
  tweenState(tl, sam.head, { r: s * -4 }, 0.1, 0.4);
  tl.add(samBlink(sam), 0.75);
  return tl;
}
export function samPoint(sam, direction = 'right', target, options = {}) {
  const tl = makeTimeline(options);
  const side = options.side || (direction === 'left' ? 'left' : 'right');
  const pose = direction === 'up' ? 'point-up' : direction === 'down' ? 'point-down' : 'point';
  applyPose(tl, sam, pose, { at: 0, duration: 0.42, side, variant: options.variant || 0 });
  tweenState(tl, sam.head, { r: side === 'right' ? 5 : -5 }, 0.08, 0.4);
  tl.add(samGlance(sam, direction === 'left' ? 'left' : direction === 'up' ? 'up' : direction === 'down' ? 'down' : 'right'), 0.12);
  const s = side === 'left' ? -1 : 1;
  tweenState(tl, sam[side + 'Forearm'], { r: sam[side + 'Forearm']._sam.r + s * -7 }, 0.55, 0.16, 'sine.inOut');
  return tl;
}
export function samExplain(sam, options = {}) {
  const tl = makeTimeline(options);
  const duration = options.duration || 1.9;
  applyPose(tl, sam, options.both ? 'explain-both' : 'explain', { at: 0, duration: 0.45, side: options.side || 'right' });
  const beats = options.beats || 3;
  for (let i = 0; i < beats; i++) {
    const at = 0.55 + i * ((duration - 0.7) / beats);
    const side = i % 2 ? 'left' : 'right';
    const s = side === 'left' ? -1 : 1;
    tweenState(tl, sam[side + 'UpperArm'], { r: s * (-58 - (i % 3) * 8) }, at, 0.3, 'sine.inOut');
    tweenState(tl, sam[side + 'Forearm'], { r: s * (-48 - (i % 2) * 18) }, at, 0.3, 'sine.inOut');
    tweenState(tl, sam.head, { r: s * 3.5 }, at, 0.3, 'sine.inOut');
  }
  tl.add(samBlink(sam), duration * 0.55);
  return tl;
}
export function samReact(sam, expression = 'shocked', options = {}) {
  const tl = makeTimeline(options);
  tl.call(() => setExpression(sam, expression), null, 0);
  const y = sam.root._sam.y;
  const big = ['shocked','excited','surprised'].includes(expression);
  tweenState(tl, sam.root, { y: y - (big ? 26 : 10), sx: sam.home.sx * 1.025, sy: sam.home.sy * 1.025 }, 0, 0.18, 'power2.out');
  tweenState(tl, sam.root, { y, sx: sam.home.sx, sy: sam.home.sy }, 0.2, 0.38, 'bounce.out');
  applyPose(tl, sam, big ? 'lean-back' : expression === 'disappointed' ? 'disappointed' : 'explain',
    { at: 0, duration: 0.38, side: options.side || 'right' });
  tl.add(samBlink(sam), 0.65);
  return tl;
}
export function samCelebrate(sam, options = {}) {
  const tl = makeTimeline(options);
  tl.call(() => setExpression(sam, options.expression || 'excited'), null, 0);
  applyPose(tl, sam, 'celebrate', { at: 0, duration: 0.42 });
  const y = options.y ?? sam.home.y;
  for (let i = 0; i < 2; i++) {
    tweenState(tl, sam.root, { y: y - 42 }, 0.35 + i * 0.55, 0.26, 'power2.out');
    tweenState(tl, sam.root, { y }, 0.61 + i * 0.55, 0.29, 'bounce.out');
    tweenState(tl, sam.leftThigh, { r: i ? -6 : 6 }, 0.35 + i * 0.55, 0.26);
    tweenState(tl, sam.rightThigh, { r: i ? 6 : -6 }, 0.35 + i * 0.55, 0.26);
  }
  burst(sam, tl, { at: 0.45, x: options.burstX ?? 540, y: options.burstY ?? 430 });
  return tl;
}
export function samThink(sam, options = {}) {
  const tl = makeTimeline(options);
  tl.call(() => setExpression(sam, 'thinking'), null, 0);
  applyPose(tl, sam, 'think', { at: 0, duration: 0.48, side: options.side || 'right' });
  tl.add(samGlance(sam, 'up-right'), 0.35);
  tl.add(samBlink(sam), 0.95);
  tweenState(tl, sam.head, { r: 8 }, 0.7, 0.45, 'sine.inOut');
  tweenState(tl, sam.head, { r: 4 }, 1.2, 0.45, 'sine.inOut');
  return tl;
}
export function samTurn(sam, options = {}) {
  const tl = makeTimeline(options);
  const sx = sam.home.sx;
  tweenState(tl, sam.root, { sx: sx * 0.1 }, 0, 0.28, 'power2.in');
  tweenState(tl, sam.root, { sx: -sx }, 0.28, 0.32, 'power2.out');
  if (options.point) applyPose(tl, sam, 'point', { at: 0.62, duration: 0.4, side: 'left' });
  if (options.return !== false && !options.point) {
    tweenState(tl, sam.root, { sx: sx * 0.1 }, 0.85, 0.28, 'power2.in');
    tweenState(tl, sam.root, { sx }, 1.13, 0.32, 'power2.out');
  }
  return tl;
}
export function samNod(sam, options = {}) {
  const tl = makeTimeline(options);
  for (let i = 0; i < 2; i++) {
    tweenState(tl, sam.head, { r: 10 }, i * 0.42, 0.2, 'sine.inOut');
    tweenState(tl, sam.head, { r: -2 }, i * 0.42 + 0.2, 0.22, 'sine.inOut');
  }
  return tl;
}
export function samShakeHead(sam, options = {}) {
  const tl = makeTimeline(options);
  [-11, 11, -8, 0].forEach((r, i) => tweenState(tl, sam.head, { r }, i * 0.24, 0.24, 'sine.inOut'));
  return tl;
}
export function samIdle(sam, options = {}) {
  const tl = makeTimeline({ ...options, paused: false });
  const y = sam.root._sam.y;
  tweenState(tl, sam.root, { y: y - 5 }, 0, 1.4, 'sine.inOut');
  tweenState(tl, sam.root, { y }, 1.4, 1.4, 'sine.inOut');
  tweenState(tl, sam.head, { r: 2 }, 0, 1.4, 'sine.inOut');
  tweenState(tl, sam.head, { r: 0 }, 1.4, 1.4, 'sine.inOut');
  tl.repeat(-1);
  return tl;
}
export { samEnter, samExit, samPeek, samWalk, samRun, samSit, samStand, samClimb, samDrive } from './sam-movement.js';
export { samHoldProp, samReleaseProp, samSwipe, samTap, samType, samWrite, samCount } from './sam-interactions.js';
