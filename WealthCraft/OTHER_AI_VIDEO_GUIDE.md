# WealthCraft — Proper Guide for Other AIs

Use this guide when Manoj gives WealthCraft video work to ChatGPT, Claude, or any other AI.

## 1. Files to give the other AI

Give all together:

1. `MUSE_WEALTHCRAFT_VIDEO_MASTER_PROMPT.md` — main WealthCraft video rules. Keep Sam code outside it; do not mix/append Sam into the master prompt.
2. `SAM_CHARACTER_REFERENCE.md` — Sam rules, hard gates, exact prompt.
3. `sam-character-reference.js` — exact Sam code. Import/use unchanged and execute/render it. Never redraw, trace, simplify, replace, or AI-generate Sam from an image.
4. `sam-finance-animation/` folder — 200-scene Sam engine + test codes v2–v6 in `tests/`. Reference/engine only; invent new activity/composition every video, do not copy templates.
5. Approved script for that video.
6. Manoj's own narration audio for that video.
7. Real WealthCraft logo file for end card/thumbnail. Never invent a logo.

## 2. Paste this first to the other AI

```text
Read MUSE_WEALTHCRAFT_VIDEO_MASTER_PROMPT.md first and follow it.
Then read SAM_CHARACTER_REFERENCE.md and OTHER_AI_VIDEO_GUIDE.md.
Import sam-character-reference.js unchanged and render Sam from that code with H12.
Use sam-finance-animation/ as engine/reference only; invent new original activity/composition every video.
Priority: 1 best motion graphics, 2 natural professional Sam.
Sam presence 50-60% every video including long; reduce/remove Sam for detailed/numbers scenes.
Sam is learner facing problems, never financial advisor/expert.
Change professional dress every video. Activity only if script line requires/syncs; otherwise no forced activity.
Use proper different graphs/charts every time and check repos useful for the script before building; use best repo per scene/chart/effect, commercial only, report repos used honestly. Never take easy paths/template.
Zero-risk target: originality/YPP/fact/thumbnail check before production and final; remove/redo risky elements. Never same template/poses, only-numbers-changed, copied script, misleading thumbnail, low-value repeat.
Exact disclaimer first/last ~2s and description: ⚠️ Disclaimer: 📚 Educational only — not financial advice. Sam is a fictional character. 🎓
Frame-check final encoded video before delivery. If you cannot execute/render the Sam code, say so clearly; do not fake Sam with generated image/redraw.
```

## 3. Production order

1. Script risk/originality/fact audit first. Show verdict, wait approval.
2. Storyboard/audio plan. Wait approval.
3. Repo check for script: GSAP, HyperFrames, Astra, Anime.js, Motion, PixiJS, mo.js, Ola, Lottie, Motion Canvas, Manim, Revideo, Remotion mix-in, Three.js. Choose best per scene/chart/effect/Sam activity.
4. Build code-rendered motion graphics only. No AI video/image/voice, no stock.
5. Narration is master clock: word timestamps, numbers land on spoken word, captions sync.
6. Review render approval, then final export approval. Never publish without Manoj approval; Manoj uploads himself.

## 4. Hard gates every video

- Professional, best motion graphics main, Sam supporting.
- Fresh layout/diagram/background/style/chart/transition/effect/dress/activity every video. Different peek direction every time: left/right/down/above.
- Sam left/right or peek only; never centre/disturbing/covering graphics/data/text. Detailed explanation: reduce/remove Sam.
- Natural human Sam: side-profile walk/run legs front-and-back, blink, eye-look, brows+eyes+mouth expressions, attached hands/fingers/thumbs, feet/ground/shadow. Never confused, weird, glitch, teleport, overlap, floating, still.
- Invent new activity per script; do not repeat used activities. Examples only: jump from above/land, climb down, come from ground, run, peek, pull, catch, dodge.
- Proper graphs/charts per script: line, bar, area, donut, gauge, waterfall, Sankey, slope, stacked/race, treemap, waffle, candlestick, histogram, scatter/bubble, radar, funnel, heatmap, timeline, decision tree, amortization/payoff/break-even, morph charts and more. Clear only.
- Sam learner, disclaimer clear. Disclaimer alone is not safety; combine original script/own voice/fresh graphics/accurate facts/matching thumbnail/YPP rules.
- Real logo end card, thumbnail matches video, title/description/tags accurate.
- Sound: narration hero, licensed SFX only, no bird/chirp/riser, loudness checked.
- Frame-check final MP4 personally: every transition, Sam appearance, chart label, caption, disclaimer, logo. Fix defects before delivery.
- Report honestly: gates followed, risky elements + why, repos used, frame-check, counts rendered/checked/sent/live separately. Never claim done/live/applied without verification.

## 5. Exact Sam rule

Exact Sam comes only from executing `sam-character-reference.js` unchanged with H12. Giving a Sam image and asking AI to generate/draw him gives a similar character, not exact Sam.

## 6. What not to do

- Do not mix Sam code into master prompt.
- Do not use same template/poses/charts/transitions/effects/dress/activity.
- Do not take easy paths.
- Do not make Sam advisor/expert, confused, weird, glitch, covering explanation.
- Do not guarantee monetization/virality/YouTube decision.
- Do not open/upload YouTube unless Manoj says; he uploads himself and selects AI label.
