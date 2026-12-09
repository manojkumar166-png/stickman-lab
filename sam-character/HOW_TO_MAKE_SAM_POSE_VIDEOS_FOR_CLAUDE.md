# How to Make Sam Pose Videos — Clear Instructions for Claude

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


Paste this whole file into Claude. It tells Claude exactly how to make the WealthCraft finance Reels that use Sam — the same character, in different poses — without AI video, without changing his face, and without the weird teeth lip-sync.

This file is the companion to `HOW_WE_CREATED_THESE_VIDEOS_FOR_CLAUDE.md`. That file is the full pipeline (tools, commands, loudness, verification). This file is the Sam-pose part only. Where they disagree, the full pipeline file wins on commands and paths.




## 0c. Follow OUR exact method — create it the same way we created it

Do NOT invent your own method. Do NOT use a different tool, a different order,
or a shortcut. Create the video EXACTLY the way we created Reels 48-55, step
by step, in this order — **EXCEPT the image poses** (see below).

**EXCEPTION — image poses only:** Do NOT use the 29 pose images at all — not
from our files, not from GitHub, not from any pose library. For Reels too:
CREATE the pose images fresh for THIS script, ONLY the 5-7 poses that match
it, generated from the ONE reference image the user uploads (see §0b).
This is safer — fresh images per Reel, no reused image files across videos.
The 29 poses in §3 are ONLY a menu of pose IDEAS (what pose to create for
which beat) — never image files to reuse.
Same Sam, same face/hair/hoodie — only the pose changes to match the script.
Everything else — facts, script, charts, narration, captions, sound, mix,
verification — follows our exact method below, step by step.

1. **Fact-check first** — every number, rate and claim from its primary source
   (Freddie Mac PMMS, IRS, CFPB, Experian, KBB/Cox, SSA.gov). List sources in
   the script. Never fake a number. Assumptions labelled "illustrative" on screen.
2. **Script** — hook ≤8 words with big number at 0.0s, open loop, one idea,
   payoff every ~10s, end on payoff then CTA last 3s only
   (per SCRIPT_HOOK_RETENTION_PLAYBOOK.md).
3. **Pick poses, then CREATE them fresh** — ONLY the 5-7 poses that match this
   script, from the pose menu in §3. Do NOT use any of the 29 library images.
   Generate each pose image fresh from the ONE reference image the user uploads.
4. **Cut out each pose** — chroma-key navy (distance > 28), fill holes, feather 1px.
   Feet plant at the same y in every shot.
5. **Animate in place** — breathing (~0.8% scale), blink every 3-5s (~150-170ms,
   eyes measured per pose), small head turn about the NECK pivot only, camera
   push-in ~4-6% per shot. Mouth stays closed — NO lip-sync.
6. **Charts in code** — make-the-film / Motion Canvas / animate, live computed
   numbers, bars grow, numbers count up. Graph top half, Sam bottom half,
   never overlapping. Never put a fake number on screen.
7. **Narration** — Kokoro-82M am_michael
**Voice (HARD GATE):** ONLY Kokoro-82M `am_michael` American male. Never Kokoro-82M am_michael. If it fails, wait and retry — never switch voice.
, one file per segment, measure durations, trim
   silence, 8ms fade-in / 25ms fade-out, loudness-match to -18 LUFS.
8. **Captions** — faster-whisper tiny, word-by-word, merge comma tokens,
   current word gold if it is a number, else bold white.
9. **Sound** — SFX Kit only, no music. Pop on hook, whoosh on scene change,
   coin sounds on payoffs, riser before the big number.
10. **Mix & verify** — 1080x1920, 30fps, h264 + AAC, -18 LUFS, true peak ≤ -1.5 dBFS,
    full decode clean, check frames at 1s / 25% / 50% / 75% / last frame,
    no clipped text, no floating head, no foot skate. Transcribe last 11s and
    confirm the CTA is present and the channel name appears nowhere else outside the CTA. Disclaimer on screen:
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



## Sam screen time — Reels vs long videos

