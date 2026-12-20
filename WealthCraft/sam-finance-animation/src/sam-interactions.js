// Object interaction: held props live in the hand's prop slot, between the
// palm and the front fingers, so they move with the hand and look gripped.
import { makeTimeline, tweenState, setState } from './sam-geometry.js';
import { applyPose, armTo } from './sam-poses.js';
import { setHand } from './sam-hands.js';

export function attachProp(sam, side, prop, options = {}) {
  sam[side + 'Hand'].propSlot.appendChild(prop);
  setState(prop, {
    x: options.x ?? 0, y: options.y ?? -34,
    r: options.rotation ?? (side === 'left' ? 46 : -46),
    sx: options.scale ?? 0.52, sy: options.scale ?? 0.52,
    opacity: options.opacity ?? 1
  });
  prop.dataset.gripped = side;
  if (!sam.props.includes(prop)) sam.props.push(prop);
  setHand(sam, side, 'grip');
  return prop;
}
export function releaseProp(sam, prop, options = {}) {
  (options.layer === 'back' ? sam.propBack : sam.propFront).appendChild(prop);
  setState(prop, {
    x: options.x ?? 760, y: options.y ?? 620, r: options.rotation ?? 0,
    sx: options.scale ?? 1, sy: options.scale ?? 1, opacity: 1
  });
  delete prop.dataset.gripped;
  return prop;
}

export function samHoldProp(sam, prop, options = {}) {
  const side = options.side || 'right';
  const tl = makeTimeline(options);
  tl.call(() => attachProp(sam, side, prop, { ...options, scale: (options.scale ?? 0.52) * 0.55, opacity: 0 }), null, 0);
  applyPose(tl, sam, options.pose || 'hold', { at: 0, duration: 0.45, side });
  tweenState(tl, prop, { sx: options.scale ?? 0.52, sy: options.scale ?? 0.52, opacity: 1 }, 0.12, 0.42, 'back.out(1.7)');
  tweenState(tl, sam.head, { r: side === 'right' ? 4 : -4 }, 0.1, 0.4);
  return tl;
}
export function samReleaseProp(sam, prop, options = {}) {
  const side = options.side || 'right';
  const tl = makeTimeline(options);
  applyPose(tl, sam, 'present', { at: 0, duration: 0.4, side });
  tl.call(() => {
    releaseProp(sam, prop, { ...options, x: options.fromX ?? 620, y: options.fromY ?? 620, scale: options.fromScale ?? 0.6 });
    setHand(sam, side, 'open');
  }, null, 0.38);
  tweenState(tl, prop, { x: options.x ?? 760, y: options.y ?? 620, sx: options.scale ?? 1, sy: options.scale ?? 1 }, 0.4, 0.5, 'power2.out');
  return tl;
}

export function samSwipe(sam, card, terminal, options = {}) {
  const side = options.side || 'right';
  const s = side === 'left' ? -1 : 1;
  const tl = makeTimeline(options);
  applyPose(tl, sam, 'swipe', { at: 0, duration: 0.4, side });
  // Reach, swipe down through the terminal slot, lift away.
  tweenState(tl, sam[side + 'UpperArm'], { r: s * -88 }, 0.42, 0.34, 'power2.out');
  tweenState(tl, sam[side + 'Forearm'], { r: s * -18 }, 0.42, 0.34, 'power2.out');
  tweenState(tl, sam[side + 'UpperArm'], { r: s * -52 }, 0.82, 0.42, 'power2.inOut');
  tweenState(tl, sam[side + 'Forearm'], { r: s * 90 }, 0.82, 0.42, 'power2.inOut');
  if (terminal) {
    tweenState(tl, terminal, { r: -2 }, 0.86, 0.08, 'sine.inOut');
    tweenState(tl, terminal, { r: 2 }, 0.94, 0.08, 'sine.inOut');
    tweenState(tl, terminal, { r: 0 }, 1.02, 0.1, 'sine.inOut');
    tweenState(tl, terminal, { sx: (terminal._sam.sx || 1) * 1.05, sy: (terminal._sam.sy || 1) * 1.05 }, 1.1, 0.16, 'back.out(2)');
  }
  applyPose(tl, sam, 'hold-up', { at: 1.3, duration: 0.42, side });
  return tl;
}

