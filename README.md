# Sam — locked character rig (v3)

Sam is the locked hero character for the Wealth Visualized finance Reels
(Facebook Reels, US audience first). Internal name only — never spoken in
narration, never shown as on-screen text, and the channel name is never
mentioned in any video.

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

1. NEVER mention the channel name — voice, captions, or on screen.
   CTA is only "follow the channel for more money tips".
2. Code-rendered motion graphics only, never AI video.
3. Original only — no repetitive low-effort mass-produced content.
4. Every fact source-checked; "Educational only, not financial advice."
5. No Blender for finance Reels.