- **Reels (20-90s): Sam is there FULLY.** Sam stays on screen the whole Reel,
  bottom half, charts top half, no overlap. He opens, explains, reacts and
  closes. Do not remove him for chart clarity.
- **Long videos (2-3 min and longer): Sam appears about 40%.** Sam opens the
  video (stakes), returns for the decision and the payoff/close — about 40%
  of the runtime. The remaining ~60% is full-screen charts, numbers and races
  with no Sam, so the proof gets the full screen and the poses do not repeat
  and tire the viewer. That also helps the anti-mass-produced rule.


## When Sam is NOT on screen (long videos, ~60%) — fill it with animation, invent

When Sam steps out, the screen must NEVER go empty, static, or boring. The
chart is the star now — invent something moving for every second he is gone.
Use the best repo per shot, creatively.

Ideas to use — pick the ones that fit the topic, invent more if a better one fits:
- **Full-screen race bars** — two bars racing (e.g. 15-yr vs 30-yr interest),
  live counters running beside them, the losing bar falling behind.
- **Count-up numbers** — the big number counts up live, digit by digit, with
  a tick sound on each jump, then a pop + coin sound when it lands.
- **Balance line falling/rising** — a live line chart drawing itself across
  the screen, with a moving tracker dot and a live balance readout following it.
- **Money jar / coin animations** — coins dropping into a jar, jar filling up,
  coins pouring, a piggy bank filling — Three.js for 3D coins, make-the-film
  for 2D.
- **Split-screen comparison** — left vs right, two options side by side,
  the winner's side growing gold, the loser's side shrinking grey.
- **Timeline / calendar animation** — months ticking past, a calendar flipping,
  a clock spinning, years passing with the balance changing each year.
- **Animated icons** — house, car, card, shield, lock, umbrella drawn in code
  (PIL / Motion Canvas shapes), popping in, bouncing, with a whoosh.
- **Zooming numbers** — the key number zooms in big, then the breakdown
  (principal vs interest vs fees) splits out of it into three bars.
- **Progress ring / gauge** — a ring filling to 80% / 78% (PMI), or to the
  goal amount, with the percentage counting up inside it.
- **Before/after morph** — the "before" number shrinks and fades, the "after"
  number grows gold in its place.
- **Camera moves on the chart itself** — slow push-in on the payoff number,
  pan across a long timeline, zoom out to reveal the full gap.

Rules for these shots:
- Something changes on screen every 3-5 seconds, even with no Sam.
- Every number is computed live from the script — never a still image of a chart.
- SFX on every change: tick on count-ups, whoosh on scene changes, coin on payoffs,
  riser before the big number. Many SFX, pro style.
- Sam returns for the decision and the payoff — cut back to him, don't fade
  him in slowly. A clean cut + whoosh is better.


## Layout — Reels vs long videos (adjust automatically)

**Reels — this is what we follow, confirm it:**
- Charts: TOP half of the frame (y~170-800).
- Sam: BOTTOM half, feet y=1620, head top ~y=850, height ~770.
- Captions: DOWN, word-by-word pill at y=1635, below Sam's feet with a 15px gap.
- Never overlap: chart never covers Sam, Sam never covers the chart, captions
  never cover Sam's feet or shins.
- CTA pill last 3s only, disclaimer at y=1455-1490 (above platform UI), assumption/source line at y=1820.

**Long videos (2-3 min+) — DIFFERENT layout, Sam LEFT, chart RIGHT:**
- **Short videos / Reels follow the previous rules ONLY** (charts top, Sam
  bottom, captions down). Do NOT use the long-video layout in a Reel.
- **Long videos, when Sam IS on screen (about 40%): Sam LEFT, chart over the
  REMAINING half.** Sam on the left side of the frame, chart filling the rest
  of the frame on the right. Captions (faster-whisper) DOWN, same pill at
  y=1635, across the bottom — the caption position never moves, so the viewer
  never has to hunt for the words.
- **Long videos, when Sam is NOT on screen (about 60%):** the chart EXPANDS
  to fill the full frame, numbers get bigger, captions stay down at y=1635.
- **When a full-screen number / payoff lands:** the number takes the centre
  (y~700-1100), captions stay down at y=1635, no Sam, no chart behind it.
