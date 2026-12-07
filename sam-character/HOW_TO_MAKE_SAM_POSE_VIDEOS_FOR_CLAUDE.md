# How to Make Sam Pose Videos — Clear Instructions for Claude

Paste this whole file into Claude. It tells Claude exactly how to make the Wealth Visualized finance Reels that use Sam — the same character, in different poses — without AI video, without changing his face, and without the weird teeth lip-sync.

This file is the companion to `HOW_WE_CREATED_THESE_VIDEOS_FOR_CLAUDE.md`. That file is the full pipeline (tools, commands, loudness, verification). This file is the Sam-pose part only. Where they disagree, the full pipeline file wins on commands and paths.




## 0c. Follow OUR exact method — create it the same way we created it

Do NOT invent your own method. Do NOT use a different tool, a different order,
or a shortcut. Create the video EXACTLY the way we created Reels 48-55, step
by step, in this order — **EXCEPT the image poses** (see below).

**EXCEPTION — image poses only:** Do NOT copy our 29 pose files, do NOT fetch
poses from GitHub, do NOT reuse our pose library. The poses are the ONE thing
that is done differently: generate them fresh, ONLY the 5-7 poses that match
THIS script, from the ONE reference image the user uploads (see §0b).
Same Sam, same face/hair/hoodie — only the pose changes to match the script.
Everything else — facts, script, charts, narration, captions, sound, mix,
verification — follows our exact method below, step by step.

1. **Fact-check first** — every number, rate and claim from its primary source
   (Freddie Mac PMMS, IRS, CFPB, Experian, KBB/Cox, SSA.gov). List sources in
   the script. Never fake a number. Assumptions labelled "illustrative" on screen.
2. **Script** — hook ≤8 words with big number at 0.0s, open loop, one idea,
   payoff every ~10s, end on payoff then CTA last 3s only
   (per SCRIPT_HOOK_RETENTION_PLAYBOOK.md).
3. **Pick poses** — ONLY the 5-7 poses that match this script, from the pose menu.
   Generate them from the ONE reference image the user uploads.
4. **Cut out each pose** — chroma-key navy (distance > 28), fill holes, feather 1px.
   Feet plant at the same y in every shot.
5. **Animate in place** — breathing (~0.8% scale), blink every 3-5s (~150-170ms,
   eyes measured per pose), small head turn about the NECK pivot only, camera
   push-in ~4-6% per shot. Mouth stays closed — NO lip-sync.
6. **Charts in code** — make-the-film / Motion Canvas / animate, live computed
   numbers, bars grow, numbers count up. Graph top half, Sam bottom half,
   never overlapping. Never put a fake number on screen.
7. **Narration** — Muse TTS, one file per segment, measure durations, trim
   silence, 8ms fade-in / 25ms fade-out, loudness-match to -18 LUFS.
8. **Captions** — faster-whisper tiny, word-by-word, merge comma tokens,
   current word gold if it is a number, else bold white.
9. **Sound** — SFX Kit only, no music. Pop on hook, whoosh on scene change,
   coin sounds on payoffs, riser before the big number.
10. **Mix & verify** — 1080x1920, 30fps, h264 + AAC, -18 LUFS, true peak ≤ -1.5 dBFS,
    full decode clean, check frames at 1s / 25% / 50% / 75% / last frame,
    no clipped text, no floating head, no foot skate. Transcribe last 11s and
    grep for the channel name — zero hits allowed. Disclaimer on screen:
    "Educational only, not financial advice."
11. **Deliver mp4 + script, then stop.** One topic, one video. Do not publish
    anywhere unless the user explicitly says so.

If any step cannot be done the same way we did it, say so plainly and stop —
do not silently do it a different way.


## 0d. Creatively use the BEST repo for each shot — get the best video

Do not force one repo for the whole video. Use your judgment, creatively,
and pick the best tool for EACH shot — the way Manoj told us:
"intelligently use the repos u installed to get the perfect video".

