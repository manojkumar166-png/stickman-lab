// Pose library. Arm angles are written for Sam's right arm and mirrored for
// the left, so both sides stay anatomically consistent. Hand rotation ~175
// means the fingers continue the forearm line (attached, never floating).
import { tweenState, makeTimeline } from './sam-geometry.js';
import { setHand } from './sam-hands.js';

export function armTo(tl, sam, side, pose, at = 0, duration = 0.45, ease = 'power2.inOut') {
  const s = side === 'left' ? -1 : 1;
  if (pose.handType) tl.call(() => setHand(sam, side, pose.handType, pose.count || 3), null, at);
  if (pose.upper !== undefined) tweenState(tl, sam[side + 'UpperArm'], { r: pose.upper * s }, at, duration, ease);
  if (pose.fore !== undefined) tweenState(tl, sam[side + 'Forearm'], { r: pose.fore * s }, at + duration * 0.18, duration * 0.9, ease);
  if (pose.hand !== undefined) tweenState(tl, sam[side + 'Hand'].group, { r: pose.hand * s }, at + duration * 0.35, duration * 0.8, ease);
  return tl;
}
export function legsTo(tl, sam, left, right, at = 0, duration = 0.45) {
  for (const [side, p] of [['left', left], ['right', right]]) {
    if (!p) continue;
    if (p.thigh !== undefined) tweenState(tl, sam[side + 'Thigh'], { r: p.thigh }, at, duration);
    if (p.shin !== undefined) tweenState(tl, sam[side + 'Shin'], { r: p.shin }, at, duration);
    if (p.foot !== undefined) tweenState(tl, sam[side + 'Foot'], { r: p.foot }, at, duration);
  }
  return tl;
}
const REST = { upper: 4, fore: -6, hand: 168, handType: 'relaxed' };
const ACTIVE = side => side; // readability marker