- **When Sam returns:** cut straight back to the long-video layout instantly
  (Sam left, chart right) with a whoosh — do not fade or slide him in slowly.
- The renderer must decide this per shot from one flag: `sam_on_screen: true/false`
  and one flag `long_video: true/false`. Short video = Reel layout always.
  Long video + Sam on = Sam left / chart right. Long video + Sam off =
  full-screen chart. No shot is ever laid out by hand.


## HARD GATE — never repeat a topic, never fake a topic change

- **NEVER repeat a topic already done** — Wave 1 (Reels 01-47), Reels 48-55,
  the 3-minute Roth vs 401(k), or any other Reel in the same batch. Check the
  done list in CHANNEL_PLAN.md before starting. If it is done, pick another one.
- **NEVER fake a topic change.** Do not take the same content, same numbers,
  same script and just change the title / hook / topic name while the content
  remains the same. That is a repeat, and it will be flagged.
- Each Reel must be a genuinely different topic with genuinely different
  content, numbers, script, poses, charts and payoff. If two Reels share the
  same content under a different name, rebuild the second one with a truly
  different topic.
- This is a HARD GATE — no exceptions, every video, every time.

## 0e. Avoid the mass-produced / inauthentic flag — every video must look different

YouTube (July 2025 reused/inauthentic policy, Oct 2026 originality) and Facebook
(July 2025, stricter originality) judge the CHANNEL as a whole. Template-only,
repetitive videos get flagged as inauthentic / mass-produced, and a penalty can
hit the whole channel/Page. This is a hard rule, every video, every time.

- **Same CHARACTER is fine.** Sam must stay identical in every video — same
  face, hair, hoodie. Animated series do this. That is NOT mass-produced.
- **Same TEMPLATE is not fine.** If every video is the same poses in the same
  order, same chart layout, same shots, only the numbers swapped — that IS
  mass-produced, and it will get flagged.
- **Vary every Reel:**
  - **EVERY Reel, always — not just these 10.** Every Reel uses a different pose
    set, picked to match THAT script only, never the same set or order as any
    other Reel, past or future. Never reuse the exact same pose in the same
    shot position two videos in a row.
  - Vary which poses each Reel uses and in what order — pick only the 5-7 that
    match THAT script, never the same set twice.
  - Vary the framing, chart style and layout per Reel: bars vs line vs race vs
    count-up, where the big number sits, background details, camera push-in
    direction and speed. Not one fixed layout for all videos.
  - Generate a fresh pose or two per Reel where the script needs it, instead of
    always pulling from the same 29.
  - Different script, hook, story, payoff, charts, layouts and SFX cues every time.
- **Test before delivery:** if two Reels look like the same video with numbers
  swapped, rebuild the second one differently. Do not deliver it.
- Keep all other rules: channel name only in the CTA, no lip-sync, blink, -18 LUFS,
  fact-checked, disclaimer on screen, CTA last 3s only.




**PERMANENT RULE — every Reel, always, different poses:** This is NOT just for one batch. EVERY Reel, past and future, uses a different pose set, picked to match that script only — never the same set or order as any other Reel. Sam stays identical; poses, layouts, and charts change every time. Before delivering a Reel, check its pose set/order against Reel 55 and every other Reel — if it matches one, change it.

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
| **Kokoro-82M am_michael** (`~/workspace/finance-channel/kokoro-tts/tts.py --voice am_michael --lang en-us`) | Narration, one file per segment, trim silence, 8ms/25ms fades, -18 LUFS. | local tool |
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
4. **DO NOT generate all 29 poses, and DO NOT reuse the 29 library images.
   Generate ONLY the poses this script needs, fresh.** First write the script,
   pick the 5-7 poses that match its beats (see §3 — the 29 are a menu of pose
   IDEAS only, never files to reuse), then generate ONLY those 5-7 fresh from
   the reference image, in story order, and save them in `sam-poses/`.
   If a later script needs a different pose, generate just that one fresh then.
   Reusing the same pose image files across Reels is NOT allowed — that is
   what makes videos look mass-produced and reused.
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
- Channel name only in the CTA (spoken + on-screen, last 3s). CTA, word-for-word, last 3 seconds only: "Follow WealthCraft for more money tips."

