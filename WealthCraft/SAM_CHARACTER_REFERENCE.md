# WealthCraft — Sam Character Reference

Added 2026-12-20. This file adds the Sam character reference only; it does not replace the master prompt.

## Which files to give another AI for WealthCraft videos

Give these files/folder together:

1. `MUSE_WEALTHCRAFT_VIDEO_MASTER_PROMPT.md` — main WealthCraft video rules. Do not mix Sam code inside it.
2. `SAM_CHARACTER_REFERENCE.md` — this file: Sam rules + exact prompt to paste.
3. `sam-character-reference.js` — exact Sam character reference code. The other AI must import/use it unchanged and execute/render it; never redraw or AI-generate Sam.
4. `sam-finance-animation/` folder — separate 200-scene Sam animation engine. Use scenes creatively per script; best motion graphics are the main preference and Sam is only the explainer from left/right or peeking left/right/top/bottom.
5. Your approved script + your own narration audio for that video.
6. Real WealthCraft logo file, if the other AI needs the end card/thumbnail. Never let it invent a logo.

Say this first:

```text
Read MUSE_WEALTHCRAFT_VIDEO_MASTER_PROMPT.md first and follow it.
Then read SAM_CHARACTER_REFERENCE.md.
Import sam-character-reference.js unchanged and render Sam from that code with H12.
Use sam-finance-animation/ scenes creatively per script.
Best motion graphics are my main preference. Sam is just the explainer: keep him left/right or peeking left/right/top/bottom, never disturbing or covering the graphics/data.
All Sam movement must be natural: walk, blink, peek, hands, gestures and expressions.
Do not generate Sam with AI images and do not redraw him from a reference image.
```

Do not give only a Sam image/reference and ask the AI to generate him; that will not be the exact Sam. Exact Sam comes only from executing `sam-character-reference.js` unchanged.

## Locked files

- `sam-character-reference.js` — exact Sam character reference code.
- SHA-256: `eee4d2e0eb7967cbd9bedeb82ed3f3abeaf3fcc82175cb898b0b77fd73beb125`
- Reference style: H12 slick-back hair, soft friendly face, freckles, professional navy blazer, white shirt, gold pocket square, dark trousers, brown belt/shoes.

## Required use

```js
const svg = samV15SVG('happy', 'H12');
```

- Import/use the character reference code unchanged. Do not redraw Sam.
- Do not generate Sam from a reference image with AI; that can drift the face, hair, hands and outfit.
- Executing/rendering the locked SVG code gives the same Sam every time.
- Never use confused expression/pose.
- Rejected and not locked: final-v2, ChatGPT Sam, preview Sam.

## Animation rules

- Varied natural poses/gestures per script; no repeated template poses.
- Natural walk, blink, peek, wave, point, sit/type, swipe, count, climb, drive and other actions.
- Attached five-finger hands, correct thumbs, no overlap/clipping/floating props.
- Sam explains where he helps; remove or shrink/peek him for detailed full-frame graphs/charts/equations so data stays clear.
- Clean premium motion graphics with Sam, not static panels.
- Own-voice narration is master clock; captions/numbers sync to spoken words.
- Exact disclaimer: `⚠️ Disclaimer: 📚 Educational only — not financial advice. Sam is a fictional character. 🎓`
- Real WealthCraft logo only on final CTA/end card; never invent a logo.
- Frame-check final encoded video before delivery.


## What to say to ChatGPT / another AI to get the exact Sam character reference

Attach `sam-character-reference.js` and paste this exactly:

```text
Use the attached sam-character-reference.js as the exact WealthCraft Sam character reference code.

HARD RULES:
1. Import/use sam-character-reference.js unchanged. Do not rewrite, redraw, redesign, trace, simplify or replace the character code.
2. Call samV15SVG(pose, 'H12') to render Sam. H12 slick-back hair is locked.
3. Do not generate Sam with AI images. Do not use Sam as a reference image to create a similar character. Reference-image generation will drift the face, hair, hands and outfit and is not the Sam character reference.
4. Execute/render the SVG code directly in HTML/browser and screenshot/render that result. Same code + same pose + H12 = same Sam.
5. Animate around the rendered Sam with GSAP/motion graphics. Sam must stay left/right or peek from left/right/top/bottom so full-frame motion graphics remain the hero; never cover chart data, numbers or text.
6. Natural blink, wave, point, walk and peek. Hands attached, correct fingers/thumbs, no overlap/clipping/floating props. Never use confused expression/pose.
7. If you cannot execute/render the attached code, say so clearly and return code that imports it unchanged. Do not fake the same Sam with a generated image or your own redrawn character.
8. Before delivery, verify the character file is unchanged and frame-check the final render.
```

