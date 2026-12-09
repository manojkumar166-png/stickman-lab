# Sam — locked character rig (v3)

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


Sam is the locked hero character for the WealthCraft finance Reels
(Facebook Reels, US audience first). Channel name appears only in the
last-3s CTA: "Follow WealthCraft for more money tips."

## The look (locked — do not change)

- Full cartoon, not a stickman. Teal hoodie, messy brown hair, freckles,
  light blue jeans, white shoes.
- Late 20s / early 30s everyday American learner, not a guru. Starts
  worried or confused, ends relieved.
- Same face, hair, hoodie, proportions in every shot. Only expression,
  pose and props change — never the character himself.
- Reference image: `images/sam-reference-option3-fixed.webp` (Option 3,
  fixed). The rig below is a cut-out of that exact image, split into
  layers — not a redraw.

Full character bible: `STICKMAN_CHARACTER.md`.

## Files in this folder

- `sam.js` — Sam puppet: layer assembly, expressions, walk, lip-sync,
  wallet on/off.
- `film.js`, `core.js`, `chars.js`, `motion.js`, `props.js` — film
  engine: shots, camera, characters, motion, props.
- `sets/` — `room.js`, `street.js`, `cafe.js`, `symbolic.js`.
- `film.json`, `index.html` — film definition and viewer.
- `audio_mix.py` — narration + SFX assembly (-18 LUFS, 8 ms / 25 ms
  fades).
- `STICKMAN_CHARACTER.md` — character bible (Sam, Jordan, Maya, Stranger).

## Images (upload manually)

The GitHub connector cannot push binary files, so these 7 images are NOT
in this commit. Upload them via the GitHub website into
`sam-character/images/` with exactly these filenames, then verify each
SHA256:

| File | Size (bytes) | SHA256 |
| ---- | ---- | ------ |
| `sam-reference-option3-fixed.webp` | 137704 | `42ebbd3c4f456434af7ba3060b44258c79fa2540ef5cf46e11872c7e5b05633d` |
| `sam-head-v3.png` | 211508 | `3440acc45861ae9cde99a86747cc765d6c5d805fc0c0bd51576eb68bced646aa` |
| `sam-torso-wallet.png` | 647032 | `6cf44790fc0e3d95aaaf5c363b54d93562888e6907578aa23583101f19008c71` |
| `sam-torso-nowallet.png` | 629558 | `d9bbde13500168f415fd8dd035f50889969408c76891c81344afbe4b50b29c6a` |
| `sam-leg-L.png` | 66014 | `f831df02f77f96a830a1764e40d944b5aaf3894b0c18c8454aff7dff9d7476e7` |
| `sam-leg-R.png` | 79705 | `fc79db9d2b45d2670e2e1de7206c306be31cac537cdcec5fe1e27529395d9eae` |
| `sam-coins.png` | 26369 | `e4b20b9ad8812a53ee8514baf73c09fcde1811a496c593afe0b1316260aa6863` |

The rig code references the six PNG layers by these exact filenames
(`sam.js` / `film.js` / `chars.js` / `core.js` / `motion.js` / `props.js`).

## Rendering

Rendered with the stickman-skill engine (JS film in headless Chromium via
Playwright, then ffmpeg): 1080x1920, 30fps, vertical 9:16. Check
storyboard stills against the locked reference before rendering — if Sam
does not look exactly like the reference, do not render.

## Hard gate (applies to every Sam video)

1. Channel name only in last-3s CTA: "Follow WealthCraft for more money tips."
2. Code-rendered motion graphics only, never AI video.
3. Original only — no repetitive low-effort mass-produced content.
4. Every fact source-checked; "Educational only, not financial advice."
5. No Blender for finance Reels.