## 3. The 29 poses — pose IDEAS only, never images to reuse

All 29 poses are listed in §3 below as IDEAS for what pose to create for each
beat. You do NOT need GitHub to get them — generate them fresh from the ONE
reference image the user uploads (see §0b above), and save them in `sam-poses/`.
Do NOT reuse the 29 library image files for any Reel, ever. The file names and
SHA256 hashes in `sam-character/poses/README.md` on GitHub are only a
verification list if you already have the files — they are NOT required, and
Claude must not try to fetch them from GitHub.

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


## 4b. How we drew the VIDEO — not Sam, the video itself

Sam is NOT drawn. Sam is a pose IMAGE placed on the frame. What is DRAWN
in code, frame by frame, is the VIDEO around him: the background, the charts,
the bars, the numbers counting up, the pills, the captions. That is what
this section tells you. Do not draw Sam. Draw the video.

### What we used to draw the video
1. **make-the-film** — https://github.com/JamesDimachkie/make-the-film
   The main drawing tool. A custom Python + PIL 2D vector renderer: Python
   code draws every frame (background, bars, lines, numbers, pills) with PIL,
   frames are piped raw into ffmpeg. No browser, no GPU, CPU-only.
   Copy `finance-channel/fast52_54/render_fast.py` for the chart parts and
   `finance-channel/reel-55-car-lease-vs-buy/render55.py` for the Sam layout —
   do not write a new renderer from scratch.
2. **Python + PIL** — the actual drawing engine.
   Canvas 1080x1920, 30fps, one `draw_frame(reel, i)` function, PIL ImageDraw.
   Palette: NAVY (10,22,40), NAVY2 (16,34,62), GOLD (245,185,66),
   GREEN (46,204,113), CORAL (228,87,46), WHITE, GREY (140,160,190).
   Fonts: DejaVuSans-Bold / DejaVuSans at `/usr/share/fonts/truetype/dejavu/`.
   Easing: `ease_out(t) = 1-(1-t)^3`, `ease_out_back`, `ease_in_out(t) = t²(3−2t)`.
   Bars grow with `ease_out`, chips pop with `ease_out_back`, line charts with
   `ease_in_out`. Text safety: a `text_fit` helper that shrinks the font until
   the text fits (never below 18 pt) — long lines must never overflow the frame.
3. **Motion Canvas** — https://motioncanvas.io
   Chart-led shots and count-ups. Code-driven animation in TypeScript, renders
   1080x1920 @ 30fps (set this explicitly — it defaults to 1920x1080 @ 60fps).
   ~0.17s/frame on CPU.
4. **animate** (Claude Code repo, math style)
   Number-led explainers. Live tracker dot, live balance readout, math-style
   charts. Renders at 24 fps — when compositing into a 30 fps Reel, map film
   time to piece frame by `* 24`, clamp to the last frame.
5. **Manim** Community v0.22.1 — backup for charts. Python, venv
   `~/workspace/motion-graphics/venv-manim`, LaTeX required. Must set
   `config.frame_width = 4.5` and `config.frame_height = 8` explicitly, or the
   scene letterboxes.
6. **Three.js** — `motion-graphics/web/` — 3D-ish shots only, spinning coin,
   3D jar. Renders in the browser, fast, no GPU needed.
7. **stickman-skill** — https://github.com/krishnagoswami52/stickman-skill
   The RENDERER for Sam Reels, not a drawing tool. A JS film rendered in
   headless Chromium via Playwright → ffmpeg. It takes the pose IMAGE, places
   it on the frame, moves it (breathing, blink, head turn, camera push-in),
   and records the frames. The charts inside those frames are still drawn
   by the tools above.
8. **ffmpeg** — the encoder, not a drawing tool. Raw RGB frames piped in, out
   comes `libx264 -pix_fmt yuv420p -preset veryfast -crf 18 -movflags +faststart`,
   1080x1920, 30fps, h264 + AAC.