- **Sam story shots** (character, emotion, decision): stickman-skill / Sam pose rig.
- **Number-led explainers** (count-ups, races, live balances): make-the-film,
  animate math style, Motion Canvas — pick whichever looks best for that number.
- **Chart-led shots** (big chart, line moving, bars growing): Motion Canvas
  first, Manim as backup, animate for the live tracker dot.
- **3D-ish shots** (spinning coin, 3D jar, 3D object): Three.js — fast, no GPU.
- **Mix them in one video if it makes it better.** A Reel can open with Sam,
  cut to a make-the-film race for the numbers, and close with Sam again.
  That mix is what makes our videos good — Sam for story, fast motion
  graphics for proof.
- If one repo's shot looks flat, try another repo for that shot before
  settling. Compare, pick the best-looking one, and say in the script
  which repo you used for each shot and why.
- Never use a repo just because it is new. Use the one that makes THAT
  shot look best. Quality first, always.

## 0a. START HERE — what to do the moment this prompt is pasted

Do this FIRST, before writing anything, before generating any pose, before building anything:

1. **ASK the user to select a topic.** Do not pick one yourself, do not auto-select,
   do not start with a random topic. Present 5-8 topic options from the Wave 2
   topic bank (mortgages, credit/debt, insurance, retirement, tax, everyday money),
   each with its hook in one line, and ask the user to pick ONE — by number or by name.
   Example options: 15 vs 30 year mortgage, one extra mortgage payment a year,
   credit freeze, HSA triple tax-free, Roth IRA vs 401(k), car lease vs buy,
   PMI cancel, 2026 contribution limits.
2. **WAIT for the user's reply.** Do nothing else until they pick a topic.
   If they give their own topic instead, use that — fact-check it first.
3. **After they pick:** create the script (hook + open loop + beats + payoff + CTA,
   per the Script Hook & Retention Playbook), show it to the user, then
   **make the video** — generate ONLY the 5-7 poses that match that script,
   render, add narration + captions + SFX, verify, and deliver the mp4 + script.
4. **One topic, one video, then stop.** Do not start a second video unless the
   user asks for one.

In short: paste → Claude asks you to select a topic → you pick → Claude creates
the script → Claude makes the video. Understood.

## 0. Repos & tools used to create these videos — install / use these, no other tools

These are the ONLY repos/tools used. Do not use AI video, do not use Blender,
do not use a different video generator unless this file says so.

| Repo / tool | What it is for | Where to get it |
|---|---|---|
| **make-the-film** — https://github.com/JamesDimachkie/make-the-film | Code-rendered motion graphics, number-led explainers, races, count-ups. Use for fast Reels 48, 52-54. | GitHub repo above, or the skill copy in `custom-skills/make-the-film/` |
| **stickman-skill** — https://github.com/krishnagoswami52/stickman-skill | Renders a JS film in headless Chromium via Playwright → ffmpeg, MP4 entirely from code. Use for Sam character Reels. | GitHub repo above, skill at `~/.claude/skills/stickman/` |
| **animate** (Claude Code repo, math style) | Live tracker dot, live balance readout, math-style charts. Use for number-led explainers. | `motion-graphics/claude-code-repos/animate/` |
| **Motion Canvas** — https://motioncanvas.io | Chart-led Reels, count-ups, race scenes. ~0.17s/frame on CPU. | npm install, see full pipeline file |
| **Manim** Community v0.22.1 | Chart explainers, backup to Motion Canvas. | pip, venv-manim, LaTeX required |
| **Three.js** | 3D-ish shots (spinning coin, 3D jar) in the browser, no GPU needed. | `motion-graphics/web/` — already installed |
| **faster-whisper** (tiny model) | Word-by-word captions from narration. Reinstall first if not installed: `pip install faster-whisper` in a venv. Merge comma tokens like "$122" + ",000". | pip |
| **SFX Kit** (320 CC0 WAVs) | Sound design only — whooshes, pops, coin sounds. No music, ever. | `motion-graphics/sfx/sfx-kit/` |
| **Muse TTS** (`/opt/hatch/bin/tts`) | Narration, one file per segment, trim silence, 8ms/25ms fades, -18 LUFS. | local tool |
| **ffmpeg / ffprobe** | Rendering, mixing (loudnorm I=-18, TP=-1.5), verification. | system |

