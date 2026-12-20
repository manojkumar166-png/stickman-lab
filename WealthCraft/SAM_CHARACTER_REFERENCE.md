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
