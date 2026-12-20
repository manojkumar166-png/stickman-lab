// Articulated five-digit hands. Local space: wrist at (0,24), palm centre
// near (0,0), fingers initially pointing up. The left hand is mirrored as
// artwork only; a gripped prop lives between the palm and front fingers and
// is never mirrored, so card/phone text stays readable.
import { initTransform } from './sam-geometry.js';

const SKIN = '#FFC794';
const LINE = '#D98E55';
const FINGERS = [
  ['index', -13, -9, 24, 17, 9.5],
  ['middle', -4.5, -11, 28, 19, 10],
  ['ring', 4.5, -10, 26, 17, 9.5],
  ['little', 13, -7, 20, 14, 8.5]
];

// [base rotation, first-joint curl, second-joint curl] per digit.
const POSES = {
  open:    { f: [[-13,0,0],[-4,0,0],[5,0,0],[14,0,0]], thumb: [-58,0,0] },
  wave:    { f: [[-15,0,4],[-5,0,2],[5,0,2],[15,0,5]], thumb: [-62,0,0] },
  stop:    { f: [[-7,0,0],[-2,0,0],[3,0,0],[8,0,0]], thumb: [-48,0,0] },
  relaxed: { f: [[-9,14,18],[-3,16,20],[4,15,19],[11,13,16]], thumb: [-42,12,14] },
  point:   { f: [[-4,0,0],[3,122,72],[9,128,76],[15,132,80]], thumb: [-8,58,42] },
  fist:    { f: [[-8,124,78],[-2,130,82],[4,128,80],[10,122,74]], thumb: [-18,52,38] },
  grip:    { f: [[-10,96,74],[-3,104,80],[4,102,78],[11,94,70]], thumb: [-34,28,30] },
  pinch:   { f: [[34,42,38],[4,124,76],[10,128,80],[16,130,82]], thumb: [-22,38,34] },
  ok:      { f: [[28,66,58],[-2,0,0],[6,0,0],[14,0,0]], thumb: [-30,52,46] },
  'thumbs-up':   { f: [[-8,124,78],[-2,130,82],[4,128,80],[10,122,74]], thumb: [-4,-6,0] },
  'thumbs-down': { f: [[-8,124,78],[-2,130,82],[4,128,80],[10,122,74]], thumb: [176,0,0] }
};

function segment(length, width) {
  return `<rect x="${-width/2}" y="${-length}" width="${width}" height="${length + 5}" rx="${width/2}" fill="${SKIN}" stroke="${LINE}" stroke-width="1.6"/>`;
}
function digit(name, x, y, len1, len2, width, pose) {
  const [base, curl1, curl2] = pose;
  return `<g data-finger="${name}" data-joint="base" transform="translate(${x} ${y}) rotate(${base})">
    <g data-joint="joint1" transform="translate(0 0) rotate(${curl1})">${segment(len1, width)}
      <g data-joint="joint2" transform="translate(0 ${-len1}) rotate(${curl2})">${segment(len2, width - 1)}</g>
    </g></g>`;
}

export function handMarkup(type = 'relaxed', count = 3) {
  let pose = POSES[type];
  if (type === 'count') {
    const extended = {
      1: [0], 2: [0,1], 3: [0,1,2], 4: [0,1,2,3], 5: [0,1,2,3]
    }[Math.max(1, Math.min(5, count))] || [0,1,2];
    pose = {
      f: FINGERS.map((_, i) => extended.includes(i)
        ? [[-13,-4,5,14][i],0,0]
        : [[-8,-2,4,10][i],126,78]),
      thumb: count >= 5 ? [-58,0,0] : [-10,56,40]
    };
  }
  if (!pose) pose = POSES.relaxed;
  const fingers = FINGERS.map((f, i) => digit(f[0], f[1], f[2], f[3], f[4], f[5], pose.f[i])).join('');
  const thumb = digit('thumb', -16, 7, 20, 15, 10.5, pose.thumb);
  const palm = `<path d="M-17,-9 Q-20,12 -9,24 L9,24 Q20,12 17,-9 Q0,-17 -17,-9Z" fill="${SKIN}" stroke="${LINE}" stroke-width="1.8"/>
    <path d="M-10,5 Q0,10 10,4 M-8,14 Q0,18 8,13" fill="none" stroke="${LINE}" stroke-width="1.5" stroke-linecap="round" opacity=".65"/>`;
  const gripTips = type === 'grip'
    ? `<path d="M-18,-18 Q0,-27 18,-18 M-19,-4 Q0,-12 19,-4" fill="none" stroke="${LINE}" stroke-width="2" stroke-linecap="round" opacity=".55"/>`
    : '';
  return { back: palm, front: fingers + thumb + gripTips };
}

function hydrate(root) {
  root.querySelectorAll('[data-joint]').forEach(el => {
    const m = /translate\(([-\d.]+)[ ,]([-\d.]+)\)(?: rotate\(([-\d.]+)\))?/.exec(el.getAttribute('transform') || '');
    if (m) initTransform(el, Number(m[1]), Number(m[2]), { r: Number(m[3] || 0) });
  });
}

export function setHand(sam, side, type = 'relaxed', count = 3) {
  const hand = sam[side + 'Hand'];
  if (!hand) return;
  const markup = handMarkup(type, count);
  const mirror = side === 'left' ? 'scale(-1 1)' : '';
  hand.back.innerHTML = `<g transform="${mirror}">${markup.back}</g>`;
  hand.front.innerHTML = `<g transform="${mirror}">${markup.front}</g>`;
  hand.group.dataset.handType = type;
  hand.group.dataset.fingerCount = String(hand.front.querySelectorAll('[data-finger]').length);
  hydrate(hand.front);
}

export const createOpenHand = () => handMarkup('open');
export const createPointingHand = () => handMarkup('point');
export const createFistHand = () => handMarkup('fist');
export const createThumbsUpHand = () => handMarkup('thumbs-up');
export const createThumbsDownHand = () => handMarkup('thumbs-down');
export const createPinchHand = () => handMarkup('pinch');
export const createOkHand = () => handMarkup('ok');
export const createCountingHand = number => handMarkup('count', number);
export const createGrippingHand = () => handMarkup('grip');
export const createStopHand = () => handMarkup('stop');
export const createWaveHand = () => handMarkup('wave');
export const createRelaxedHand = () => handMarkup('relaxed');
export const HAND_TYPES = Object.freeze([...Object.keys(POSES), 'count']);