Pick the best repo per shot — do not force one tool. Sam for story-led Reels,
fast no-character (make-the-film / Motion Canvas / animate) for number-led explainers.


## 0b. Character reference — YOU ONLY NEED ONE IMAGE (no GitHub needed)

**You do NOT need to connect Claude to GitHub. Do NOT fetch anything from GitHub.**
Everything Claude needs is in THIS prompt + the one image you upload.

How it works:
1. The user uploads ONE image: Sam, the fixed Option 3 full cartoon — teal hoodie,
   messy brown hair, freckles, light blue jeans, white shoes, plain navy background.
   That ONE image is the source of truth for Sam's face, hair, hoodie, jeans and shoes.
2. Claude generates the REMAINING poses from that one image. For each pose in §3,
   generate a new image using the uploaded image as the identity reference:
   same face, same hair shape, same freckles, same teal hoodie, same jeans,
   same shoes — only the pose / expression / prop changes.
3. After generating each pose, CHECK it against the uploaded reference before
   using it: same teal, same hair, same freckles. If a pose looks like a
   different person, regenerate it from the reference image. Do not use it.
4. **DO NOT generate all 29 poses. Generate ONLY the poses this script needs.**
   First write the script, pick the 5-7 poses that match its beats (see §3),
   then generate ONLY those 5-7, in story order, and save them in `sam-poses/`.
   The 29 poses in §3 are a MENU to pick from — not a list to generate in full.
   Generating all 29 wastes time and risks character drift. If a later script
   needs a different pose, generate just that one then.
5. If Claude cannot generate images in this chat, say so plainly and give the
   user the exact prompt for each pose (copy the pose table in §3) so they can
   generate them in an image tool — do not invent a different character.

## 1. The one idea — pose swap, not bending one picture

Do NOT take one picture of Sam and try to bend it into walking, pointing, or talking. That is why v1/v2 looked wrong: the head floated, the legs glided, the mouth opened like a moustache, and the teeth looked weird.

Instead:
1. Pick the pose that already matches the shot.
2. Cut that pose out (same navy background, chroma-key distance > 28, holes filled, alpha feathered 1 px).
3. Animate ONLY that pose — breathing, blink, small head turn, camera push-in.
4. When the shot changes, SWAP to a different pose image. Do not morph one pose into another.

Example, 30-second Reel:
- Shot 1, hook, worried: `worried-bill`
- Shot 2, walk in: `side-walk`
- Shot 3, explain the chart: `pointing-chart` (show the chart, do not lip-sync on this one)
- Shot 4, talk to camera: `explaining` (mouth closed — use this for lip-sync)
- Shot 5, save: `dropping-coins-jar`
- Shot 6, payoff: `happy-payoff`
- Shot 7, close: `thumbs-up-closing` + CTA

## 2. Sam — locked, never changes

- Sam is the fixed Option 3 full cartoon. Teal hoodie, messy brown hair, freckles, light blue jeans, white shoes. Late 20s / early 30s, everyday American learner, not a guru.
- Reference image (source of truth): `media-generation-sam-option-3-fixed-0-27c53376-3943-47b1-b429-bcfb2c3cbf04.webp`, SHA256 `42ebbd3c4f456434af7ba3060b44258c79fa2540ef5cf46e11872c7e5b05633d`
- HARD RULE: Sam must stay identical in every video. Same face, same height, same hoodie colour, same hair. Only expression, pose, and props change.
- The 25 pose images are concept/reference art made from that reference image. They are NOT AI video. Check every pose against the reference before using it: same teal, same hair shape, same freckles, same jeans. If a pose looks like a different person, do not use it — regenerate it from the reference image.
- Background in every pose: plain navy. In the video the background is navy `#0A1628` (RGB 10, 22, 40).
- Never mention the channel name in any video. CTA, word-for-word, last 3 seconds only: "Follow the channel for more money tips."

