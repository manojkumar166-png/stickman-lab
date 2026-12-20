# WealthCraft Code Sam Animation Library

Original SVG + GSAP animation engine for WealthCraft's locked H12 code Sam:
slick-back brown hair, soft friendly face, navy blazer, white shirt, gold
pocket square, dark trousers and brown shoes. The same Sam identity is used
in every scene. There is no confused expression.

Manoj supplied specifications and reference batches for this library. They
were used as reference only; the architecture and code in this project were
written for WealthCraft, reusing our own locked Sam geometry where useful.
No AI character images, raster character art or external animation videos
are used.

## Run the preview

```bash
npm start
# open http://127.0.0.1:4173/
```

GSAP 3.15.1 is vendored in `vendor/gsap.min.js` (GreenSock standard licence,
see the header in that file) so the preview also works offline. It is also
declared in `package.json`.

Preview features: category selector, all 200 scenes in a selector and list,
play / replay / pause / resume / reset, speed control, scene metadata
(name, category, action, expression, props, duration), implemented-scene
indicator, and a quality-check button that runs every scene.

## Test and QC

```bash
npm test        # loads preview, creates/seeks/resets all 200 scenes,
                # writes SCENE_REGISTRY_REPORT.md/.json
npm run qc      # renders category, peek, walk, hands and blink sheets in qc/
npm run video   # renders the silent 1080x1920 test video + contact sheet
```

## API

```js
import { createSam } from './src/sam-character.js';
import { playScene, SAM_SCENES, listScenes } from './src/sam-scenes.js';
import { samWalk, samPeek, samWave, samPoint, samExplain } from './src/sam-animations.js';
import { setExpression, samBlink, samGlance } from './src/sam-expressions.js';
import { setHand } from './src/sam-hands.js';
import { createProp } from './src/sam-props.js';
import { validateAllScenes } from './src/sam-quality-check.js';

const sam = createSam(document.querySelector('#stage'));
const tl = playScene(sam, 'SCENE_009');       // peek behind chart
tl.pause(); tl.seek(0.8); tl.resume();        // deterministic seeking
setExpression(sam, 'happy');
samBlink(sam).play(0);
setHand(sam, 'right', 'count', 4);
```

Every reusable animation function returns a GSAP timeline and accepts
`duration`, `delay`, `paused`, `timeScale` and callback options where useful.
`resetSam(sam)` kills the active timeline, removes scene props, restores the
neutral pose and expression, and is safe to call between scenes.

### Rig

Nested joint groups with exact pivots: root, shadow, torso (waist), neck,
head, hair, brows, eyes/pupils/eyelids, mouth, left/right upper arm
(shoulder), forearm (elbow), hand (wrist), thigh (hip), shin (knee) and foot
(ankle). Transforms are rebuilt as `translate(pivot) rotate(angle) scale()`,
so limbs never rotate around a bounding-box centre.

Hands have five articulated digits with joint groups and correct thumb side:
open, pointing, fist, thumbs-up, thumbs-down, pinch, OK, counting 1–5,
gripping, stop, wave and relaxed. A held prop sits in the hand's prop slot
between the palm and the front fingers, so it moves with the hand and reads
as gripped.

Expressions: happy, smiling, thinking, shocked, surprised, worried,
concerned, confident, relieved, disappointed, excited, serious, curious and
proud, with separate brows, eyes, pupils, eyelids and mouth, plus blink,
wink, look and glance helpers.

Props are editable SVG: credit/debit card, phone, wallet, cash, coin(s),
check, receipt, calculator, laptop, document/statement/report/notebook,
piggy bank, safe, ATM, bank, house, car, calendar, chart, bars, bills, jar,
loan, tax, shield, target, key, umbrella, briefcase, clock, gift, arrow,
gauge, door, steps, timeline, magnifier, terminal, pen, chair, desk,
percentage, lock and checklist.

## Scene categories (200)

| Scenes | Category |
|---|---|
| SCENE_001–020 | Peeking & revealing (edges, corners, behind chart/bank/card/phone/laptop/bills/piggy/safe/door/percentage, pop-up) |
| SCENE_021–040 | Entering, exiting & movement (walk/run, walk to chart/bank/ATM/house/car/timeline, drop/rise/slide, turn, sudden stop) |
| SCENE_041–060 | Standing, sitting & body poses |
| SCENE_061–090 | Hand gestures & explaining (wave, point, present, count, pinch, OK, thumbs, stop, shrug, compare) |
| SCENE_091–110 | Face, eyes & reactions (blink, wink, glance, expressions) |
| SCENE_111–130 | Banking, cards & cash (swipe, tap, ATM, wallet, cash, statement, sign, check, receipt, lock) |
| SCENE_131–150 | Money, bills, loans & savings |
| SCENE_151–170 | Phone, laptop & financial tools |
| SCENE_171–190 | Investing, tax & charts (401(k), vesting, utilization, credit score) |
| SCENE_191–200 | Transport, house & endings (car, rent vs buy, steps, door, final reveal, CTA exit) |

Each scene has its own name, action, expression, prop, side, target
positions, timing, ease, prop motion and head/arm variation. Reusable
animation functions are configured per scene rather than one identical
generic animation being reused for all 200.

## Using Sam in WealthCraft videos

- Detailed explanation has priority. Sam explains in most frames with varied
  poses, but for a full-frame graph, equation, percentage comparison or
  changing numbers, move him beside the data, let him peek from an edge or
  corner, shrink him to a corner, or remove him entirely. He must never
  cover labels, axes, numbers or results.
- Draw/choose the scene per script; do not repeat the same pose, layout or
  transition set video after video.
- Narration remains the master clock in the video pipeline: word timestamps
  drive gesture/point/count cues, numbers land on the spoken word, and
  captions use the same clock. This library supplies the character motion;
  captions, the locked disclaimer, the real WealthCraft logo end card, SFX
  and loudness are handled by the video pipeline.
- Render deterministically by pausing a scene timeline and seeking frame by
  frame (`tl.seek(t)`), as `tests/render-test-video.mjs` does.
- Frame-check the final encoded file before delivery: hands attached, no
  overlap/clipping, natural walk/peek/blink, no confused expression.
