// REEL 01 PRO v3 — "$100/month habit" (30 s, vertical 1080x1920)
// LOCKED Sam: full-cartoon teal rig (sam.js), NOT stickman. No AI images/video.
// v3 fixes vs v2 (Manoj: "excellent" + corrections):
//  1. FACE TURNING: head turns (rotate + squash about the neck pivot, no
//     redraw) at the story beats — down at the wallet when worried, to
//     the jar on the drops, up at the chart as it bends, back to camera
//     smiling for the payoff.
//  2. POSITION: Sam's feet now plant ON the floor (v2 floated 31px above
//     it: SAMY 993 -> 1024, soles at rig +476 = world 1500); walk shot
//     Sam is 1.25x, payoff shot 1.3x, full body in frame, head never
//     cropped at the top.
//  3. WALLET MATCHES THE SCRIPT: wallet in hand only in the worried
//     opening (shot 0); put away for the drops (coins only, shrinking
//     3 -> 2 -> 1 -> 0) and for the chart/payoff (hands free).
//  4. NATURAL WALK: legs are separate layers pivoted at the hips, driven
//     by the engine's planted-foot walk — feet plant and lift in turn,
//     no foot skate, torso sways at step rate, bob matches the steps.
//  5. JAR PLACE: the jar moved to Sam's COINS hand (screen right, x=660),
//     on a table at arm's reach; the coin arcs from his palm to the jar
//     mouth and falls IN, eyeline + hand + coin all line up.
//  6. LIP-SYNC: mouth from the VO envelope (MOUTH, 900 frames, faster-
//     whisper RMS gated by word intervals); captions are the REAL whisper
//     words (WORDS, film time) — v2's captions were estimated sentences
//     that did not match the VO ("A hundred dollars..." vs "$100 a month").
//  7. TEXT: hook lines moved off the hair (shot 0 y=150/270), shot 1
//     line moved up (y=200), shot 6 shows only "$36,000" (the "$85,997"
//     line moved to the shot where the VO says it), shot 7's invisible
//     "After 30 years." line removed (it was off-screen in v2).
//  8. CTA (locked rule — no channel name anywhere): shot 8 ends with
//     "Follow the channel for more money tips" as on-screen text only
//     (the VO has no CTA; vo-v3.mp3 cuts the old "Follow me!" line).
//     Narration, captions and on-screen text name no channel.
//  9. HEAD-NECK SEAM: see sam.js — one breathing transform for the whole
//     puppet, turns about the neck pivot, neck bridge baked into the torso.
// Repo use (Manoj: "intelligently use the repos"): stickman engine for
// the Sam puppet + camera + assembly (it hosts the exact-image rig);
// faster-whisper tiny for captions + lip-sync timings; the code-drawn
// chart keeps the animate-math look (live tracker dot + live balance
// readout) with no extra render pass; ffmpeg/Kdenlive-style loudnorm for
// -18 LUFS. Motion Canvas / make-the-film / Three.js were NOT used here:
// the chart is already the animate-math look, and neither can host the
// exact-image Sam puppet — forcing them would add render time for no gain.
const NAVY = '#0A1628', GOLD = '#F5B942', GREEN = '#3ECF6E', WHITE = '#FFFFFF',
      PANEL = '#10233F', FLOOR = '#081120', GREY = '#8A97AD';