## 3. The 29 poses — what each one is for

All 29 poses are listed in §3 below. You do NOT need GitHub to get them — generate them from the ONE reference image the user uploads (see §0b above), and save them in `sam-poses/`. The file names and SHA256 hashes in `sam-character/poses/README.md` on GitHub are only a verification list if you already have the files — they are NOT required, and Claude must not try to fetch them from GitHub.

Updates 2026-12-07: car pose fixed — the first car pose showed only half a car, replaced by the full-car version (whole car, all four wheels). Added home-house, bank-building, credit-freeze-lock, calendar-planning. Total 25 → 29.

| # | Pose file (short name) | Use it for | Mouth |
|---|---|---|---|
| 1 | side-walk | Walking in, journey, going to the bank / home | closed, teeth showing in profile — do not lip-sync on it |
| 2 | pointing-chart | Explaining a chart, pointing at a number | open, teeth — show the chart, do not lip-sync on it |
| 3 | explaining | Talking to camera, explaining the idea | closed, no teeth — USE THIS for lip-sync |
| 4 | happy-payoff | Payoff, win, debt-free, money grew | closed, eyes closed — no lip-sync |
| 5 | worried-bill | Hook, debt, empty wallet, shocking bill | closed — worried, no lip-sync |
| 6 | dropping-coins-jar | Saving, $100/month, putting money away | open smile, teeth — no lip-sync |
| 7 | counting-cash | Budgeting, counting money, paycheck | closed — use for talking |
| 8 | thinking-loan | Loan, mortgage, confused, deciding | closed — use for talking |
| 9 | piggy-bank | Saving, emergency fund, kids / college saving | closed — use for talking |
| 10 | phone-bank-app | Checking balance, bank app, credit score app | closed — use for talking |
| 11 | house-keys | Mortgage, buying a home, rent vs buy | closed — use for talking |
| 12 | budget-laptop | Budget, 401(k), retirement planning at a desk | closed — use for talking |
| 13 | credit-card | Credit card debt, APR, minimum payment | closed — use for talking |
| 14 | investing-chart | Investing, compound growth, rising chart | closed — use for talking |
| 15 | shopping-spending | Impulse spending, shopping mistake | open, worried — no lip-sync |
| 16 | tax-papers | Tax, deductions, IRS, filing | closed — use for talking |
| 17 | car-keys | Car lease vs buy, 84-month car loan trap | closed — use for talking |
| 18 | insurance-shield | Insurance, term vs whole life, renters, umbrella | closed — use for talking |
| 19 | graduation-student-loan | Student loans, IDR / PSLF, 529 college plan | closed — use for talking |
| 20 | signing-loan | Co-signing, signing a loan, refinance papers | closed — use for talking |
| 21 | emergency-fund-umbrella | Emergency fund, rainy-day money, protection | closed — use for talking |
| 22 | cutting-credit-card | Debt-free, cutting the card, payoff | closed — use for talking |
| 23 | paycheck | Paycheck, raise, $5,000 raise compounded | closed — use for talking |
| 24 | retirement-nest-egg | Retirement, nest egg, RMDs, Rule of 55 | closed — use for talking |
| 25 | thumbs-up-closing | Closing shot, every Reel, with the CTA | closed — use for talking / CTA |
| 26 | home-house | Home, buying a house, mortgage — full house behind him | closed — use for talking |
| 27 | bank-building | Bank, savings account, bank card — full bank behind him | closed — use for talking |
| 28 | credit-freeze-lock | Credit freeze, identity protection — padlock | closed — use for talking |
| 29 | calendar-planning | Planning, retirement dates, tax dates, RMDs — calendar | closed — use for talking |