Exact Sam is obtained only by executing the character reference code. Asking another AI to “use this as character reference and draw/generate him” gives a similar character, not the exact Sam character reference.


## Latest hard-gate rules — 2026-12-20

Priority order: 1) best motion graphics, 2) natural professional Sam. Keep every video professional.

- Change motion graphics every video: fresh layout, diagram, background, style, transitions and effects. Never same motion-graphics template, same Sam template/poses, only-numbers-changed, copied script, misleading title/thumbnail, or low-value repeated video. Zero-risk target: originality/YPP/fact/thumbnail check before production and final; remove/redo any risky element and stop production if risk remains. Never guarantee a YouTube decision.
- Sam is just a learner facing problems, never a financial advisor/expert and never claiming qualifications. Clearly mention exact disclaimer first/last ~2s and in description: `⚠️ Disclaimer: 📚 Educational only — not financial advice. Sam is a fictional character. 🎓` Disclaimer alone is not safety; combine with original script/own voice, fresh graphics/activity, accurate facts, matching thumbnail and YPP rules.
- Invent a new Sam activity every video per script; do not repeat used activities. Examples only: jump from above and land, climb down, come from ground, run, peek, pull, catch, dodge. Activities must sync the script: use activity only if the script line requires it; otherwise do not force activity. Reduce/remove Sam for full detailed explanation so graphics/data stay clear and undisturbed.
- Sam stays left/right or peeks left/right/down/above, direction different every time. Never centre/disturbing/covering graphics, numbers, text or chart data. Sam always active naturally when present, never still/floating/weird/glitch/teleport/overlap.
- Change Sam professional dress every video; keep H12 face/hair identity. Correct anatomy, attached hands/fingers/thumbs, feet/ground contact, shadow. Never confused expression/pose, expert look, misleading thumbnail, weird/glitch movement, or covering explanation.
- Walking means true human side-profile: head/torso slight lean, chest/back profile, arms and legs front-and-back, knee bend, foot lift/contact/roll, opposite arm swing, bob/shadow, no sliding. Road under feet was an example only; ground/path changes creatively per scene.
- Think creatively every video to engage audience while motion graphics remain hero. Frame-check final encoded video, including every transition and Sam appearance, before delivery.


## New rules — charts, repos, Sam presence (2026-12-20)

- Sam presence 50–60% in every video, including long videos. Motion graphics are main priority; Sam is supporting learner/explainer. Detailed/numbers scenes: reduce/remove Sam, graphics full frame.
- Use proper graphs/charts whenever script has trend, comparison, growth, split, timeline or mechanism. Different chart/graph every time, clear only, never confusing for style. Available types include line, bar, area, donut, gauge, waterfall, Sankey/flow, slope, stacked/race bars, treemap, waffle, candlestick, histogram, bubble/scatter, radar, funnel, heatmap, timeline/Gantt, decision tree, nested circles, diverging bars, amortization/payoff/break-even curves, tornado sensitivity, pictogram/icon array, morph charts and many more.
- Before making every video, check repos useful for the script and use best repo per scene/chart/effect/Sam activity. Repos include GSAP, HyperFrames, Astra, Anime.js, Motion, PixiJS, mo.js, Ola, Lottie, Motion Canvas, Manim, Revideo, Remotion mix-in and Three.js. Commercial licences only; report repos used honestly. Never take easy paths or same template because many chart/effect/repo options exist.
- ChatGPT/other-AI scene/activity lists and code snippets are reference only. Invent new original activity, composition, chart choreography, transition and effect every time; do not copy peek-template lists/code. Reset Sam cleanly before new scene (kill tweens/restore pose) in our own code. Expressions use brows + eyes + mouth + head together, natural, never confused.
- No 3D Sam unless Manoj approves a separate natural/professional test; approved 2D Sam is main.
