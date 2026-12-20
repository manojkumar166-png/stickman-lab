// Scene builder: every registry entry gets its own staged timeline.
import { SCENE_DATA, CATEGORIES } from './sam-scene-data.js';
import { makeTimeline, tweenState, fromToState, setState } from './sam-geometry.js';
import { resetSam } from './sam-rig.js';
import { setExpression, samBlink, samGlance, samWink } from './sam-expressions.js';
import { applyPose, armTo } from './sam-poses.js';
import { createProp } from './sam-props.js';
import {
  addProp, propIn, propMotion, burst, samWave, samPoint, samExplain,
  samReact, samCelebrate, samThink, samTurn, samNod, samShakeHead
} from './sam-animations.js';
import { samWalk, samRun, samPeek, samEnter, samExit, samSit, samClimb, samDrive } from './sam-movement.js';
import { samHoldProp, samReleaseProp, samSwipe, samTap, samType, samWrite, samCount, attachProp, releaseProp } from './sam-interactions.js';
import { setHand } from './sam-hands.js';

function propOptions(def) {
  const o = {};
  if (def.variant === 'falling') o.variant = 'falling';
  if (def.variant === 'empty') o.empty = true;
  if (def.variant === 'score') { o.percent = 82; o.label = '782'; }
  if (def.prop === 'gauge' && !o.label) { o.percent = 72; o.label = '72%'; }
  if (def.prop === 'percentage') { o.percent = 80; o.label = '80%'; }
  if (def.prop === 'phone') o.amount = def.name.includes('Low') ? '$42' : def.name.includes('Incoming') ? '+$500' : '$800';
  if (def.prop === 'chart') o.amount = def.variant === 'falling' ? '-18%' : '+24%';
  return o;
}