export const POSES = {
  neutral: (tl, sam, o) => { armTo(tl,sam,'left',REST,o.at,o.d); armTo(tl,sam,'right',REST,o.at,o.d); },
  wave: (tl, sam, o) => { armTo(tl,sam,o.side,{upper:-148,fore:-24,hand:176,handType:'wave'},o.at,o.d,'back.out(1.4)'); armTo(tl,sam,other(o.side),REST,o.at,o.d); },
  point: (tl, sam, o) => { const v=o.variant||0; armTo(tl,sam,o.side,{upper:-78-v*14,fore:-10-v*8,hand:178,handType:'point'},o.at,o.d); armTo(tl,sam,other(o.side),REST,o.at,o.d); },
  'point-up': (tl, sam, o) => { armTo(tl,sam,o.side,{upper:-132,fore:-18,hand:178,handType:'point'},o.at,o.d); },
  'point-down': (tl, sam, o) => { armTo(tl,sam,o.side,{upper:-28,fore:18,hand:178,handType:'point'},o.at,o.d); },
  present: (tl, sam, o) => { armTo(tl,sam,o.side,{upper:-52,fore:-58,hand:96,handType:'open'},o.at,o.d); armTo(tl,sam,other(o.side),REST,o.at,o.d); },
  explain: (tl, sam, o) => { armTo(tl,sam,o.side,{upper:-46,fore:-66,hand:118,handType:'open'},o.at,o.d); armTo(tl,sam,other(o.side),{upper:-24,fore:-38,hand:132,handType:'relaxed'},o.at,o.d); },
  'explain-both': (tl, sam, o) => { armTo(tl,sam,'left',{upper:-48,fore:-60,hand:104,handType:'open'},o.at,o.d); armTo(tl,sam,'right',{upper:-48,fore:-60,hand:104,handType:'open'},o.at,o.d); },
  'hands-hips': (tl, sam, o) => { armTo(tl,sam,'left',{upper:30,fore:-78,hand:150,handType:'grip'},o.at,o.d); armTo(tl,sam,'right',{upper:30,fore:-78,hand:150,handType:'grip'},o.at,o.d); },
  folded: (tl, sam, o) => { armTo(tl,sam,'left',{upper:-34,fore:108,hand:168,handType:'grip'},o.at,o.d); armTo(tl,sam,'right',{upper:-28,fore:114,hand:168,handType:'grip'},o.at+0.05,o.d); },
  'hands-together': (tl, sam, o) => { armTo(tl,sam,'left',{upper:-24,fore:96,hand:150,handType:'relaxed'},o.at,o.d); armTo(tl,sam,'right',{upper:-24,fore:96,hand:150,handType:'relaxed'},o.at,o.d); },
  raised: (tl, sam, o) => { armTo(tl,sam,o.side,{upper:-156,fore:-10,hand:178,handType:'open'},o.at,o.d); },
  think: (tl, sam, o) => { armTo(tl,sam,o.side,{upper:-34,fore:-108,hand:152,handType:'fist'},o.at,o.d); armTo(tl,sam,other(o.side),{upper:26,fore:-82,hand:150,handType:'grip'},o.at,o.d); tweenState(tl,sam.head,{r:(o.side==='right'?5:-5)},o.at,o.d); },
  shrug: (tl, sam, o) => { armTo(tl,sam,'left',{upper:-58,fore:-88,hand:92,handType:'open'},o.at,o.d); armTo(tl,sam,'right',{upper:-58,fore:-88,hand:92,handType:'open'},o.at,o.d); },
  celebrate: (tl, sam, o) => { armTo(tl,sam,'left',{upper:-150,fore:-20,hand:176,handType:'open'},o.at,o.d,'back.out(1.6)'); armTo(tl,sam,'right',{upper:-150,fore:-20,hand:176,handType:'open'},o.at,o.d,'back.out(1.6)'); },
  stop: (tl, sam, o) => { armTo(tl,sam,o.side,{upper:-72,fore:-34,hand:178,handType:'stop'},o.at,o.d); },
  warning: (tl, sam, o) => { armTo(tl,sam,o.side,{upper:-88,fore:-42,hand:178,handType:'point'},o.at,o.d); },
  count: (tl, sam, o) => { armTo(tl,sam,o.side,{upper:-96,fore:-58,hand:178,handType:'count',count:o.count||3},o.at,o.d); armTo(tl,sam,other(o.side),{upper:-30,fore:-70,hand:150,handType:'point'},o.at,o.d); },
  pinch: (tl, sam, o) => { armTo(tl,sam,o.side,{upper:-84,fore:-52,hand:172,handType:'pinch'},o.at,o.d); },
  ok: (tl, sam, o) => { armTo(tl,sam,o.side,{upper:-104,fore:-48,hand:176,handType:'ok'},o.at,o.d); },
  'thumbs-up': (tl, sam, o) => { armTo(tl,sam,o.side,{upper:-58,fore:-78,hand:178,handType:'thumbs-up'},o.at,o.d,'back.out(1.5)'); },
  'thumbs-down': (tl, sam, o) => { armTo(tl,sam,o.side,{upper:-58,fore:-78,hand:178,handType:'thumbs-down'},o.at,o.d); },
  compare: (tl, sam, o) => { armTo(tl,sam,'left',{upper:-54,fore:-58,hand:96,handType:'open'},o.at,o.d); armTo(tl,sam,'right',{upper:-70,fore:-44,hand:110,handType:'open'},o.at,o.d); },
  hold: (tl, sam, o) => { armTo(tl,sam,o.side,{upper:-56,fore:-62,hand:168,handType:'grip'},o.at,o.d); armTo(tl,sam,other(o.side),REST,o.at,o.d); },
  'hold-up': (tl, sam, o) => { armTo(tl,sam,o.side,{upper:-118,fore:-36,hand:172,handType:'grip'},o.at,o.d); },
  inspect: (tl, sam, o) => { armTo(tl,sam,o.side,{upper:-48,fore:-74,hand:160,handType:'grip'},o.at,o.d); tweenState(tl,sam.head,{r:(o.side==='right'?7:-7)},o.at,o.d); tweenState(tl,sam.torso,{r:3},o.at,o.d); },
  sit: (tl, sam, o) => { legsTo(tl,sam,{thigh:19,shin:-23,foot:4},{thigh:-19,shin:23,foot:-4},o.at,o.d); armTo(tl,sam,'left',{upper:-24,fore:82,hand:150,handType:'relaxed'},o.at,o.d); armTo(tl,sam,'right',{upper:-24,fore:82,hand:150,handType:'relaxed'},o.at,o.d); },
  'lean-forward': (tl, sam, o) => { tweenState(tl,sam.torso,{r:7},o.at,o.d); tweenState(tl,sam.head,{r:-4},o.at,o.d); armTo(tl,sam,o.side,{upper:-62,fore:-48,hand:120,handType:'open'},o.at,o.d); },
  'lean-back': (tl, sam, o) => { tweenState(tl,sam.torso,{r:-6},o.at,o.d); tweenState(tl,sam.head,{r:4},o.at,o.d); armTo(tl,sam,'left',{upper:-70,fore:-36,hand:150,handType:'open'},o.at,o.d); armTo(tl,sam,'right',{upper:-70,fore:-36,hand:150,handType:'open'},o.at,o.d); },
  crouch: (tl, sam, o) => { legsTo(tl,sam,{thigh:29,shin:-40,foot:11},{thigh:-29,shin:40,foot:-11},o.at,o.d); tweenState(tl,sam.torso,{r:10},o.at,o.d); armTo(tl,sam,'left',{upper:-42,fore:-52,hand:140,handType:'open'},o.at,o.d); armTo(tl,sam,'right',{upper:-42,fore:-52,hand:140,handType:'open'},o.at,o.d); },
  kneel: (tl, sam, o) => { legsTo(tl,sam,{thigh:8,shin:-74,foot:40},{thigh:-34,shin:42,foot:-8},o.at,o.d); armTo(tl,sam,o.side,{upper:-64,fore:-50,hand:120,handType:'open'},o.at,o.d); },
  drive: (tl, sam, o) => { legsTo(tl,sam,{thigh:15,shin:-18,foot:3},{thigh:-15,shin:18,foot:-3},o.at,o.d); armTo(tl,sam,'left',{upper:-64,fore:-38,hand:170,handType:'grip'},o.at,o.d); armTo(tl,sam,'right',{upper:-64,fore:-38,hand:170,handType:'grip'},o.at,o.d); },
  type: (tl, sam, o) => { armTo(tl,sam,'left',{upper:-24,fore:92,hand:148,handType:'relaxed'},o.at,o.d); armTo(tl,sam,'right',{upper:-24,fore:92,hand:148,handType:'relaxed'},o.at,o.d); tweenState(tl,sam.head,{r:3},o.at,o.d); },
  swipe: (tl, sam, o) => { armTo(tl,sam,o.side,{upper:-66,fore:-44,hand:170,handType:'grip'},o.at,o.d); },
  write: (tl, sam, o) => { armTo(tl,sam,o.side,{upper:-30,fore:88,hand:150,handType:'pinch'},o.at,o.d); armTo(tl,sam,other(o.side),{upper:-24,fore:82,hand:150,handType:'relaxed'},o.at,o.d); tweenState(tl,sam.head,{r:6},o.at,o.d); },
  bow: (tl, sam, o) => { tweenState(tl,sam.torso,{r:14},o.at,o.d); tweenState(tl,sam.head,{r:8},o.at,o.d); armTo(tl,sam,'left',REST,o.at,o.d); armTo(tl,sam,'right',REST,o.at,o.d); },
  confident: (tl, sam, o) => { POSES['hands-hips'](tl,sam,o); tweenState(tl,sam.head,{r:-3},o.at,o.d); tweenState(tl,sam.torso,{r:-2},o.at,o.d); },
  disappointed: (tl, sam, o) => { tweenState(tl,sam.head,{r:9},o.at,o.d); tweenState(tl,sam.torso,{r:5},o.at,o.d); armTo(tl,sam,'left',REST,o.at,o.d); armTo(tl,sam,'right',REST,o.at,o.d); }
};
function other(side) { return side === 'left' ? 'right' : 'left'; }

export function applyPose(tl, sam, pose = 'neutral', options = {}) {
  const fn = POSES[pose] || POSES.neutral;
  fn(tl, sam, { at: options.at || 0, d: options.duration || 0.45, side: options.side || 'right', variant: options.variant || 0, count: options.count || 3 });
  return tl;
}
export function setSamPose(sam, pose = 'neutral', options = {}) {
  const tl = makeTimeline({ paused: true });
  applyPose(tl, sam, pose, { ...options, duration: options.duration ?? 0.45 });
  tl.progress(1);
  return tl;
}
export const POSE_NAMES = Object.freeze(Object.keys(POSES));
