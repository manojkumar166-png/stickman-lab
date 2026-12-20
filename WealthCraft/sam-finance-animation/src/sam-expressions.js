// Facial expression system. Brows, eyelids, pupils and mouth are separate
// SVG groups in head-local coordinates (head pivot at the neck, 0,0 here;
// face centre is roughly y=-67). There is deliberately no confused state.
import { gsap, makeTimeline, tweenState } from './sam-geometry.js';

export const EXPRESSIONS = Object.freeze([
  'happy','smiling','thinking','shocked','surprised','worried','concerned',
  'confident','relieved','disappointed','excited','serious','curious','proud'
]);

const B = (l, r) => `<path d="${l}" fill="none" stroke="#54300F" stroke-width="6" stroke-linecap="round"/><path d="${r}" fill="none" stroke="#54300F" stroke-width="6" stroke-linecap="round"/>`;
const brow = {
  raised: B('M-48,-96 Q-31,-106 -13,-98','M13,-98 Q31,-106 48,-96'),
  soft: B('M-48,-92 Q-31,-101 -13,-94','M13,-94 Q31,-101 48,-92'),
  think: B('M-48,-90 Q-31,-98 -13,-92','M13,-99 Q31,-106 48,-97'),
  worried: B('M-48,-88 Q-31,-99 -13,-101','M13,-101 Q31,-99 48,-88'),
  stern: B('M-48,-98 Q-31,-91 -13,-94','M13,-94 Q31,-91 48,-98'),
  low: B('M-48,-86 Q-31,-94 -13,-88','M13,-88 Q31,-94 48,-86')
};
const mouth = {
  bigSmile: '<path d="M-28,-44 Q0,-13 28,-44 Q0,-31 -28,-44Z" fill="#8A3B2A"/><path d="M-20,-42 Q0,-26 20,-42 Q0,-34 -20,-42Z" fill="#fff"/><path d="M-12,-25 Q0,-19 12,-25 Q0,-29 -12,-25Z" fill="#D97A6A"/>',
  smile: '<path d="M-24,-42 Q0,-20 24,-42" fill="none" stroke="#8A3B2A" stroke-width="5.4" stroke-linecap="round"/>',
  soft: '<path d="M-18,-40 Q0,-27 18,-40" fill="none" stroke="#8A3B2A" stroke-width="5" stroke-linecap="round"/>',
  think: '<path d="M-14,-33 Q-2,-27 14,-36" fill="none" stroke="#2B1A0C" stroke-width="5.2" stroke-linecap="round"/><circle cx="18" cy="-37" r="2.6" fill="#2B1A0C"/>',
  o: '<ellipse cx="0" cy="-34" rx="10" ry="13" fill="#8A3B2A"/><ellipse cx="0" cy="-27" rx="6" ry="4.4" fill="#D97A6A"/>',
  smallO: '<ellipse cx="0" cy="-35" rx="7" ry="9" fill="#8A3B2A"/>',
  frown: '<path d="M-20,-28 Q0,-42 20,-28" fill="none" stroke="#8A3B2A" stroke-width="5.2" stroke-linecap="round"/>',
  flat: '<path d="M-17,-35 Q0,-32 17,-35" fill="none" stroke="#8A3B2A" stroke-width="5" stroke-linecap="round"/>',
  smirk: '<path d="M-18,-38 Q4,-24 24,-42" fill="none" stroke="#8A3B2A" stroke-width="5.2" stroke-linecap="round"/>'
};
// eye: [whiteRx, whiteRy, pupilRx, pupilRy, pupilDx, pupilDy, lidRest, cheek]
const FACE = {
  happy:        ['soft', 'bigSmile', 10, 12, 5.5, 7.5, 0, -1, 0.08, .58],
  smiling:      ['soft', 'smile', 10, 12, 5.5, 7.5, 0, 0, 0.05, .5],
  thinking:     ['think', 'think', 9.5, 11.5, 5.2, 7.2, 3, -3, 0.16, .42],
  shocked:      ['raised', 'o', 12, 14.5, 6.2, 8.6, 0, 1, 0, .28],
  surprised:    ['raised', 'smallO', 11.5, 13.5, 6, 8.2, 0, -1, 0, .34],
  worried:      ['worried', 'frown', 10, 12, 5.4, 7.4, 0, 2, 0.14, .3],
  concerned:    ['worried', 'flat', 10, 11.5, 5.4, 7.2, 1, 1, 0.18, .34],
  confident:    ['soft', 'smirk', 10, 11.5, 5.5, 7.4, 0, 0, 0.1, .42],
  relieved:     ['soft', 'soft', 10, 10.5, 5.4, 7, 0, 1, 0.24, .46],
  disappointed: ['low', 'frown', 10, 10.5, 5.3, 7, 0, 3, 0.3, .26],
  excited:      ['raised', 'bigSmile', 11, 13, 6, 8, 0, -1, 0, .62],
  serious:      ['stern', 'flat', 10, 11, 5.5, 7.3, 0, 0, 0.12, .24],
  curious:      ['think', 'soft', 10.5, 12.5, 5.6, 7.8, 3, -2, 0.04, .44],
  proud:        ['soft', 'smirk', 10, 11, 5.5, 7.2, 0, -1, 0.16, .48]
};