export function samTap(sam, prop, options = {}) {
  const side = options.side || 'right';
  const tl = makeTimeline(options);
  applyPose(tl, sam, 'point', { at: 0, duration: 0.38, side, variant: options.variant || 0 });
  const s = side === 'left' ? -1 : 1;
  for (let i = 0; i < (options.taps || 2); i++) {
    const at = 0.45 + i * 0.34;
    tweenState(tl, sam[side + 'Forearm'], { r: s * -26 }, at, 0.13, 'power2.in');
    tweenState(tl, sam[side + 'Forearm'], { r: s * -10 }, at + 0.13, 0.16, 'power2.out');
    if (prop) {
      const base = prop._sam.sx || 1;
      tweenState(tl, prop, { sx: base * 0.96, sy: base * 0.96 }, at + 0.1, 0.08);
      tweenState(tl, prop, { sx: base, sy: base }, at + 0.18, 0.14, 'back.out(2)');
    }
  }
  return tl;
}

export function samType(sam, laptop, options = {}) {
  const tl = makeTimeline(options);
  const duration = options.duration || 1.9;
  applyPose(tl, sam, 'type', { at: 0, duration: 0.45 });
  const taps = options.taps || 10;
  for (let i = 0; i < taps; i++) {
    const side = i % 2 ? 'left' : 'right';
    const s = side === 'left' ? -1 : 1;
    const at = 0.5 + i * ((duration - 0.6) / taps);
    tweenState(tl, sam[side + 'Forearm'], { r: s * 100 }, at, 0.07, 'power1.in');
    tweenState(tl, sam[side + 'Forearm'], { r: s * 90 }, at + 0.07, 0.09, 'power1.out');
    tweenState(tl, sam[side + 'Hand'].group, { r: s * 138 }, at, 0.07);
    tweenState(tl, sam[side + 'Hand'].group, { r: s * 150 }, at + 0.07, 0.09);
  }
  if (laptop) tweenState(tl, laptop, { y: laptop._sam.y - 6 }, 0.5, duration - 0.6, 'sine.inOut');
  return tl;
}

export function samWrite(sam, documentProp, options = {}) {
  const side = options.side || 'right';
  const s = side === 'left' ? -1 : 1;
  const tl = makeTimeline(options);
  applyPose(tl, sam, 'write', { at: 0, duration: 0.45, side });
  for (let i = 0; i < 5; i++) {
    const at = 0.55 + i * 0.26;
    tweenState(tl, sam[side + 'Forearm'], { r: s * (84 + (i % 2) * 10) }, at, 0.2, 'sine.inOut');
    tweenState(tl, sam[side + 'Hand'].group, { r: s * (150 + (i % 2) * 12) }, at, 0.2, 'sine.inOut');
  }
  applyPose(tl, sam, 'hold-up', { at: 1.95, duration: 0.42, side });
  return tl;
}

export function samCount(sam, number = 3, options = {}) {
  const side = options.side || 'right';
  const tl = makeTimeline(options);
  const n = Math.max(1, Math.min(5, number));
  for (let i = 1; i <= n; i++) {
    const at = (i - 1) * 0.42;
    tl.call(() => setHand(sam, side, 'count', i), null, at);
    armTo(tl, sam, side, { upper: -96 - i * 2, fore: -58, hand: 178 }, at, 0.34, 'back.out(1.4)');
    tweenState(tl, sam.head, { r: (side === 'right' ? 1 : -1) * (2 + i) }, at, 0.3);
  }
  armTo(tl, sam, side === 'left' ? 'right' : 'left',
    { upper: -34, fore: -66, hand: 152, handType: 'point' }, 0, 0.4);
  return tl;
}