const FV = y => 100 * (((1 + 0.07 / 12) ** (12 * y) - 1) / (0.07 / 12));
const fmt = n => '$' + Math.round(n).toLocaleString('en-US');
const SAMX = 560, SAMY = 1024; // feet (soles, rig +476) plant on the floor at world 1500
const JAR = [660, 1240]; // coin jar on the table, under Sam's COINS hand (screen right)
const DROPS = [5.5, 6.2, 14.5]; // Sam stands at x=480 for every drop
const PALM = [601, 1031]; // coins hand (left palm) when Sam is at x=480, y=1024
// ---- narration: REAL faster-whisper words (film time) + mouth envelope ----
// (injected from vo-timings.json: 56 words, 900-frame RMS envelope)
const WORDS = [{"t0":0.5,"t1":1.06,"w":"$100","num":true},{"t0":1.06,"t1":1.32,"w":"a","num":false},{"t0":1.32,"t1":1.58,"w":"month","num":false},{"t0":1.58,"t1":2.04,"w":"becomes","num":false},{"t0":2.04,"t1":2.56,"w":"a","num":false},{"t0":2.56,"t1":4.38,"w":"$122,000.","num":true},{"t0":4.96,"t1":5.22,"w":"That's","num":false},{"t0":5.22,"t1":5.56,"w":"just","num":false},{"t0":5.56,"t1":6.4,"w":"$1,200","num":true},{"t0":6.4,"t1":6.62,"w":"a","num":false},{"t0":6.62,"t1":7.0,"w":"year.","num":false},{"t0":7.42,"t1":7.5,"w":"The","num":false},{"t0":7.46,"t1":7.64,"w":"same","num":false},{"t0":7.64,"t1":8.04,"w":"amount","num":false},{"t0":8.04,"t1":8.56,"w":"every","num":false},{"t0":8.56,"t1":8.82,"w":"month","num":false},{"t0":8.82,"t1":9.16,"w":"for","num":false},{"t0":9.16,"t1":9.56,"w":"30","num":true},{"t0":9.56,"t1":10.18,"w":"years.","num":false},{"t0":10.64,"t1":10.72,"w":"At","num":false},{"t0":10.7,"t1":10.9,"w":"first,","num":false},{"t0":11.14,"t1":11.26,"w":"it","num":false},{"t0":11.26,"t1":11.48,"w":"grows","num":false},{"t0":11.48,"t1":11.94,"w":"slowly.","num":false},{"t0":12.36,"t1":12.52,"w":"Your","num":false},{"t0":12.52,"t1":12.78,"w":"money","num":false},{"t0":12.78,"t1":13.14,"w":"earns","num":false},{"t0":13.14,"t1":13.4,"w":"a","num":false},{"t0":13.4,"t1":13.58,"w":"little","num":false},{"t0":13.58,"t1":13.88,"w":"money,","num":false},{"t0":14.34,"t1":14.42,"w":"but","num":false},{"t0":14.42,"t1":14.76,"w":"then","num":false},{"t0":14.76,"t1":15.0,"w":"that","num":false},{"t0":15.0,"t1":15.38,"w":"money","num":false},{"t0":15.38,"t1":15.66,"w":"starts","num":false},{"t0":15.66,"t1":15.96,"w":"earning","num":false},{"t0":15.96,"t1":16.28,"w":"money","num":false},{"t0":16.28,"t1":16.8,"w":"too,","num":false},{"t0":16.96,"t1":17.12,"w":"and","num":false},{"t0":17.12,"t1":17.34,"w":"the","num":false},{"t0":17.34,"t1":17.54,"w":"curve","num":false},{"t0":17.54,"t1":18.04,"w":"bends","num":false},{"t0":18.04,"t1":18.54,"w":"upward.","num":false},{"t0":19.04,"t1":19.68,"w":"That's","num":false},{"t0":19.68,"t1":20.22,"w":"compounding.","num":false},{"t0":20.22,"t1":20.84,"w":"After","num":false},{"t0":20.84,"t1":21.14,"w":"30","num":true},{"t0":21.14,"t1":21.6,"w":"years,","num":false},{"t0":21.9,"t1":21.98,"w":"you","num":false},{"t0":21.9,"t1":22.1,"w":"put","num":false},{"t0":22.1,"t1":22.5,"w":"in","num":false},{"t0":22.5,"t1":23.86,"w":"$36,000.","num":true},{"t0":24.48,"t1":24.7,"w":"Growth","num":false},{"t0":24.7,"t1":25.06,"w":"added","num":false},{"t0":25.06,"t1":25.46,"w":"almost","num":false},{"t0":25.46,"t1":27.08,"w":"$86,000.","num":true}];
const MOUTH = [0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.14,0.35,0.58,0.73,0.86,0.96,1.0,0.95,0.91,0.86,0.91,0.95,1.0,1.0,1.0,1.0,1.0,0.98,0.89,0.77,0.69,0.7,0.74,0.76,0.76,0.76,0.75,0.72,0.64,0.52,0.41,0.34,0.35,0.4,0.47,0.49,0.47,0.49,0.58,0.72,0.8,0.8,0.75,0.7,0.67,0.65,0.61,0.57,0.53,0.54,0.58,0.65,0.67,0.66,0.63,0.62,0.6,0.57,0.55,0.58,0.6,0.58,0.53,0.54,0.62,0.7,0.72,0.75,0.8,0.84,0.82,0.79,0.75,0.68,0.57,0.47,0.42,0.41,0.46,0.56,0.68,0.76,0.77,0.71,0.59,0.46,0.4,0.4,0.45,0.5,0.58,0.67,0.72,0.7,0.61,0.52,0.43,0.37,0.39,0.48,0.62,0.72,0.75,0.74,0.69,0.62,0.54,0.52,0.53,0.56,0.58,0.58,0.58,0.55,0.51,0.47,0.43,0.39,0.24,0.12,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.18,0.44,0.72,0.79,0.72,0.68,0.72,0.86,0.94,0.86,0.66,0.45,0.34,0.3,0.3,0.32,0.35,0.39,0.41,0.44,0.54,0.7,0.86,0.96,1.0,0.95,0.81,0.62,0.54,0.6,0.73,0.79,0.8,0.77,0.74,0.68,0.65,0.68,0.74,0.8,0.81,0.78,0.71,0.62,0.54,0.47,0.44,0.42,0.42,0.43,0.45,0.47,0.45,0.41,0.37,0.34,0.32,0.31,0.31,0.31,0.31,0.31,0.3,0.2,0.1,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.25,0.52,0.83,0.86,0.87,0.85,0.87,0.89,0.89,0.88,0.85,0.82,0.78,0.75,0.71,0.62,0.49,0.38,0.32,0.3,0.3,0.3,0.31,0.36,0.47,0.62,0.72,0.71,0.63,0.64,0.75,0.86,0.9,0.88,0.84,0.8,0.75,0.68,0.61,0.54,0.46,0.38,0.33,0.31,0.31,0.31,0.31,0.34,0.39,0.44,0.43,0.38,0.34,0.32,0.32,0.35,0.46,0.64,0.81,0.91,0.88,0.81,0.71,0.64,0.58,0.53,0.49,0.47,0.47,0.45,0.42,0.38,0.35,0.35,0.36,0.37,0.36,0.34,0.32,0.3,0.3,0.3,0.3,0.3,0.3,0.2,0.1,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.17,0.48,0.81,0.97,1.0,0.98,0.86,0.7,0.56,0.35,0.17,0.0,0.0,0.0,0.0,0.13,0.27,0.47,0.63,0.82,0.96,0.96,0.85,0.7,0.58,0.54,0.53,0.54,0.57,0.69,0.84,0.97,1.0,0.91,0.75,0.55,0.43,0.38,0.35,0.33,0.32,0.21,0.1,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.17,0.33,0.5,0.52,0.58,0.73,0.88,0.98,0.97,0.93,0.87,0.82,0.74,0.63,0.54,0.51,0.56,0.65,0.73,0.74,0.71,0.66,0.59,0.53,0.49,0.46,0.44,0.44,0.48,0.62,0.8,0.94,1.0,1.0,1.0,1.0,0.96,0.93,0.88,0.82,0.73,0.64,0.6,0.56,0.52,0.44,0.37,0.32,0.21,0.1,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.18,0.43,0.75,0.9,0.94,0.87,0.75,0.64,0.54,0.46,0.41,0.44,0.53,0.64,0.73,0.81,0.81,0.71,0.55,0.48,0.54,0.66,0.73,0.73,0.7,0.65,0.61,0.59,0.56,0.52,0.48,0.45,0.46,0.54,0.67,0.77,0.76,0.65,0.52,0.45,0.45,0.54,0.68,0.81,0.85,0.8,0.73,0.68,0.66,0.66,0.67,0.66,0.62,0.56,0.51,0.45,0.4,0.39,0.42,0.51,0.62,0.76,0.87,0.93,0.9,0.8,0.65,0.5,0.39,0.33,0.31,0.31,0.31,0.31,0.31,0.21,0.1,0.0,0.11,0.24,0.38,0.41,0.42,0.4,0.37,0.36,0.38,0.45,0.6,0.79,0.94,0.98,0.94,0.83,0.69,0.52,0.42,0.36,0.35,0.33,0.35,0.42,0.54,0.63,0.69,0.72,0.74,0.74,0.7,0.64,0.57,0.51,0.45,0.44,0.51,0.67,0.75,0.69,0.52,0.39,0.36,0.39,0.41,0.39,0.37,0.34,0.33,0.33,0.22,0.11,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.25,0.55,0.86,0.9,0.82,0.67,0.52,0.45,0.47,0.48,0.46,0.4,0.35,0.34,0.38,0.48,0.62,0.77,0.84,0.82,0.69,0.57,0.46,0.42,0.4,0.39,0.37,0.36,0.35,0.34,0.34,0.33,0.32,0.31,0.3,0.3,0.3,0.3,0.3,0.3,0.3,0.3,0.3,0.3,0.3,0.33,0.43,0.61,0.75,0.76,0.63,0.55,0.54,0.54,0.46,0.38,0.45,0.67,0.89,1.0,1.0,0.94,0.86,0.76,0.73,0.79,0.89,0.98,1.0,1.0,0.96,0.9,0.8,0.68,0.57,0.49,0.45,0.43,0.28,0.14,0.0,0.0,0.0,0.0,0.0,0.0,0.11,0.29,0.53,0.72,0.83,0.86,0.85,0.82,0.79,0.74,0.7,0.67,0.63,0.55,0.47,0.39,0.35,0.33,0.37,0.51,0.72,0.89,0.94,0.85,0.73,0.64,0.57,0.53,0.5,0.5,0.51,0.52,0.55,0.62,0.69,0.7,0.62,0.51,0.45,0.44,0.46,0.5,0.59,0.67,0.76,0.8,0.79,0.71,0.6,0.55,0.54,0.57,0.6,0.64,0.65,0.63,0.57,0.5,0.44,0.39,0.25,0.12,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.32,0.65,0.98,1.0,1.0,0.91,0.74,0.55,0.48,0.52,0.6,0.73,0.83,0.9,0.86,0.8,0.71,0.63,0.57,0.53,0.54,0.59,0.66,0.72,0.75,0.74,0.67,0.56,0.45,0.38,0.34,0.32,0.31,0.3,0.32,0.38,0.48,0.6,0.7,0.74,0.74,0.7,0.67,0.64,0.61,0.56,0.53,0.51,0.52,0.56,0.62,0.65,0.6,0.5,0.44,0.41,0.42,0.45,0.5,0.53,0.55,0.54,0.54,0.52,0.47,0.43,0.38,0.35,0.33,0.33,0.32,0.31,0.3,0.3,0.3,0.3,0.3,0.3,0.3,0.3,0.2,0.1,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0];
function yearAt(t) {
  if (t < 7) return 0;
  if (t < 10) return lerp(1, 10, ease(seg(t, 7, 10)));
  if (t < 13.9) return lerp(10, 12, seg(t, 10, 13.9));
  if (t < 16.6) return lerp(12, 14, seg(t, 13.9, 16.6));
  if (t < 20.1) return lerp(14, 30, ease(seg(t, 16.6, 20.1)));
  return 30;
}
const cX = y => 140 + (y / 30) * 800, cY = v => 650 - (v / 130000) * 420;
// coin: arcs from the palm to the jar mouth, then falls IN the jar.
// (v2's coin teleported from the palm (655,979) to a jar on the wrong side
// (320,1240) — it never touched his hand and could land on his torso.)
function coinPos(t) {
  for (const t0 of DROPS) {
    if (t >= t0 - 0.45 && t <= t0) {
      const u = ease(seg(t, t0 - 0.45, t0));
      return [lerp(PALM[0], JAR[0], u), lerp(PALM[1], JAR[1] - 65, u) - Math.sin(u * Math.PI) * 40];
    }
    if (t > t0 && t <= t0 + 0.35) {
      return [JAR[0], JAR[1] - 65 + 70 * Math.pow(seg(t, t0, t0 + 0.35), 2)];
    }
  }
  return null;
}
// walk-in for shot 2 (7.0-9.4s): Sam enters from the left, planted feet,
// 6 steps over 360px, 1.25x so he reads big in frame
const WALK = makeWalk({ pts: [[180, 1500], [540, 1500]], t0: 7.0, t1: 9.4, steps: 6, s: 1.25 });
function sam(t) {
  let x = SAMX, y = SAMY, s = 1;
  if (t >= 4.6 && t < 7.0) x = 480;          // at the jar for the drops
  if (t >= 13.9 && t < 16.6) x = 480;        // at the jar for the second drop
  if (t >= 26.8) { s = 1.3; y = 881; }       // payoff close-up, feet stay on the floor
  const p = {
    x, y, s, face: 1, breath: t * 2,
    blink: blinkAt(t, [1.2, 5, 9, 12.5, 17, 21.5, 25, 28]),
    brow: kf(t, [[0, .7], [4.6, .7], [7, .5], [10, .4], [13.9, .2], [16.6, 0], [20, .1], [24, 0], [30, 0]]),
    sad: kf(t, [[0, .8], [4.6, .8], [7, .5], [13.9, .2], [16.6, 0], [30, 0]]),
    mouth: kf(t, [[0, -.6], [4.6, -.6], [7, -.3], [10, -.2], [13.9, .1], [16.6, .3], [20, .5], [24, .7], [30, .7]]),
    // HEAD TURNS (rotate about the neck pivot in sam.js):
    // down at the wallet while worried -> to the jar on each drop ->
    // up at the chart as it bends -> back to camera, relieved, for the payoff
    turn: kf(t, [[0, -.35], [4.6, -.35], [5.2, .8], [5.9, .8], [6.4, .3], [7, .5], [9.4, .5], [10, 0], [13.9, .3], [14.2, .8], [14.8, .8], [15.5, 0], [16.6, -.2], [20.1, -.3], [22, -.3], [24, .2], [25.5, 0], [30, 0]]),
    headY: kf(t, [[0, 6], [4.6, 6], [5.2, 2], [7, 0], [10, -2], [13.9, 0], [14.5, 2], [16.6, -6], [20.1, -8], [24, -8], [25.5, 0], [30, 0]]),
    tilt: kf(t, [[0, .05], [7, 0], [16.6, -.03], [24, -.05], [30, -.05]]),
    open: MOUTH[Math.min(899, Math.floor(t * 30))] || 0, // lip-sync from the VO envelope
    laugh: t > 20.5 ? 1 : 0,
    // WALLET / COINS per shot (matches the script):
    // shot 0 worried opening: wallet in hand, 3 coins. Drops: wallet put
    // away, coins only, shrinking 3->2->1->0. Chart/payoff: hands free.
    wallet: t < 4.6,
    coinsN: t < 5.5 ? 3 : t < 6.2 ? 2 : t < 14.5 ? 1 : 0
  };
  // walk-in, shot 2 only: planted feet, stepping legs, torso sway
  if (t >= 7.0 && t < 9.5) {
    const w = WALK.at(t);
    p.x = w.c[0]; p.y = 905; p.s = 1.25; // feet (soles) at world 1500
    walkPose(p, w, { arms: false });
    p.wallet = false; p.coinsN = 1;
    const ph = (w.U * 6) % 1;
    p.sway = 0.015 * Math.sin(ph * 2 * Math.PI);
  }
  if (t >= 9.4 && t < 10.0) { p.x = 540; p.y = 905; p.s = 1.25; p.wallet = false; p.coinsN = 1; }
  return p;
}
function txt(s, x, y, size, col, weight = 800) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.font = `${weight} ${size}px Arial, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore();
}
function drawChart(x) {
  x.fillStyle = PANEL; x.fillRect(90, 180, 900, 520);
  x.strokeStyle = GOLD; x.lineWidth = 6; x.strokeRect(90, 180, 900, 520);
  x.strokeStyle = 'rgba(255,255,255,.14)'; x.lineWidth = 2;
  for (const v of [40000, 80000, 120000]) { x.beginPath(); x.moveTo(140, cY(v)); x.lineTo(940, cY(v)); x.stroke(); }
  const yr = yearAt(window._T);
  x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = 5; x.beginPath(); x.moveTo(cX(0), cY(0));
  for (let y = 0; y <= yr; y += 0.5) x.lineTo(cX(y), cY(1200 * y)); x.stroke();
  x.strokeStyle = GOLD; x.lineWidth = 9; x.lineJoin = 'round'; x.beginPath(); x.moveTo(cX(0), cY(0));
  for (let y = 0; y <= yr; y += 0.5) x.lineTo(cX(y), cY(FV(y))); x.stroke();
  x.fillStyle = GOLD; x.beginPath(); x.arc(cX(yr), cY(FV(yr)), 11, 0, 7); x.fill();
  x.fillStyle = GREY; x.font = '28px Arial, sans-serif'; x.textAlign = 'left'; x.textBaseline = 'middle';
  x.fillText('$0', 150, 662); x.fillText('$120,000', 150, 262);
}
function drawJar(x) {
  const n = Math.min(8, Math.floor(yearAt(window._T)));
  // table at arm's reach under the jar, legs down to the floor
  x.fillStyle = '#1B2F52'; x.fillRect(510, 1290, 280, 26);
  x.fillStyle = '#14233E'; x.fillRect(530, 1316, 22, 184); x.fillRect(748, 1316, 22, 184);
  x.fillStyle = 'rgba(255,255,255,.16)'; x.beginPath(); x.roundRect(JAR[0] - 55, JAR[1] - 10, 110, 120, 14); x.fill();
  x.strokeStyle = 'rgba(255,255,255,.5)'; x.lineWidth = 4; x.beginPath(); x.roundRect(JAR[0] - 55, JAR[1] - 10, 110, 120, 14); x.stroke();
  for (let i = 0; i < n; i++) {
    x.fillStyle = GOLD; x.beginPath();
    x.arc(JAR[0] - 32 + (i % 4) * 22, JAR[1] + 88 - Math.floor(i / 4) * 24, 10, 0, 7); x.fill();
  }
}
// word-by-word captions (REAL whisper words): last up to 4 spoken words,
// current word in gold if a number, otherwise bold white; earlier words dimmed.
function drawCaptions(t) {
  let cur = null, idx = -1;
  for (let i = 0; i < WORDS.length; i++) if (t >= WORDS[i].t0 && t <= WORDS[i].t1 + 0.08) { cur = WORDS[i]; idx = i; }
  if (!cur) return;
  const win = WORDS.slice(Math.max(0, idx - 3), idx + 1);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textBaseline = 'middle';
  let widths = win.map(w => {
    ctx.font = `${w === cur ? 800 : 600} ${w === cur ? 64 : 54}px Arial, sans-serif`;
    return ctx.measureText(w.w + ' ').width;
  });
  let total = widths.reduce((a, b) => a + b, 0), cx = 540 - total / 2;
  ctx.fillStyle = 'rgba(10,22,40,.72)';
  ctx.beginPath(); ctx.roundRect(540 - total / 2 - 26, 1592, total + 52, 96, 48); ctx.fill();
  for (let i = 0; i < win.length; i++) {
    const w = win[i];
    ctx.font = `${w === cur ? 800 : 600} ${w === cur ? 64 : 54}px Arial, sans-serif`;
    ctx.textAlign = 'left';
    ctx.fillStyle = w === cur ? (w.num ? GOLD : WHITE) : 'rgba(255,255,255,.62)';
    ctx.fillText(w.w, cx, 1640);
    cx += widths[i];
  }
  ctx.restore();
}
FILM = {
  dur: 30, cuts: [0, 138, 210, 300, 417, 498, 603, 720, 804, 900], fadeIn: .5, fadeOut: .6,
  cam(s, u, t) {
    const C = [
      { x: 560, y: 990, z: 2.3, b: [18, 12, 0] },
      { x: 470, y: 1150, z: 1.7, b: [10, 5, 0] },
      { x: 540, y: 1000, z: 1.05, b: [3, .6, 0] },
      { x: 540, y: 440, z: 1.25, b: [6, 2, 0] },
      { x: 560, y: 1100, z: 1.6, b: [10, 5, 0] },
      { x: 540, y: 440, z: 1.9, b: [12, 7, 0] },
      { x: 540, y: 1150, z: 1.5, b: [10, 5, 0] },
      { x: 560, y: 1000, z: 2.2, b: [14, 9, 0] },
      { x: 540, y: 1000, z: 1.0, b: [3, .6, 0] }
    ][s];
    return { x: C.x + Math.sin(t * .5) * 16, y: C.y, z: C.z * (1 + u * .06), b: C.b };
  },
  warm(t) { return seg(t, 24, 26) * .5; },
  draw(t, cam, shot, u) {
    window._T = t;
    const showPanel = [2, 3, 5, 8].includes(shot), showSam = ![3, 5].includes(shot),
          showJar = [1, 2, 4, 6, 8].includes(shot); // shot 7 excluded: the caption pill covers the jar there
    const bg = layer('bg', cam, .35);
    bg.fillStyle = NAVY; bg.fillRect(-1500, -1500, 4000, 4000);
    bg.fillStyle = FLOOR; bg.fillRect(-1500, 1500, 4000, 1000);
    bg.fillStyle = GOLD; bg.fillRect(-1500, 1496, 4000, 5);
    const ch = layer('chart', cam); if (showPanel) drawChart(ch);
    // jar + table sit BEHIND Sam (mid layer): he stands in front of the
    // table, so the jar never overlaps his body in front and the table
    // legs never cover his shoes. The falling coin (act layer) stays
    // visible through the jar's glass as it drops in.
    const md = layer('mid', cam); if (showJar) drawJar(md);
    const a = layer('act', cam);
    let hp = null;
    if (showSam) {
      const sp = sam(t);
      a.fillStyle = 'rgba(0,0,0,.35)'; a.beginPath(); a.ellipse(sp.x, 1500, 150 * sp.s, 22, 0, 0, 7); a.fill();
      hp = drawSam(a, sp);
    }
    const cp = coinPos(t);
    if (cp) {
      a.fillStyle = GOLD; a.beginPath(); a.arc(cp[0], cp[1], 16, 0, 7); a.fill();
      a.strokeStyle = '#B97F1E'; a.lineWidth = 3; a.beginPath(); a.arc(cp[0], cp[1], 11, 0, 7); a.stroke();
      // (no contact() here: the coin is only AT the palm at the toss start
      // (t0-0.45) and then arcs away — a standing contact would fail the
      // 3px audit. Palm/coin alignment is verified visually in the stills.)
    }
    const f = layer('fg', cam);
    comp([['bg', cam.b[0]], ['chart', cam.b[1]], ['mid', cam.b[2]], ['act', 0], ['fg', cam.b[2]]]);
    const yr = yearAt(t), val = FV(yr);
    // text positions fixed so no line touches Sam's hair (v2: shot 0 lines
    // at y=240/380 ran through the hair spikes; shot 1 line at y=300 sat
    // on the hair; shot 7's "After 30 years." at y=1520 was off-screen)
    if (shot === 0) { txt('$100 A MONTH', 540, 150, 110, GOLD); txt('BECOMES $122,000', 540, 270, 92, WHITE); }
    if (shot === 1) { txt('Just $1,200 a year.', 540, 200, 72, WHITE); }
    if (shot === 2) { txt('YEAR ' + Math.max(1, Math.round(yr)), 540, 300, 100, GOLD); txt('Every month. For 30 years.', 540, 430, 56, WHITE); }
    if (shot === 3) { txt(fmt(val), 540, 300, 96, GOLD); txt('At first, it grows slowly.', 540, 800, 64, WHITE); }
    if (shot === 4) { txt('Your money earns money.', 540, 300, 68, WHITE); }
    if (shot === 5) { txt(fmt(val), 540, 300, 110, GOLD); txt("That's compounding.", 540, 800, 72, GREEN); }
    if (shot === 6) { txt('After 30 years,', 540, 180, 56, WHITE); txt('You put in $36,000.', 540, 280, 76, GOLD); }
    if (shot === 7) { txt('$122,000', 540, 260, 150, GOLD); }
    if (shot === 8) {
      // CTA: no channel name anywhere (locked rule). On-screen text only,
      // after the last caption word ends (27.08s) — the VO has no CTA.
      if (t > 27.3) txt('Follow the channel for more money tips', 540, 1460, 48, GOLD);
      txt('Illustrative: 7% avg annual return, not guaranteed.', 540, 1700, 30, GREY);
      txt('Educational only, not financial advice.', 540, 1752, 30, GREY);
    }
    if (shot !== 8) drawCaptions(t);
  },
  plants() { return {}; }
};
say(0.4, 'pop1'); say(1.3, 'pop2'); say(5.5, 'coin'); say(6.2, 'coin');
say(7.0, 'swish'); say(14.5, 'coin'); say(16.6, 'riser'); say(17.8, 'whoosh'); say(24.6, 'pour'); say(25.6, 'popbig');