How to choose, per shot: number race / count-up → make-the-film; big chart →
Motion Canvas, Manim as backup; live tracker / math curve → animate; 3D object
→ Three.js. If one tool's shot looks flat, try another tool for that shot and
pick the best-looking one.

### How the video was drawn, step by step (Reel 55 proof, 57.7s, -18.2 LUFS)
**Step 1 — Background.** Navy `#0A1628` filled on every frame. Nothing else
is the background. Sam's pose image is cut out (chroma-key navy, distance > 28,
fill holes, feather 1px) and pasted on top of it. Sam height 770, feet y=1620,
head top ~y=850.

**Step 2 — Charts drawn in code, top half only.** Bars y=480-570 and 700-790,
numbers y~170-800, live computed from the same functions as the script.
Graph top half, Sam bottom half, never overlapping. Never hard-code a number
on screen that the script computes differently.

**Step 3 — Numbers count up live.** The payoff number ($36,041) counts up on
screen, the balance line falls over time with threshold lines drawn across it,
the bars grow with `ease_out`. Nothing is a still image of a chart — it is
drawn fresh on every frame, so it moves.

**Step 4 — Captions drawn on every frame, word by word.** From `words.json`
(faster-whisper tiny, merge comma tokens). Current word gold if it is a number,
else bold white; spoken words white; unspoken light grey. Pill rounded
rectangle `[40, 1620, 1040, 1620+total_h]`, radius 28, fill (8,18,34),
outline (50,75,110), 44 pt bold, line height 62 px. Caption pill at y=1635
(y=1500 was tried and rejected — it covered Sam's shins).

**Step 5 — CTA + disclaimer drawn on the frame.** Disclaimer on every scene:
"Educational only, not financial advice." centred at y=1455-1490 (above platform UI), 28 pt, grey.
CTA pill last ~3s only: rounded rectangle `[190, 980, 890, 1110]`, radius 65,
gold fill, navy text "Follow WealthCraft for more money tips." at 36 pt.

**Step 6 — Frames streamed to ffmpeg, never saved to disk.** Pipe raw RGB
frames into ffmpeg, out comes the mp4. Checks mode first: render 5 stills
(1s, 25%, 50%, 75%, dur-1s) and LOOK at them. Fix clipping before the full render.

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
7. **Narration**: Kokoro-82M am_michael, one file per segment, measure durations with ffprobe, trim silence, 8 ms fade-in / 25 ms fade-out, loudness-match to −18 LUFS.
8. **Captions**: faster-whisper tiny model, word timestamps, merge comma tokens (`"$122" + ",000"` → `"$122,000"`). Word-by-word, current word gold if it is a number, else bold white. Reinstall faster-whisper first if it is not installed — it was NOT installed on this machine on 2026-12-07.
9. **Sound**: SFX Kit only, no music, no copyrighted audio. Pop on the hook, whoosh on a scene change, coin sounds on payoffs, riser before the payoff.
10. **Mix and verify** (full pipeline file §4.6–§4.7): 1080x1920, 30 fps, exact duration, h264 + AAC, −18 LUFS, true peak ≤ −1.5 dBFS, full decode clean, check frames at 1 s / 25% / 50% / 75% / last frame, no clipped text, no floating head, no foot skate, no frozen frames. Transcribe the last 11 s and confirm the CTA is present and the channel name appears nowhere else outside the CTA. Disclaimer on screen: "Educational only, not financial advice." Assumption shown next to every projection.

## 6. What NOT to do

- Do not use AI video, AI images in the video, or an AI voice clone. These videos are code-rendered motion graphics + exact pose images, human-directed. That is why they are not labelled AI.
- Do not redraw Sam, do not generate a new Sam, do not use a stickman Sam. The old coral-hoodie stickman rig is retired.
- Do not use Blender for finance Reels. Do not use a slideshow of still images — this is pro animation: moving character, drawing charts, camera moves, transitions, count-ups, captions, sound design.
- Do not mention the channel name anywhere in the video except the CTA. Do not use the old brand "MONEY IN MOTION".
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
