# WealthCraft — Character Bible (LOCKED 2026-12-07, REVISED 2026-12-07 00:50)

> ## ⚠️ NEWEST HARD GATES — 2026-12-09 (supersede anything contradictory below)
>
> - **Follow Muse / Meta AI rules while creating EVERY video — HARD GATE.** Also follow YouTube + Facebook rules every time.
> - **Never clear metadata or watermark.** Keep metadata/watermark intact. No false DaVinci Resolve tag (ffmpeg encoder metadata only when ffmpeg actually used).
> - **Voice ONLY Kokoro-82M `am_michael`, American male.** Never use Muse TTS. If Kokoro/am_michael fails, wait and retry — never switch voice. **Never delete the Kokoro repo** (`~/workspace/finance-channel/kokoro-tts/`; run `.venv/bin/python tts.py --text '...' --voice am_michael --lang en-us --output ...`).
> - Source-check every fact/rate/claim; original only; no copyrighted music/images/clips; never repeat a topic and never fake a topic change. Warn before upload/publishing if commercial/licensing rights are unverified.
> - Sam exact Option 3 character, fresh poses every Reel (never the 29 library files), natural blink, NO lip-sync, head attached, no white/off-white background with Sam, eyes/mouth/face must clearly contrast the background, Sam natural — no box, no shine/glow, no white particles/marks, no text/chart/caption on Sam, headline centred fully inside frame, no black bars, blocks never touch headline.
> - Premium rich motion graphics + rich backgrounds, full frame top-to-bottom, no wasted empty space, no flat/basic/muddy look. Different style AND genuinely different motion graphics in every video and every scene — layout/chart/type/camera/transition/shapes/physics must differ, not merely a colour change. Best repos per scene. No progress bar/track inside the video.
> - Charts/numbers must move WHILE narration speaks, synced to spoken words (never complete-then-static); growth bars/lines increase bottom-to-top. SFX audible and matched to motion events AND narration/script.
> - CTA spoken + on-screen in last 3s only: "Follow WealthCraft for more money tips." Channel name only there. Disclaimer on screen above platform UI: "Educational only, not financial advice."
> - Telegram: only good/verified videos, original quality, clear title first line + full description/key numbers below.
> - Check before answering/delivering; never pretend work is done. Verify frames (start/middle/end of each narration line), Sam close-ups, motion progression, overlaps/clipping, SFX timestamps before delivery.


Manoj confirmed 2026-12-07 00:50: the locked character is the FIXED Option 3 image — teal hoodie, hands free with wallet and coins. NO more stickman Sam. The old coral-hoodie stickman rig is retired.

## Hero — Sam (internal name only, never spoken or shown on screen)
- **Look:** Fixed Option 3, full cartoon (NOT a stickman). Teal hoodie, messy brown hair (simplified to one repeatable shape), freckles, light blue jeans, white shoes. Hands FREE — wallet in one hand, gold coins in the other. Full-body reference: `media-generation-sam-option-3-fixed-0-27c53376-3943-47b1-b429-bcfb2c3cbf04.webp`.
- **Why teal:** Teal pops on the WealthCraft navy background (#0A1628). Gold (#F5B942) stays reserved for money / growth / charts, green for gains, white for text. Hero vs money is instantly readable: teal = person, gold = money.
- **Who he is:** Late 20s / early 30s everyday American. Rents, gets a paycheck, has a 401(k) and a credit card. Not a guru, not rich, not in a suit. A learner, like the viewer.
- **Personality / arc:** Starts worried, confused, or tempted — makes the relatable mistake — learns the fix — ends relieved / confident. One want, one problem per Reel.
- **Acting:** Breathing, blinks, planted-feet walks, elbows trail / forearms lead. Hands only when holding something (slim capsule / small fist). Grip → carry → release, three beats. Brows / mouth carry the emotion: worried (sad brow), surprised (wide eyes), relieved (soft smile / laugh). Never white mitten hands, never raised-hand poses unless planned and checked on stills.

## Supporting cast (engine rigs, kept as-is)
- **Friend — Jordan (internal name):** FRIEND rig. Black disc head with white marks, mustard hoodie (#F6B73C). The smart friend who already knows the trick. Gives the tip, never lectures.
- **Partner — Maya (internal name):** WOMAN rig. Teal was hers before, but Sam is teal now — Maya moves to purple hoodie, hair #3A2230. For couple / household topics: mortgage, rent vs buy, joint budget, house deposit.
- **Stranger — the Banker / Landlord / Salesman:** STRANGER rig. Grey face, dark coat. The institution / pressure in the scene — bank, landlord, car dealer, debt collector. Never the hero's friend.
- **Guests:** GUEST_A (purple) and GUEST_B (blue) only for crowd / background, never as leads.

## World & props (US, everyday)
- Sets from the engine: room, cafe, street, symbolic. One world per Reel, fixed positions, every shot is a camera on that world. Wide shot first to show geography.
- Props: wallet, paycheck, credit card, phone with bank app, house keys, coffee cup, car keys, mortgage letter. All US dollars ($), American examples only.
- Background: WealthCraft navy #0A1628, gold for numbers/charts, green for gains. Dusk palette from the style bible (purple → coral → amber sky, teal accents) only where it does not clash with navy/gold.

## HARD RULE — Character must NOT change in videos (Manoj, 2026-12-07)
- The character in the videos is NEVER an AI-generated image. The 10 AI option images (1–10) and the fixed Option 3 image are CONCEPT ART ONLY, to pick the look.
- Once the look is picked, it is locked into CODE — one rig file (`engine/chars.js`), one set of exact colours / proportions / hair / outfit / accessory. That same code file is reused for every Reel. No redrawing, no regenerating the character per video.
- Same face, same height, same hoodie colour, same hair shape, same walk, same expressions in every Reel. Only the expression (worried → relieved), pose, and props change — never the character himself.
- Check every Reel's storyboard stills against the locked character sheet before rendering. If a still looks like a different person, stop and fix the rig, do not ship the Reel.

## Rules that never bend
- Same Sam in every Reel. Same coral hoodie, same face, same proportions.
- No channel name on screen or in narration. No character name on screen or in narration — Sam / Jordan / Maya are internal only.
- Educational only, not financial advice. Disclaimer on screen. Illustrative assumptions shown next to results.
- Hook in first 2 seconds, one idea per Reel, something changes every 3–5 seconds.
- Vertical 9:16, 1080x1920, 30fps. Length by content type (same locked rules as Manim Reels).
- Voiceover narrated by Muse, American English. Sound design on every Reel (SFX Kit), -18 LUFS loudness match, trim silence, short fades.
- Facts source-checked before scripting. Never fake a number, rate, or rule.