function buildScene(def, sam) {
  resetSam(sam, { expression: def.expression });
  const tl = makeTimeline({ paused: true });
  const side = def.side;
  const place = (x = def.samX, y = 335, scale = 1.02) =>
    setState(sam.root, { x, y, sx: scale, sy: scale, r: 0, opacity: 1 });
  const stage = (type = def.prop, o = {}) => {
    if (!type) return null;
    const prop = addProp(sam, type, {
      ...propOptions(def), layer: o.layer || 'back',
      x: o.x ?? def.propX, y: o.y ?? def.propY, scale: o.scale ?? def.propScale,
      ...(o.props || {})
    });
    propIn(tl, prop, { at: o.at ?? 0.1, style: o.style || (def.seed % 3 === 0 ? 'pop' : 'rise') });
    if (o.motion !== null) propMotion(tl, prop, o.motion ?? def.propMotion, { at: 0.95 });
    return prop;
  };
  const held = (type = def.prop, o = {}) => {
    const prop = createProp(type, { ...propOptions(def), ...(o.props || {}) });
    tl.add(samHoldProp(sam, prop, { side, scale: o.scale ?? 0.5, y: o.y ?? -38, pose: o.pose || 'hold' }), o.at ?? 0.05);
    return prop;
  };
  const blinkAt = at => tl.add(samBlink(sam), at);
  const head = (r = def.headTilt, at = 0.25) => tweenState(tl, sam.head, { r }, at, 0.42, 'sine.inOut');
  const A = def.action;

  if (A.startsWith('peek-')) {
    const edge = A.replace('peek-', '');
    if (edge === 'behind' || edge === 'doorway') {
      const scale = def.prop === 'door' ? 1.28 : def.prop === 'percentage' ? 1.3 : 1.32;
      stage(def.prop, { layer: 'front', x: 672, y: def.prop === 'door' ? 650 : 640, scale, motion: null });
      tl.add(samPeek(sam, 'behind', {
        from: [-300, 340], to: [edge === 'doorway' ? 255 : 190, 340], headTilt: 7
      }), 0.15);
    } else if (edge === 'pop') {
      stage('chart', { layer: 'front', x: 590, y: 925, scale: 1.55, motion: null });
      tl.add(samPeek(sam, 'bottom', { from: [330, 920], to: [330, 255], headTilt: -5 }), 0.15);
      burst(sam, tl, { at: 1.0, x: 590, y: 560 });
    } else if (edge === 'top') {
      stage('chart', { layer: 'front', x: 590, y: 800, scale: 1.5, motion: null });
      tl.add(samPeek(sam, 'top'), 0.12);
    } else {
      if (def.prop) stage(def.prop, { x: 770, y: 620, scale: 1.05 });
      tl.add(samPeek(sam, edge), 0.05);
    }
  }
  else if (A === 'walk-in' || A === 'walk-in-left') {
    place(300, 285);
    tl.add(samWalk(sam, { direction: A === 'walk-in' ? 'right' : 'left', fromX: A === 'walk-in' ? -40 : 640, distance: 470, steps: 4, duration: 2.15 }), 0);
    applyPose(tl, sam, 'wave', { at: 2.35, duration: 0.42, side });
    blinkAt(2.7);
  }
  else if (A === 'walk-to') {
    stage(def.prop, { x: 850, y: def.prop === 'car' ? 760 : 640, scale: def.prop === 'car' ? 1.05 : 0.95 });
    tl.add(samWalk(sam, { direction: 'right', fromX: 10, distance: 380, steps: 3, duration: 1.75 }), 0.05);
    applyPose(tl, sam, 'present', { at: 1.95, duration: 0.45, side });
    head(5, 1.95); blinkAt(2.25);
  }
  else if (A === 'walk-camera') {
    setState(sam.root, { x: 340, y: 360, sx: 0.7, sy: 0.7, opacity: 1 });
    tl.add(samWalk(sam, { direction: 'right', fromX: 340, distance: 0, steps: 4, duration: 2.1, y: 360 }), 0);
    tweenState(tl, sam.root, { sx: 1.06, sy: 1.06, y: 275 }, 0, 2.1, 'sine.inOut');
    applyPose(tl, sam, 'wave', { at: 2.25, duration: 0.42, side });
  }
  else if (A === 'run-in' || A === 'run-out') {
    if (A === 'run-in') {
      tl.add(samRun(sam, { direction: 'right', fromX: -120, distance: 660, duration: 1.45 }), 0);
      applyPose(tl, sam, 'celebrate', { at: 1.6, duration: 0.4 });
    } else {
      place(250, 285);
      tl.add(samRun(sam, { direction: 'right', fromX: 250, distance: 760, duration: 1.45 }), 0.25);
    }
  }
  else if (A === 'walk-away') {
    place(250, 285);
    if (def.expression === 'disappointed') applyPose(tl, sam, 'disappointed', { at: 0, duration: 0.4 });
    else applyPose(tl, sam, 'confident', { at: 0, duration: 0.4 });
    tl.add(samWalk(sam, { direction: 'right', fromX: 250, distance: 620, steps: 5, duration: 2.3 }), 0.45);
  }
  else if (A.startsWith('enter-') || A === 'exit-slide') {
    const dir = A.replace('enter-', '');
    if (A === 'exit-slide') { place(280, 285); applyPose(tl, sam, 'wave', { at: 0, duration: 0.4, side }); tl.add(samExit(sam, 'slide', { duration: 0.95 }), 0.7); }
    else { tl.add(samEnter(sam, dir, { duration: 0.95 }), 0); applyPose(tl, sam, 'explain', { at: 1.05, duration: 0.45, side }); }
    blinkAt(1.35);
  }
  else if (A === 'turn' || A === 'turn-point') {
    place(330, 285);
    if (def.prop) stage(def.prop, { x: 800, y: 620, scale: 1.05 });
    tl.add(samTurn(sam, { point: A === 'turn-point' }), 0.15);
    blinkAt(1.25);
  }
  else if (A === 'stop-walk') {
    stage('target', { x: 830, y: 610, scale: 1.0 });
    tl.add(samWalk(sam, { direction: 'right', fromX: 0, distance: 360, steps: 3, duration: 1.45 }), 0);
    applyPose(tl, sam, 'stop', { at: 1.55, duration: 0.3, side });
    tl.call(() => setExpression(sam, 'surprised'), null, 1.55);
    tweenState(tl, sam.root, { x: 372 }, 1.55, 0.16, 'power2.out');
    tweenState(tl, sam.root, { x: 360 }, 1.71, 0.22, 'sine.inOut');
  }
  else if (A.startsWith('pose:')) {
    place();
    if (def.prop) stage(def.prop, { layer: def.prop === 'chart' ? 'back' : 'back' });
    applyPose(tl, sam, A.slice(5), { at: 0.15, duration: 0.55, side, variant: def.seed % 3 });
    head(); blinkAt(1.15);
    if (A === 'pose:raised') burst(sam, tl, { at: 0.85, x: 430, y: 330 });
  }
  else if (A.startsWith('sit')) {
    if (A === 'sit-car') {
      place(300, 350, 0.98);
      stage('car', { layer: 'front', x: 540, y: 940, scale: 1.65, motion: null });
      tl.add(samDrive(sam, { y: 350, duration: 1.7 }), 0.15);
    } else if (A === 'sit-desk') {
      place(260, 330);
      stage('chair', { x: 464, y: 830, scale: 1.25, motion: null });
      stage('desk', { layer: 'front', x: 600, y: 1080, scale: 1.5, motion: null });
      stage('laptop', { layer: 'front', x: 575, y: 935, scale: 0.9, motion: null });
      tl.add(samSit(sam, { y: 330 }), 0.1);
      tl.add(samType(sam, null, { duration: 1.7 }), 0.75);
    } else {
      place(285, 300);
      stage('chair', { x: 489, y: 800, scale: 1.28, motion: null });
      if (def.prop && def.prop !== 'chair' && A !== 'sit-money') stage(def.prop, { x: 815, y: 630, scale: 0.98 });
      tl.add(samSit(sam, { y: 300 }), 0.1);
      if (A === 'sit-think') tl.add(samThink(sam, { side }), 0.8);
      else if (A === 'sit-phone') { const p = held('phone', { scale: 0.42, at: 0.75 }); tl.add(samTap(sam, p, { side }), 1.25); }
      else if (A === 'sit-money') { stage('cash', { x: 489, y: 1010, scale: 1.25, motion: 'pulse' }); applyPose(tl, sam, 'celebrate', { at: 0.85, duration: 0.45 }); }
      else { applyPose(tl, sam, 'explain', { at: 0.85, duration: 0.45, side }); blinkAt(1.4); }
    }
  }
  else if (A === 'crouch' || A === 'kneel') {
    place(270, 330);
    stage(def.prop, { x: 780, y: 760, scale: 1.12 });
    tweenState(tl, sam.root, { y: A === 'crouch' ? 455 : 430 }, 0.15, 0.55, 'power2.inOut');
    applyPose(tl, sam, A, { at: 0.15, duration: 0.55, side });
    head(6, 0.7); blinkAt(1.3);
  }
  else if (A === 'wave') {
    place(); tl.add(samWave(sam, side), 0.12); head(side === 'right' ? -4 : 4, 0.2);
  }
  else if (A.startsWith('point')) {
    place();
    if (def.prop) stage(def.prop, { x: side === 'left' ? 250 : 790, y: 610, scale: 1.08 });
    if (side === 'left') place(590, 285);
    const dir = A === 'point-left' ? 'left' : A === 'point-up' ? 'up' : A === 'point-down' ? 'down' : 'right';
    tl.add(samPoint(sam, dir, null, { side, variant: def.seed % 3 }), 0.18);
    if (A === 'point-viewer') { tweenState(tl, sam.root, { sx: 1.1, sy: 1.1 }, 0.5, 0.45, 'back.out(1.4)'); }
    blinkAt(1.25);
  }
  else if (A === 'present' || A === 'present-left') {
    place(side === 'left' ? 600 : def.samX, 285);
    stage(def.prop, { x: side === 'left' ? 285 : 785, y: def.prop === 'car' ? 760 : 625, scale: def.prop === 'car' ? 1.12 : 1.1 });
    applyPose(tl, sam, 'present', { at: 0.2, duration: 0.5, side });
    head(side === 'left' ? -5 : 5, 0.3); blinkAt(1.25);
  }
  else if (A === 'explain' || A === 'explain-both') {
    place(215,335);
    if (def.prop) stage(def.prop, { x: 805, y: 625, scale: 0.98 });
    tl.add(samExplain(sam, { side, both: A === 'explain-both', duration: 1.9 }), 0.15);
  }
  else if (A === 'count') {
    place(330, 285);
    tl.add(samCount(sam, Number(def.variant || 3), { side }), 0.15);
    blinkAt(1.7);
  }
  else if (['pinch','ok','thumbs-up','thumbs-down','stop','warning','shrug'].includes(A)) {
    place();
    if (def.prop) stage(def.prop, { scale: A === 'pinch' ? 0.8 : 1.02 });
    applyPose(tl, sam, A, { at: 0.18, duration: 0.5, side });
    head(); blinkAt(1.2);
    if (A === 'warning') tl.add(samShakeHead(sam), 0.85);
    if (A === 'thumbs-up') burst(sam, tl, { at: 0.85, x: 500, y: 420 });
  }
  else if (A === 'compare') {
    place(150, 300, 0.94);
    const second = def.prop === 'house' ? 'bank' : def.prop === 'bars' ? 'chart' : 'bars';
    stage(def.prop, { x: 565, y: 625, scale: 0.86, motion: 'pulse' });
    stage(second, { x: 880, y: 625, scale: 0.86, motion: 'float', at: 0.28 });
    applyPose(tl, sam, 'compare', { at: 0.25, duration: 0.55, side });
    tl.add(samGlance(sam, 'right'), 0.8);
    head(6, 0.9); blinkAt(1.45);
  }
  else if (A === 'blink' || A === 'blink-slow' || A === 'wink') {
    place(340, 270, 1.08);
    applyPose(tl, sam, 'explain', { at: 0.1, duration: 0.45, side });
    if (A === 'wink') tl.add(samWink(sam, side), 0.85);
    else {
      tl.add(samBlink(sam, A === 'blink-slow' ? { closeDuration: 0.22, openDuration: 0.3, hold: 0.18 } : {}), 0.85);
      tl.add(samBlink(sam), 1.55);
    }
    head(-3, 0.3);
  }
  else if (A === 'expression' || A === 'react' || A === 'think') {
    place();
    if (def.prop) stage(def.prop, { scale: 1.02 });
    if (A === 'think') tl.add(samThink(sam, { side }), 0.15);
    else if (A === 'react') tl.add(samReact(sam, def.expression, { side }), 0.3);
    else {
      applyPose(tl, sam, def.expression === 'disappointed' ? 'disappointed' : 'explain', { at: 0.18, duration: 0.5, side });
      head(); blinkAt(1.15);
      if (def.expression === 'proud') tl.add(samNod(sam), 0.85);
    }
  }
  else if (A.startsWith('look-')) {
    place(side === 'left' ? 590 : 280, 285);
    stage(def.prop, { x: side === 'left' ? 260 : 800, y: 600, scale: 1.05 });
    applyPose(tl, sam, 'point', { at: 0.18, duration: 0.45, side });
    tl.add(samGlance(sam, A.replace('look-', '')), 0.55);
    head(side === 'left' ? -8 : 8, 0.5); blinkAt(1.35);
  }
  else if (A === 'hold' || A === 'hold-up' || A === 'inspect') {
    place();
    held(def.prop, { pose: A === 'inspect' ? 'inspect' : A, scale: def.prop === 'phone' ? 0.44 : 0.52 });
    head(6, 0.45); blinkAt(1.3);
    if (A === 'hold-up') burst(sam, tl, { at: 0.95, x: 620, y: 430 });
  }
  else if (A === 'swipe' || A === 'tap-card') {
    place(230, 285);
    const terminal = stage('terminal', { layer: 'front', x: 800, y: 700, scale: 1.05, motion: null });
    const card = held(def.prop, { scale: 0.46, pose: 'swipe' });
    tl.add(samSwipe(sam, card, terminal, { side }), 0.65);
    tl.call(() => setExpression(sam, 'happy'), null, 1.95);
    blinkAt(2.15);
  }
  else if (A === 'atm-card' || A === 'withdraw' || A === 'deposit' || A === 'deposit-check') {
    place(215, 285);
    const big = stage(def.prop === 'check' ? 'bank' : def.prop, { x: 800, y: 630, scale: 1.08, motion: null });
    const itemType = A === 'deposit-check' ? 'check' : A === 'withdraw' ? 'cash' : A === 'deposit' ? 'cash' : 'debit-card';
    const item = held(itemType, { scale: 0.46, pose: 'hold' });
    if (A === 'withdraw' || A === 'deposit' || A === 'deposit-check') {
      tl.add(samReleaseProp(sam, item, { side, x: 800, y: 560, scale: 0.72, fromX: 560, fromY: 610, fromScale: 0.5 }), 1.0);
      if (A === 'withdraw') tl.call(() => setExpression(sam, 'excited'), null, 1.7);
    } else {
      tl.add(samTap(sam, big, { side, taps: 2 }), 0.8);
    }
    blinkAt(1.9);
  }
  else if (A === 'count-cash' || A === 'receive') {
    place();
    held('cash', { scale: 0.5, pose: 'hold' });
    if (A === 'count-cash') tl.add(samCount(sam, 4, { side: 'left' }), 0.65);
    else { applyPose(tl, sam, 'celebrate', { at: 0.8, duration: 0.45 }); burst(sam, tl, { at: 0.95, x: 620, y: 470 }); }
    blinkAt(1.8);
  }
  else if (A === 'write') {
    place(235, 300);
    stage(def.prop, { layer: 'front', x: 760, y: 760, scale: 1.0, motion: null });
    stage('desk', { layer: 'front', x: 620, y: 1040, scale: 1.45, motion: null });
    held('pen', { scale: 0.42, y: -22, pose: 'write' });
    tl.add(samWrite(sam, null, { side }), 0.65);
    blinkAt(2.2);
  }
  else if (A === 'celebrate') {
    place();
    if (def.prop) stage(def.prop, { scale: 1.08 });
    tl.add(samCelebrate(sam, { expression: def.expression }), 0.25);
  }
  else if (A === 'coin-piggy' || A === 'shake-prop' || A === 'pay-bill' || A === 'safe-open' || A === 'safe-deposit' || A === 'lock') {
    place(235, 285);
    const big = stage(def.prop, { x: 795, y: 660, scale: 1.12, motion: A === 'shake-prop' ? 'shake' : null });
    if (A === 'coin-piggy') {
      const coin = held('coin', { scale: 0.42, pose: 'hold-up' });
      tl.call(() => releaseProp(sam, coin, { x: 650, y: 470, scale: 0.55 }), null, 1.05);
      tweenState(tl, coin, { x: 780, y: 545, sx: 0.3, sy: 0.3, opacity: 0 }, 1.08, 0.5, 'power2.in');
      applyPose(tl, sam, 'celebrate', { at: 1.65, duration: 0.42 });
    } else if (A === 'pay-bill' || A === 'safe-deposit') {
      const cash = held('cash', { scale: 0.46 });
      tl.add(samReleaseProp(sam, cash, { side, x: 795, y: 600, scale: 0.66, fromX: 555, fromY: 610, fromScale: 0.48 }), 1.0);
      tl.call(() => setExpression(sam, 'relieved'), null, 1.75);
    } else if (A === 'lock') {
      held('key', { scale: 0.44, pose: 'hold-up' });
      propMotion(tl, big, 'pulse', { at: 1.15 });
    } else if (A === 'safe-open') {
      applyPose(tl, sam, 'present', { at: 0.3, duration: 0.5, side });
      burst(sam, tl, { at: 1.0, x: 795, y: 560 });
    } else {
      applyPose(tl, sam, 'hold', { at: 0.3, duration: 0.45, side });
      head(7, 0.7);
    }
    blinkAt(1.9);
  }
  else if (A === 'chart-grow' || A === 'chart-fall' || A === 'follow-chart') {
    place(205, 285);
    const chart = stage('chart', { layer: 'front', x: 735, y: 625, scale: 1.22, motion: null });
    tl.add(samPoint(sam, 'right', chart, { side }), 0.25);
    propMotion(tl, chart, A === 'chart-fall' ? 'shrink' : 'grow', { at: 0.85 });
    tl.add(samGlance(sam, A === 'chart-fall' ? 'down' : 'up-right'), 0.8);
    head(A === 'chart-fall' ? 7 : -6, 0.8);
    if (A === 'chart-grow') burst(sam, tl, { at: 1.35, x: 850, y: 430 });
    blinkAt(1.7);
  }
  else if (A === 'climb') {
    stage('steps', { x: 620, y: 900, scale: 1.55, motion: null });
    if (def.prop === 'steps') stage('chart', { x: 835, y: 430, scale: 0.82, motion: 'float' });
    tl.add(samClimb(sam, { fromX: 95, fromY: 430, distanceX: 330, rise: 245, duration: 2.0 }), 0.15);
    blinkAt(2.45);
  }
  else if (A === 'scroll-phone' || A === 'tap' || A === 'calculator') {
    place(255, 285);
    if (A === 'calculator') {
      const calc = stage('calculator', { layer: 'front', x: 790, y: 680, scale: 1.05, motion: null });
      tl.add(samTap(sam, calc, { side, taps: 4 }), 0.35);
      tl.call(() => setExpression(sam, 'confident'), null, 1.85);
    } else if (A === 'tap') {
      const prop = stage(def.prop, { layer: 'front', x: 795, y: 650, scale: 1.08, motion: null });
      tl.add(samTap(sam, prop, { side, taps: 3 }), 0.35);
    } else {
      const phone = held('phone', { scale: 0.44, pose: 'inspect' });
      armTo(tl, sam, 'left', { upper: -62, fore: -72, hand: 158, handType: 'point' }, 0.55, 0.4);
      for (let i = 0; i < 3; i++) {
        tweenState(tl, sam.leftForearm, { r: 88 }, 1.0 + i * 0.34, 0.16, 'sine.inOut');
        tweenState(tl, sam.leftForearm, { r: 66 }, 1.16 + i * 0.34, 0.16, 'sine.inOut');
      }
      head(6, 0.7);
    }
    blinkAt(2.0);
  }
  else if (A === 'type' || A === 'laptop-open' || A === 'laptop-close') {
    place(300, 310);
    stage('chair', { x: 504, y: 820, scale: 1.22, motion: null });
    const laptop = stage('laptop', { layer: 'front', x: 700, y: 900, scale: 1.05, motion: null });
    stage('desk', { layer: 'front', x: 620, y: 1050, scale: 1.5, motion: null });
    tl.add(samSit(sam, { y: 310 }), 0.1);
    if (A === 'type') tl.add(samType(sam, laptop, { duration: 1.9 }), 0.75);
    else {
      applyPose(tl, sam, 'present', { at: 0.7, duration: 0.45, side });
      tweenState(tl, laptop, { sy: A === 'laptop-close' ? 0.18 : 1.12, y: A === 'laptop-close' ? 985 : 885 }, 1.0, 0.65, 'power2.inOut');
      if (A === 'laptop-open') tweenState(tl, laptop, { sy: 1.05, y: 900 }, 1.65, 0.3, 'sine.out');
    }
    blinkAt(2.2);
  }
  else if (A === 'place-report') {
    place(250, 300);
    stage('desk', { layer: 'front', x: 650, y: 1030, scale: 1.5, motion: null });
    const report = held('report', { scale: 0.48 });
    tl.add(samReleaseProp(sam, report, { side, x: 760, y: 880, scale: 0.72, fromX: 570, fromY: 620, fromScale: 0.5 }), 1.0);
    applyPose(tl, sam, 'present', { at: 1.75, duration: 0.42, side });
  }
  else if (A === 'drive' || A === 'car-door' || A === 'enter-car' || A === 'exit-car') {
    if (A === 'drive') {
      place(300, 350, 0.98);
      stage('car', { layer: 'front', x: 540, y: 940, scale: 1.65, motion: 'float' });
      tl.add(samDrive(sam, { y: 350, duration: 2.0 }), 0.15);
    } else {
      stage('car', { layer: 'front', x: 650, y: 900, scale: 1.45, motion: null });
      if (A === 'car-door') {
        place(140, 330);
        applyPose(tl, sam, 'point', { at: 0.25, duration: 0.5, side });
        tweenState(tl, sam.root, { x: 185 }, 0.85, 0.45, 'sine.inOut');
      } else if (A === 'enter-car') {
        place(150, 300);
        tl.add(samWalk(sam, { direction: 'right', fromX: 150, distance: 285, steps: 2, duration: 1.15, y: 300 }), 0.1);
        tweenState(tl, sam.root, { y: 365 }, 1.3, 0.45, 'sine.inOut');
        applyPose(tl, sam, 'drive', { at: 1.3, duration: 0.45 });
      } else {
        place(435, 365, 0.98);
        applyPose(tl, sam, 'drive', { at: 0, duration: 0.01 });
        tweenState(tl, sam.root, { y: 300 }, 0.35, 0.45, 'sine.inOut');
        tl.add(samWalk(sam, { direction: 'left', fromX: 435, distance: 300, steps: 2, duration: 1.15, y: 300 }), 0.85);
        applyPose(tl, sam, 'wave', { at: 2.1, duration: 0.42, side });
      }
    }
    blinkAt(1.8);
  }
  else if (A === 'house-door') {
    stage('house', { x: 760, y: 650, scale: 1.25, motion: null });
    stage('door', { layer: 'front', x: 760, y: 760, scale: 0.92, motion: null });
    tl.add(samWalk(sam, { direction: 'right', fromX: 30, distance: 390, steps: 3, duration: 1.7 }), 0.1);
    applyPose(tl, sam, 'hold', { at: 1.9, duration: 0.45, side });
    burst(sam, tl, { at: 2.25, x: 760, y: 560 });
  }
  else if (A === 'final-reveal') {
    const prop = stage('checklist', { layer: 'front', x: 650, y: 620, scale: 1.22, motion: 'pulse' });
    tl.add(samPeek(sam, 'left', { to: [-35, 340], from: [-430, 340] }), 0.1);
    burst(sam, tl, { at: 1.05, x: 650, y: 500 });
    blinkAt(1.5);
  }
  else if (A === 'cta-exit') {
    place(300, 285);
    tl.add(samWave(sam, side), 0.1);
    tl.add(samWalk(sam, { direction: 'right', fromX: 300, distance: 640, steps: 5, duration: 2.25 }), 1.55);
  }
  else {
    place();
    if (def.prop) stage(def.prop, { scale: 1.05 });
    tl.add(samExplain(sam, { side, duration: 1.9 }), 0.15);
    blinkAt(1.4);
  }

  // A short settle so the final pose is readable in previews/contact sheets.
  tl.to({}, { duration: 0.35 }, Math.max(tl.duration(), def.duration));
  sam.currentScene = def.id;
  return tl;
}

export const SAM_SCENES = {};
for (const def of SCENE_DATA) {
  SAM_SCENES[def.id] = {
    ...def,
    create(sam, context = {}) { return buildScene(def, sam); }
  };
}
export function getScene(id) {
  const key = String(id).startsWith('SCENE_') ? String(id) : `SCENE_${String(id).padStart(3,'0')}`;
  return SAM_SCENES[key] || null;
}
export function listScenes(category) {
  return SCENE_DATA.filter(d => !category || d.category === category)
    .map(d => ({ id: d.id, name: d.name, category: d.category }));
}
export function playScene(sam, id, options = {}) {
  const scene = getScene(id);
  if (!scene) throw new Error(`Unknown Sam scene: ${id}`);
  const tl = scene.create(sam, options);
  sam.activeTimeline = tl;
  if (options.speed) tl.timeScale(options.speed);
  if (options.autoplay !== false) tl.play(0);
  return tl;
}
export { CATEGORIES, SCENE_DATA };