Full file names and SHA256 hashes are in `sam-character/poses/README.md`. Verify a file by its SHA256 before you cut it out.

Topic mapping (Wave 2, `WAVE2_TOPIC_BANK_DRAFT.md`):
- Mortgages W2-01–W2-06: house-keys, thinking-loan, signing-loan, budget-laptop
- Car W2-07–W2-08: car-keys, worried-bill
- Credit / debt W2-09–W2-15: credit-card, worried-bill, phone-bank-app, cutting-credit-card
- Insurance W2-16–W2-20: insurance-shield, emergency-fund-umbrella
- Retirement W2-21–W2-32: retirement-nest-egg, investing-chart, budget-laptop, happy-payoff
- Tax / income W2-33–W2-40: tax-papers, counting-cash, paycheck, piggy-bank, graduation-student-loan

## 4. Eye blinking — ADD THIS TO EVERY SAM REEL (2026-12-07)

Manoj loved this on Reel 55. Sam blinks, mouth stays closed.

- Blink every 3-5 seconds (Reel 55: 10 blinks in 57.7s, about every 4.4s, never within 0.4s of a pose swap).
- Each blink ~150-170ms: about 5 frames at 30fps — half-closed, fully closed, fully closed, half-closed, open.
- Measure the eye positions PER POSE first (white-sclera detection on each original pose image, check by reading face crops). Eyes differ per pose — thinking-loan's are tilted, counting-cash's are downcast — so each pose needs its own eye boxes in the code. Do not guess one position for all poses.
- Draw a skin-coloured lid over each eye (Sam's cheek colour, Reel 55 used RGB 252,192,152, sampled from the cheek) with a thin dark lash line. No other face change.
- No blink in the happy-payoff shot — its eyes are already closed arcs.
- Verify on the final mp4: eyes closed in at least 2 blink frames, eyes open in most frames, mouth closed in every frame.
- Reel 55 proof: `reel-55-car-lease-vs-buy-blink.mp4` (57.7s, -18.2 LUFS), renderer `render55_blink.py` — copy of render55.py + blink only, audio copied verbatim.

## 5. Lip-sync — REMOVED, do not use unless Manoj explicitly asks again

Manoj, 2026-12-07: "remove lips movement its weird" — Reel 55 was re-rendered with NO lip movement at all. Sam's mouth stays exactly as in the pose image, closed smile, untouched in every shot. Do NOT add lip-sync to a new Reel unless Manoj explicitly asks for it again. The rules below are kept only for that case, if he ever asks.

### If lip-sync is ever asked for again — the rule that fixes the teeth problem

The teeth looked weird because the mouth was opened wide on a smiling face, in the wrong colours, outside the smile.

Do this instead:
1. Use a MOUTH-CLOSED pose for every talking shot: `explaining`, `counting-cash`, `thinking-loan`, `piggy-bank`, `phone-bank-app`, `house-keys`, `budget-laptop`, `credit-card`, `investing-chart`, `tax-papers`, `car-keys`, `insurance-shield`, `graduation-student-loan`, `signing-loan`, `emergency-fund-umbrella`, `cutting-credit-card`, `paycheck`, `retirement-nest-egg`, `thumbs-up-closing`.
2. Do NOT lip-sync on: `pointing-chart`, `dropping-coins-jar`, `side-walk`, `shopping-spending`, `happy-payoff`. Use those for silent / chart / payoff shots only.
3. Draw the mouth INSIDE the exact smile, in his own lip colours only: outer `#964638`, inner `#6E2D23`. No white teeth unless the mouth is more than 0.35 open, and then only a thin strip.
4. Mouth opening comes from the narration: faster-whisper word timings + RMS envelope per frame (see the full pipeline file, §4.5 and §6.4). Open only while a word is being spoken (`open > 0.08` to draw at all). At rest, the exact smile is untouched.
5. Never redraw the face. Never generate a new face. If the mouth looks like a moustache, the mouth is drawn too high / too wide — move it inside the smile and shrink it, do not redraw Sam.


## 4b. How we created the Sam videos — step by step, so you know exactly how

This is how Sam Reels were actually made — Reel 55 "Car lease vs buy" is the
proof, 57.7s, -18.2 LUFS. Follow these steps in order. Do not invent a different way.

### What we used to DRAW Sam
1. **The pose images themselves** — Sam is NOT drawn in code. He is an image.
   One fixed reference image (Option 3, teal hoodie), and 5-7 pose images
   generated from that ONE reference, only the pose/expression/prop changes.
   Never redraw Sam, never generate a new Sam, never use the old stickman.
2. **stickman-skill** — https://github.com/krishnagoswami52/stickman-skill
   The engine that animates Sam. A JS film rendered in headless Chromium via
   Playwright → ffmpeg, MP4 entirely from code. Skill at `~/.claude/skills/stickman/`,
   Playwright 1.65.3 + Chromium 159. It draws the pose image on a JS Canvas,
   moves it (breathing, blink, head turn, camera push-in), and records frames.
3. **Sam v3 rig** — `finance-channel/reel-01-pro-sam-teal-v3/`
   The rig to copy: `sam.js`, `film.js`, `chars.js`, `core.js`, `motion.js`,
   `props.js`, `audio_mix.py`, `film.json`, `index.html`. This is the exact-image
   puppet — Sam cut out from the reference photo, split into layers, animated
   as a puppet. Do not start from scratch, copy this rig.
4. **Python + PIL** — the cut-out and the charts.
   Cut-out: chroma-key the uniform navy background (distance > 28), fill holes,
   feather alpha 1 px. Feet plant at the same y in every shot (Reel 55: Sam
   height 770, feet y=1620, head top ~y=850). Charts: make-the-film / Motion
   Canvas / animate, live computed numbers, bars grow, numbers count up.
   Graph top half (y~170-800), Sam bottom half, never overlapping.
5. **Muse TTS + faster-whisper + SFX Kit + ffmpeg** — same as the no-Sam videos.
   Narration one file per segment, word-by-word captions (tiny model, merge
   comma tokens), SFX only, loudnorm to -18 LUFS, 1080x1920, 30fps, h264 + AAC.

### The steps, in order
**Step 1 — Topic + fact-check.** Pick from the Wave 2 bank, check it is not
done, fact-check every number first (KBB/Cox for car prices, Experian for loan
rates, Freddie Mac for mortgage rates, IRS for limits, CFPB for rules).
Reel 55: KBB/Cox Oct 2026 avg new-car $51,109; Experian avg loan $43,582 /
$767/mo 6.37%. Illustrative $40k car, assumptions labelled on screen.

**Step 2 — Script.** Hook ≤8 words with big number at 0.0s, open loop, one
idea, payoff every ~10s, end on payoff then CTA last 3s only.
Reel 55 script: "Leasing costs you $36,000 more." — 7 shots, 7 poses.

**Step 3 — Pick ONLY the 5-7 poses that match the script, in story order.**
Reel 55: worried-bill (hook) → car-keys → explaining → thinking-loan →
counting-cash → happy-payoff → thumbs-up-closing (CTA). Write the pose list
in the script file. Generate ONLY those, from the ONE reference image.

**Step 4 — Cut out each pose.** Chroma-key navy (distance > 28), fill holes,
feather 1px. Keep the full body in frame — never crop the head, never crop
the feet. Feet plant on the floor at the same y in every shot. Check each
pose against the reference: same teal, same hair, same freckles.

**Step 5 — Animate each pose in place (do NOT bend one picture).**
- One breathing transform for the whole puppet (head + torso + legs together,
  ~0.8% scale at the feet) — this stops the head floating off the neck.
- Head turns rotate about the NECK pivot only, ±4 px, small horizontal squash.
  Never translate the head away from the neck. Reel 55 v2: 3° turn toward the
  chart in the explaining shot + gentle 5px nod on the $36,041 payoff.
- Blink every 3-5s, ~150-170ms, 5 frames at 30fps. Measure eye positions PER
  POSE (they differ — thinking-loan's are tilted, counting-cash's are downcast).
  Skin lid RGB 252,192,152 + thin lash line. No blink on happy-payoff.
- Walk (side-walk pose only): feet plant and lift, legs pivot at hips, torso
  sways, foot skate = 0. Do not glide him.
- Camera: slow push-in per shot, ~4-6% over the shot, plus small sine drift.
  Never zoom so far the head is cropped.
- Mouth stays closed — NO lip-sync. (Manoj: "remove lips movement its weird".)

**Step 6 — Charts in code, Sam stays visible.** Draw charts with make-the-film /
Motion Canvas / animate, live computed numbers. Sam points at the chart; the
chart itself is code-drawn. Graph top half, Sam bottom half, no overlap.
Manoj: "ok dont remove" — do NOT remove Sam for chart clarity.

**Step 7 — Narration + captions + sound.** Muse TTS, one file per segment,
measure durations, trim silence, 8ms/25ms fades, -18 LUFS. faster-whisper
tiny, word-by-word, merge comma tokens. SFX Kit only, no music: pop on hook,
whoosh on scene change, coin sounds on payoffs, riser before the big number.

**Step 8 — Mix & verify.** 1080x1920, 30fps, h264 + AAC, -18 LUFS, true peak
≤ -1.5 dBFS, full decode clean, check frames at 1s / 25% / 50% / 75% / last
frame, no clipped text, no floating head, no foot skate. Transcribe last 11s
and grep for the channel name — zero hits. Disclaimer on screen:
"Educational only, not financial advice." Caption pill at y=1635 (Reel 55 v2:
y=1500 was tried and rejected — it covered Sam's shins).

**Step 9 — Deliver mp4 + script, then stop.** One topic, one video.
Reel 55 proof files: `reel-55-car-lease-vs-buy-blink-v2.mp4` (57.7s, -18.2 LUFS),
renderer `reel-55-car-lease-vs-buy/render55.py` + `render55_blink.py` +
`render55_v2.py`, script `reel-55-car-lease-vs-buy-script.md`.

## 5. How to build one Sam pose Reel — step by step

Follow the full pipeline file for facts, script, TTS, captions, sound, and verification. This is the Sam-pose part:

1. **Pick a topic** from `WAVE2_TOPIC_BANK_DRAFT.md`, random, never repeat a done topic. Fact-check every number first (Freddie Mac PMMS for mortgage rates, IRS for 401(k)/IRA/HSA, CFPB for PMI/credit, SSA.gov for Social Security). List sources in the script.
2. **Write the script** — hook in 0–2 s (big number, ≤8 words), stakes, 2–3 beats, payoff, CTA last 3 s. ~80 words per 30 s. One idea only.
3. **Pick 5–7 poses from §3** that match the beats, in story order: worried → walk / think → explain → act (save / pay / sign) → payoff → thumbs-up close. Write the pose list in the script file.
4. **Cut out each pose**: chroma-key the uniform navy background (distance > 28), fill holes, feather alpha 1 px. Keep the full body in frame — never crop the head, never crop the feet. Feet plant on the floor at the same y in every shot.
5. **Animate each pose in place** (JS Canvas / stickman engine, Playwright → ffmpeg, as in `reel-01-pro-sam-teal-v3/`):
   - One breathing transform for the whole puppet (head + torso + legs together, ~0.8% scale at the feet) — this is what stops the head floating off the neck.
   - Head turns rotate about the NECK pivot, ±4 px translation only, with a small horizontal squash. Never translate the head away from the neck.
   - Blink: skin-coloured ellipse over the exact eyes, 0.16 s, 8 blinks per 30 s is normal.
   - Walk (side-walk pose only): feet plant and lift, legs pivot at the hips, torso sways, foot skate = 0. Do not glide him.
   - Pointing (pointing-chart only): arm is already extended in the image — move the whole pose, do not bend the arm in code.
   - Camera: slow push-in per shot, ~6% over the shot, plus a small sine drift. Never zoom so far that the head is cropped.
6. **Charts and numbers**: draw charts in code (make-the-film / animate / Motion Canvas, per the full pipeline file). Sam points at the chart; the chart itself is code-drawn, with live computed numbers. Never put a fake number on screen.
7. **Narration**: Muse TTS, one file per segment, measure durations with ffprobe, trim silence, 8 ms fade-in / 25 ms fade-out, loudness-match to −18 LUFS.
8. **Captions**: faster-whisper tiny model, word timestamps, merge comma tokens (`"$122" + ",000"` → `"$122,000"`). Word-by-word, current word gold if it is a number, else bold white. Reinstall faster-whisper first if it is not installed — it was NOT installed on this machine on 2026-12-07.
9. **Sound**: SFX Kit only, no music, no copyrighted audio. Pop on the hook, whoosh on a scene change, coin sounds on payoffs, riser before the payoff.
10. **Mix and verify** (full pipeline file §4.6–§4.7): 1080x1920, 30 fps, exact duration, h264 + AAC, −18 LUFS, true peak ≤ −1.5 dBFS, full decode clean, check frames at 1 s / 25% / 50% / 75% / last frame, no clipped text, no floating head, no foot skate, no frozen frames. Transcribe the last 11 s and grep for the channel name — zero hits allowed. Disclaimer on screen: "Educational only, not financial advice." Assumption shown next to every projection.

## 6. What NOT to do

- Do not use AI video, AI images in the video, or an AI voice clone. These videos are code-rendered motion graphics + exact pose images, human-directed. That is why they are not labelled AI.
- Do not redraw Sam, do not generate a new Sam, do not use a stickman Sam. The old coral-hoodie stickman rig is retired.
- Do not use Blender for finance Reels. Do not use a slideshow of still images — this is pro animation: moving character, drawing charts, camera moves, transitions, count-ups, captions, sound design.
- Do not mention the channel name anywhere in the video. Do not use the old brand "MONEY IN MOTION".
- Do not publish, post, or upload a video anywhere unless Manoj explicitly says so. Deliver the mp4 file + script + storyboard, and stop.

## 7. Files Claude needs

- This file: `finance-channel/HOW_TO_MAKE_SAM_POSE_VIDEOS_FOR_CLAUDE.md`
- Full pipeline: `finance-channel/HOW_WE_CREATED_THESE_VIDEOS_FOR_CLAUDE.md`
- Pose images: `finance-channel/sam-poses/` (29 webp files, SHA256 in `sam-character/poses/README.md`)
- Locked reference: `finance-channel/media-generation-sam-option-3-fixed-0-27c53376-3943-47b1-b429-bcfb2c3cbf04.webp`
- Sam v3 rig to copy: `finance-channel/reel-01-pro-sam-teal-v3/` (`sam.js`, `film.js`, `chars.js`, `core.js`, `motion.js`, `props.js`, `audio_mix.py`)
- Character bible: `finance-channel/STICKMAN_CHARACTER.md`
- Topic bank: `finance-channel/WAVE2_TOPIC_BANK_DRAFT.md`
- Channel plan / done topics: `finance-channel/CHANNEL_PLAN.md`
- GitHub (text files only via the connector): `manojkumar166-png/stickman-lab`, branch `main`, folder `sam-character/` — rig files there, poses README at `sam-character/poses/README.md`, this guide at `sam-character/HOW_TO_MAKE_SAM_POSE_VIDEOS_FOR_CLAUDE.md`. The 25 webp pose images are in `sam-character/poses/images/` on GitHub only after a manual web upload — verify them by SHA256 against the README.