export function setExpression(sam, name = 'smiling') {
  const face = FACE[name] || FACE.smiling;
  const [b, m, wrx, wry, prx, pry, dx, dy, lid, cheek] = face;
  sam.expression = FACE[name] ? name : 'smiling';
  sam.brows.innerHTML = brow[b];
  sam.mouth.innerHTML = mouth[m];
  sam.cheeks.setAttribute('opacity', String(cheek));
  for (const side of ['left', 'right']) {
    const eye = sam[side + 'Eye'];
    eye.white.setAttribute('rx', wrx); eye.white.setAttribute('ry', wry);
    eye.pupilShape.setAttribute('rx', prx); eye.pupilShape.setAttribute('ry', pry);
    eye.basePupil = [dx, dy];
    eye.pupil._sam.x = dx; eye.pupil._sam.y = dy;
    eye.pupil.setAttribute('transform', `translate(${dx} ${dy})`);
    eye.lidRest = lid;
    eye.lid._sam.sy = lid;
    eye.lid.setAttribute('transform', `translate(0 ${-wry}) scale(1 ${lid})`);
  }
  return sam.expression;
}

export function samBlink(sam, options = {}) {
  const tl = makeTimeline(options);
  const close = options.closeDuration || 0.07;
  const open = options.openDuration || 0.11;
  for (const side of ['left', 'right']) {
    const eye = sam[side + 'Eye'];
    const lid = eye.lid;
    // Tween a proxy so the lid grows downward from the upper eyelid line.
    const proxy = { v: eye.lidRest || 0 };
    tl.to(proxy, { v: 1, duration: close, ease: 'power1.in',
      onUpdate: () => lid.setAttribute('transform', `translate(0 ${-Number(eye.white.getAttribute('ry'))}) scale(1 ${proxy.v})`) }, 0);
    tl.to(proxy, { v: eye.lidRest || 0, duration: open, ease: 'power1.out',
      onUpdate: () => lid.setAttribute('transform', `translate(0 ${-Number(eye.white.getAttribute('ry'))}) scale(1 ${proxy.v})`) }, close + (options.hold || 0.02));
  }
  return tl;
}

export function samLook(sam, dx = 0, dy = 0, options = {}) {
  const tl = makeTimeline(options);
  for (const side of ['left', 'right']) {
    const eye = sam[side + 'Eye'];
    tweenState(tl, eye.pupil, { x: eye.basePupil[0] + dx, y: eye.basePupil[1] + dy }, 0, options.duration || 0.28, 'power2.out');
  }
  return tl;
}
export function samGlance(sam, direction = 'center', options = {}) {
  const map = { center:[0,0], left:[-4,0], right:[4,0], up:[0,-3.5], down:[0,3],
    'up-left':[-3,-3], 'up-right':[3,-3], 'down-left':[-3,2.5], 'down-right':[3,2.5] };
  const [dx, dy] = map[direction] || [0,0];
  return samLook(sam, dx, dy, options);
}
export function samWink(sam, side = 'right', options = {}) {
  const tl = makeTimeline(options);
  const eye = sam[side + 'Eye'];
  const proxy = { v: eye.lidRest || 0 };
  const ry = Number(eye.white.getAttribute('ry'));
  const apply = () => eye.lid.setAttribute('transform', `translate(0 ${-ry}) scale(1 ${proxy.v})`);
  tl.to(proxy, { v: 1, duration: 0.08, ease: 'power1.in', onUpdate: apply }, 0);
  tl.to(proxy, { v: eye.lidRest || 0, duration: 0.16, ease: 'power1.out', onUpdate: apply }, 0.34);
  return tl;
}

const named = name => (sam, options = {}) => {
  const tl = makeTimeline(options);
  tl.call(() => setExpression(sam, name), null, 0);
  tl.to({}, { duration: options.duration || 0.35 }, 0);
  return tl;
};
export const expressionHappy = named('happy');
export const expressionSmile = named('smiling');
export const expressionThinking = named('thinking');
export const expressionShocked = named('shocked');
export const expressionSurprised = named('surprised');
export const expressionWorried = named('worried');
export const expressionConcerned = named('concerned');
export const expressionConfident = named('confident');
export const expressionRelieved = named('relieved');
export const expressionDisappointed = named('disappointed');
export const expressionExcited = named('excited');
export const expressionSerious = named('serious');
export const expressionCurious = named('curious');
export const expressionProud = named('proud');
export { gsap };
