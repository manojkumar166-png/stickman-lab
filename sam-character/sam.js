// ===== WEALTH VISUALIZED: SAM v3 — EXACT-IMAGE PUPPET, 2026-12-07 =====
// Manoj: "i want exactly as him" — NOT a redraw. Sam IS the exact reference
// image, cut out pixel-for-pixel (navy background removed), split into
// animatable layers and puppet-animated in code:
//   sam-torso-wallet.png   — exact torso, wallet in hand (shots where the
//                            script has him holding it)
//   sam-torso-nowallet.png — exact torso, wallet inpainted away with a
//                            diffusion fill of the surrounding hoodie
//                            (hand kept, soft shadow kept); used when the
//                            script does NOT have money in hand
//   sam-head-v3.png        — exact head/hair/face, crop (230,50)-(820,605)
//                            of the ref, bottom 10px feathered; the neck
//                            bridge (ref x490-570, y555-600) is baked into
//                            the torsos so the join can never gap
//   sam-leg-L.png / sam-leg-R.png — exact legs/feet, crops of the ref,
//                            pivoted at the hips for a real walk
//   sam-coins.png          — exact gold coins, crop (830,780)-(980,900)
// Reference: media-generation-sam-option-3-fixed-...webp (1120x2240).
// Rig mapping: ref height 2240 -> 788 rig units (K=788/2240=0.3518),
// feet (shoe soles) at rig y+476, body top at -288. Head centre ref
// (525,345) -> rig (-12,-167). Eyes ref (460,380)/(640,380), mouth
// ref (550,515).
// v3 fixes vs v2:
//  * HEAD-NECK SEAM (Manoj: head floated away from the neck): v2's head
//    bobbed br*2 while the body breathing scale moved the neck the
//    OPPOSITE way (a 6.5 rig-px separation at the join), and the head's
//    bottom edge (a straight cut at ref y=640, over the collar) slid
//    across the chest when the head looked around. v3 applies ONE
//    breathing transform to the WHOLE puppet (head+torso+legs, anchored
//    at the feet), so head and body can never separate; head turns
//    rotate about the NECK pivot (head-local (0,90), ref ~(525,600))
//    with only +/-4 rig px of translation, and the head layer ends at
//    ref y=605 feathered over the neck bridge baked into the torso.
//  * LIP-SYNC: mouth opens/closes from the VO envelope (p.open, from
//    faster-whisper RMS per frame). The mouth is drawn INSIDE the exact
//    smile in his own lip colours (outer #964638, inner #6E2D23, thin
//    upper-teeth strip) — tested on stills at open 0/0.3/0.6/1.0. At
//    open<0.08 nothing is drawn (the exact smile stays untouched).
//    v2's dark ellipse OVER the smile read as a moustache; this one does not.
//  * WALK: legs are separate layers pivoted at the hips (-41,204) and
//    (25,204). Foot targets come from the engine's planted-foot walk
//    (p.feet, +22 to undo the stickman rig offset); each leg rotates to
//    its planted foot and shortens (scale<=1) like a bent knee when the
//    foot lifts. Torso sways +/-0.015 rad about the feet at step rate.
//  * WALLET: p.wallet=false selects the wallet-free torso; p.coinsN
//    (0-3) shrinks the coins prop as he drops them.
// No code-drawn Sam anywhere in the final Reel.
const SAMK = 788 / 2240;
const SAMIMG = {};
const SAM_SRC = {
  torsoWallet: 'sam-torso-wallet.png', torsoNowallet: 'sam-torso-nowallet.png',
  head: 'sam-head-v3.png', legL: 'sam-leg-L.png', legR: 'sam-leg-R.png', coins: 'sam-coins.png'
};
window.SAM_READY = new Promise((res) => {
  let n = 0; const keys = Object.keys(SAM_SRC);
  for (const k of keys) {
    const im = new Image();
    im.onload = () => { SAMIMG[k] = im; if (++n === keys.length) res(); };
    im.onerror = () => { console.error('sam image failed', k); if (++n === keys.length) res(); };
    im.src = SAM_SRC[k];
  }
});
const SKIN = '#FFC39A';
const HIP_L = [-41, 204], HIP_R = [25, 204], LEG_LEN = 272; // hip -> shoe sole
const LEG_L_RECT = [-109, 180, 105, 297]; // ref crop (250,1330,300,845)
const LEG_R_RECT = [-14, 180, 130, 297];  // ref crop (520,1330,370,845)
function drawLeg(x, img, rect, hip, foot) {
  let th = 0, sc = 1;
  if (foot) {
    const dx = foot[0] - hip[0], dy = foot[1] - hip[1];
    th = Math.atan2(dx, dy);
    sc = Math.min(1, Math.hypot(dx, dy) / LEG_LEN); // shorten like a bent knee when lifted
  }
  x.save(); x.translate(hip[0], hip[1]); x.rotate(th); x.scale(sc, sc);
  x.drawImage(img, rect[0] - hip[0], rect[1] - hip[1], rect[2], rect[3]);
  x.restore();
}
function drawSam(x, p) {
  x.save(); x.translate(p.x, p.y); x.scale(p.s, p.s);
  const br = Math.sin(p.breath || 0);
  // ONE breathing transform for the whole puppet, anchored at the feet,
  // plus a tiny walk sway about the feet — head, torso and legs move
  // together, so the head can never float off the neck.
  x.save(); x.translate(0, 500); x.scale(1, 1 + 0.008 * br); x.translate(0, -500);
  x.translate(0, 500); x.rotate(p.sway || 0); x.translate(0, -500);
  // ---- legs (exact image), planted feet, stepping ----
  if (SAMIMG.legL && SAMIMG.legR) {
    // p.feet is rig-local from walkPose; +22 undoes the stickman rig's
    // foot offset so the sole lands exactly on the floor (rig +476).
    const fL = p.feet ? [p.feet.l[0], p.feet.l[1] + 22] : null;
    const fR = p.feet ? [p.feet.r[0], p.feet.r[1] + 22] : null;
    drawLeg(x, SAMIMG.legL, LEG_L_RECT, HIP_L, fL);
    drawLeg(x, SAMIMG.legR, LEG_R_RECT, HIP_R, fR);
  }
  // ---- torso (exact image), wallet or wallet-free ----
  const torso = (p.wallet === false) ? SAMIMG.torsoNowallet : SAMIMG.torsoWallet;
  if (torso) x.drawImage(torso, -197, -288, 394, 788);
  // ---- coins prop (exact image) in the left hand; shrinks as he drops them ----
  if (SAMIMG.coins && (p.coinsN || 0) > 0) {
    const cs = [1, 0.5, 0.75, 1][p.coinsN] || 1; // 1 coin -> half size, 2 -> 3/4, 3 -> full pile
    const w = 53 * cs, h = 42 * cs;
    x.drawImage(SAMIMG.coins, 95 + (53 - w) / 2, -14 + (42 - h) / 2, w, h);
  }
  // ---- head (exact image): turns rotate about the NECK pivot, never translate away ----
  if (SAMIMG.head) {
    const turn = p.turn || 0;
    const hx = -12 + (p.headX || 0) + turn * 4; // max 4 rig px shift — the neck base stays planted
    const hy = -167 + (p.headY || 0) + (p.open || 0) * 1.5;
    x.save();
    x.translate(hx, hy + 90); x.rotate(turn * 0.06 + (p.tilt || 0));
    x.scale(1 - 0.18 * Math.abs(turn), 1); x.translate(0, -90);
    x.drawImage(SAMIMG.head, -104, -104, 208, 195.5);
    // blink: skin ellipse over the exact eyes (local offsets from head
    // centre: left (-23,12), right (40,12), rx 26 ry 14)
    const closed = (p.blink || 0) > 0.5;
    if (closed) {
      x.fillStyle = SKIN;
      for (const ex of [-23, 40]) { x.beginPath(); x.ellipse(ex, 12, 26, 14, 0, 0, 7); x.fill(); }
      x.strokeStyle = 'rgba(58,36,21,.6)'; x.lineWidth = 3;
      for (const ex of [-23, 40]) { x.beginPath(); x.moveTo(ex - 18, 14); x.lineTo(ex + 18, 14); x.stroke(); }
    } else if ((p.blink || 0) > 0.05) {
      const b = p.blink;
      x.fillStyle = SKIN;
      for (const ex of [-23, 40]) {
        x.beginPath(); x.ellipse(ex, 12 - 8 * b, 26, 12 * b + 2, 0, 0, 7); x.fill();
        x.beginPath(); x.ellipse(ex, 12 + 8 * b, 26, 12 * b + 2, 0, 0, 7); x.fill();
      }
    }
    // lip-sync: mouth INSIDE the exact smile, his own lip colours.
    // Drawn only while open>0.08; at rest the exact smile is untouched.
    // Geometry tested on stills (open 0 / 0.3 / 0.6 / 1.0): outer
    // (6,62) rx17, inner (6,63) rx12, upper-teeth strip on top.
    const op = p.open || 0;
    if (op > 0.08) {
      x.fillStyle = '#964638';
      x.beginPath(); x.ellipse(6, 62, 17, 1.4 + 5.3 * op, 0, 0, 7); x.fill();
      x.fillStyle = '#6E2D23';
      x.beginPath(); x.ellipse(6, 63, 12, 1.1 + 3.9 * op, 0, 0, 7); x.fill();
      if (op > 0.35) {
        x.fillStyle = '#FFFFFF';
        x.beginPath(); x.ellipse(6, 62 - 5.3 * op, 10.6, 1.4, 0, 0, 7); x.fill();
      }
    }
    x.restore();
  }
  x.restore(); // breathing + sway
  x.restore();
  if (typeof report === 'function') report('sam', p, { wallet: p.wallet, coinsN: p.coinsN, turn: p.turn, open: p.open });
  return p;
}
