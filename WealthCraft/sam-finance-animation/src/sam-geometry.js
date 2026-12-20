// Transform helpers for Sam's nested joint rig.
// Every animated group owns a plain state object. Its SVG transform is always
// rebuilt as translate(pivot) rotate(angle) scale(...), so a limb can never
// accidentally rotate around its bounding-box centre.
export const gsap = () => {
  if (!globalThis.gsap) throw new Error('GSAP must be loaded before the Sam modules run.');
  return globalThis.gsap;
};

export const JOINTS = Object.freeze({
  root: [0, 0], shadow: [200, 830], torso: [200, 455], neck: [200, 205], head: [200, 205],
  leftShoulder: [130, 244], rightShoulder: [270, 244],
  leftElbow: [104, 356], rightElbow: [296, 356],
  leftWrist: [102, 438], rightWrist: [298, 438],
  leftHip: [164, 455], rightHip: [236, 455],
  leftKnee: [160, 620], rightKnee: [240, 620],
  leftAnkle: [164, 786], rightAnkle: [236, 786],
  leftEye: [169, 138], rightEye: [231, 138]
});

export function initTransform(el, x = 0, y = 0, extra = {}) {
  el._sam = { x, y, r: 0, sx: 1, sy: 1, opacity: 1, ...extra };
  el.dataset.pivotX = String(x);
  el.dataset.pivotY = String(y);
  applyTransform(el);
  return el;
}

export function applyTransform(el) {
  const s = el._sam;
  if (!s) return;
  el.setAttribute('transform', `translate(${round(s.x)} ${round(s.y)}) rotate(${round(s.r)}) scale(${round(s.sx)} ${round(s.sy)})`);
  if (s.opacity !== undefined) el.setAttribute('opacity', String(round(s.opacity)));
}
const round = n => Math.round(Number(n) * 1000) / 1000;

export function setState(el, values) {
  Object.assign(el._sam, values);
  applyTransform(el);
}

// Add a state tween to a timeline. Plain-object tweening makes GSAP seeking,
// pausing, reversing and interruption deterministic.
export function tweenState(tl, el, values, position = 0, duration = 0.45, ease = 'power2.inOut') {
  const vars = { duration, ease, onUpdate: () => applyTransform(el) };
  for (const [key, value] of Object.entries(values)) vars[key] = value;
  tl.to(el._sam, vars, position);
  return tl;
}

export function fromToState(tl, el, from, to, position = 0, duration = 0.45, ease = 'power2.inOut') {
  const vars = { duration, ease, onUpdate: () => applyTransform(el) };
  for (const [key, value] of Object.entries(to)) vars[key] = value;
  tl.fromTo(el._sam, { ...from, onUpdate: () => applyTransform(el) }, vars, position);
  return tl;
}

export function makeTimeline(options = {}) {
  const tl = gsap().timeline({
    paused: !!options.paused,
    delay: options.delay || 0,
    defaults: { ease: options.ease || 'power2.inOut' },
    onComplete: options.onComplete,
    onReverseComplete: options.onReverseComplete
  });
  if (options.timeScale) tl.timeScale(options.timeScale);
  // Our tweens write SVG transforms from onUpdate. GSAP seek() suppresses
  // callbacks by default, which would leave the DOM one pose behind during
  // deterministic frame rendering, so default to unsuppressed seeking.
  const seek = tl.seek.bind(tl);
  tl.seek = (time, suppressEvents = false) => seek(time, suppressEvents);
  const progress = tl.progress.bind(tl);
  tl.progress = (value, suppressEvents = false) =>
    value === undefined ? progress() : progress(value, suppressEvents);
  return tl;
}

export function killTimeline(sam) {
  if (sam?.activeTimeline) {
    sam.activeTimeline.kill();
    sam.activeTimeline = null;
  }
  if (sam?.idleTimeline) {
    sam.idleTimeline.kill();
    sam.idleTimeline = null;
  }
}

export function svgElement(tag, attrs = {}, inner = '') {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
  if (inner) el.innerHTML = inner;
  return el;
}
