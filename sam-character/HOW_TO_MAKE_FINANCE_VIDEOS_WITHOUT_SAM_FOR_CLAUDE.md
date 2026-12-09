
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
  - Never reuse the exact same pose in the same shot position two videos in a row.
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


# How to Make Finance Videos WITHOUT Sam — Step by Step, Exactly How We Created Them

Paste this whole file into Claude. Follow it step by step, in order, from
Step 0 to Step 9. Do not skip a step. Do not invent your own method.

These are the finance videos with NO character in them — pure motion graphics,
charts and numbers. This is how Reels 01-47, Reel 48, Reels 52-54 and the
3-minute Roth vs 401(k) video were made.

No Sam. No poses. No character at all. The chart is the star.

---

## Step 0 — START HERE: ask the user to select a topic

Do this FIRST, before writing anything, before building anything:

1. **ASK the user to select a topic.** Do not pick one yourself, do not
   auto-select, do not start with a random topic. Present 5-8 topic options
   from the Wave 2 topic bank (mortgages, credit/debt, insurance, retirement,
   tax, everyday money), each with its hook in one line, and ask the user to
   pick ONE — by number or by name.
   Example options: 15 vs 30 year mortgage, one extra mortgage payment a year,
   credit freeze, HSA triple tax-free, Roth IRA vs 401(k), car lease vs buy,
   PMI cancel, 2026 contribution limits.
2. **WAIT for the user's reply.** Do nothing else until they pick a topic.
   If they give their own topic instead, use that — fact-check it first (Step 2).
3. **After they pick:** do Steps 1-9 below, in order.
4. **One topic, one video, then stop.** Do not start a second video unless
   the user asks for one.

In short: paste → Claude asks you to select a topic → you pick → Claude
creates the script → Claude makes the video.

---

## Step 1 — Pick a topic, check it is not done

1. Read `CHANNEL_PLAN.md` (done topics) and `WAVE2_TOPIC_BANK_DRAFT.md`
   (40 topics, W2-01–W2-40).
2. The user picked the topic in Step 0. Check it is NOT already done.
   Never repeat a done topic, including close cousins. Wave 1 (Reels 01-47)
   is done.
3. If it IS done, tell the user and ask them to pick another one.

---

## Step 2 — Fact-check FIRST, before any script

Check sources for EVERY fact, rate, and claim. Never fake a number, a rate,
or a rule. If a figure can't be verified, it does NOT go in the script —
use a clearly labelled illustrative example instead.

Where to check what:
- Mortgage rates: Freddie Mac PMMS, cite the week ending date.
- 401(k) / IRA / HSA limits: IRS (IR-2025-111, Notice 2025-67, Rev. Proc. 2025-19).
- PMI / mortgage rules: CFPB. Credit scores: myFICO / CFPB.
- Social Security: SSA.gov. Insurance: III.org / NAIC.
- Credit-card APR: Federal Reserve G.19. Student loans: studentaid.gov
  (rules change — never reuse old figures).

Compute, don't guess:
- Monthly payment: `m = P·r / (1 − (1+r)^−n)`, `r = annual/12`, `n = years·12`.
- Walk the balance month by month for interest totals and payoff dates.
- Future value: `FV = pmt · (((1 + r)^n − 1) / r)`.

Save the script as `reel-XX-<topic-slug>-script.md` in
`~/workspace/finance-channel/`, with a Sources section naming the primary
source and date.

---

## Step 3 — Write the script: hook, beats, payoff, CTA

Structure: Hook (0–2 s, big number, ≤8 words) → Stakes (what you lose) →
2–3 beats, each with a live number / race / chart → Payoff (final gap,
big number) → CTA (last 3 s only).

Rules from the Script Hook & Retention Playbook:
- Hook ≤8 words, big number on screen at 0.0s AND spoken in the first 3s.
  Write 3 hook variants, pick the strongest. Never use the first draft.
- Open loop: promise the answer, delay it. NEVER give the payoff number
  in the hook.
- A payoff every ~10 seconds: a new number, a twist, a "but wait".
- One idea per Reel. Speak to "you". Short sentences, 8-12 words each,
  no sentence over 15 words. One number per sentence.
- Something changes on screen every 3–5 seconds.
- End on the payoff, then CTA. CTA, word-for-word, always:
  "Follow WealthCraft for more money tips."
- Channel name only in the CTA (spoken + on-screen, last 3s). No on-screen brand,
  no narration mention, no caption mention outside the CTA.

Write the narration as numbered segments with start times. Segments are
recorded separately (one TTS file per segment) so the film clock is built
from MEASURED durations, not estimates. Standard clock: 0.5 s lead,
0.4 s gaps between segments, ~1.1 s tail.
Write numbers in narration as words ("one hundred fifty dollars",
"seven point two one percent") so TTS pronounces them naturally; on-screen
text shows the digits ("$150", "7.21%").

Lengths by content type: money facts 20–30 s; financial mistakes 30–45 s;
credit education 45–60 s; investing / retirement 60–90 s; detailed
tutorials 2–3 min.

---


**Voice (HARD GATE):** ONLY Kokoro-82M `am_michael` American male. Never Kokoro-82M am_michael. If it fails, wait and retry — never switch voice.

## Step 4 — Narration: Kokoro-82M am_michael, then clean it

One file per script segment. Keep the raw files — never regenerate a saved
raw clip.

```bash
cd ~/workspace/finance-channel/kokoro-tts && .venv/bin/python tts.py --text "<segment text>" --voice am_michael --lang en-us --output r<NN>_seg<n>.wav
# one file per segment
ffprobe -v error -show_entries format=duration -of csv=p=0 r53_seg1.mp3
# measure EVERY segment — the whole film clock depends on it
```

Clean each clip: trim leading silence below −50 dB, trailing silence below
−60 dB keeping ~150 ms, add 8 ms fade-in and 25 ms fade-out,
loudness-match to −18 LUFS. See the full pipeline file §4.4 for the exact
ffmpeg command.

---

## Step 5 — Captions: faster-whisper (tiny, CPU int8)

WARNING: faster-whisper was NOT installed on this machine on 2026-12-07.
Reinstall before any caption work: `pip install faster-whisper`, then verify
`python3 -c "from faster_whisper import WhisperModel; print('ok')"`.

```python
from faster_whisper import WhisperModel
model = WhisperModel("tiny", device="cpu", compute_type="int8")
segments, _ = model.transcribe("r53_seg1.mp3", word_timestamps=True, language="en")
```

- Transcribe each segment separately and offset by its measured start time
  on the film clock.
- Merge comma tokens: Whisper splits thousands — `"$122" + ",000"` must
  become `"$122,000"`. Merge any word that is only punctuation into the
  previous word.
- Save as `words.json` with `{"w", "s", "e"}` per word, absolute film times.
  The words must exist BEFORE the render if captions are baked in.

---


## What we used to DRAW the videos — read this before Step 6

These are the exact tools we used to draw every frame. Use these, nothing else.
No AI video, no AI images, no Blender, no slideshow.

1. **make-the-film** — https://github.com/JamesDimachkie/make-the-film
   The main drawing tool for Reels 48, 52-54. A custom Python + PIL 2D vector
   renderer: Python code draws every frame (bars, lines, numbers, pills) with
   PIL, frames are piped raw into ffmpeg. No browser, no GPU, CPU-only.
   Copy `finance-channel/fast52_54/render_fast.py` and edit it — do not write
   a new renderer from scratch. Frames stream to ffmpeg, never saved to disk.

2. **Motion Canvas** — https://motioncanvas.io
   Chart-led Reels and count-ups. Code-driven animation in TypeScript, renders
   1080x1920 @ 30fps (set this explicitly — it defaults to 1920x1080 @ 60fps).
   ~0.17s/frame on CPU. Used for chart-led Reels and the 3-minute Roth vs 401(k).

3. **Manim** Community v0.22.1
   Chart explainers, backup to Motion Canvas. Used for Reels 01-47.
   Python, venv `~/workspace/motion-graphics/venv-manim`, LaTeX required.
   Must set `config.frame_width = 4.5` and `config.frame_height = 8` explicitly,
   or the scene letterboxes.

4. **animate** (Claude Code repo, math style)
   Number-led explainers. Live tracker dot, live balance readout, math-style
   charts. Renders at 24 fps — when compositing into a 30 fps Reel, map film
   time to piece frame by `* 24`, clamp to the last frame.

5. **Three.js** — `motion-graphics/web/`
   3D-ish shots only — spinning coin, 3D jar. Renders in the browser, fast,
   no GPU needed. Use it only for a shot that needs a 3D object.

6. **Python + PIL** — the actual drawing engine under make-the-film.
   Canvas 1080x1920, 30fps, one `draw_frame(reel, i)` function, PIL ImageDraw.
   Palette: NAVY (10,22,40), NAVY2 (16,34,62), GOLD (245,185,66),
   GREEN (46,204,113), CORAL (228,87,46), WHITE, GREY (140,160,190).
   Fonts: DejaVuSans-Bold / DejaVuSans at `/usr/share/fonts/truetype/dejavu/`.
   Easing: `ease_out(t) = 1-(1-t)^3`, `ease_out_back`, `ease_in_out(t) = t²(3−2t)`.

7. **ffmpeg** — the encoder, not a drawing tool.
   Raw RGB frames piped in, out comes `libx264 -pix_fmt yuv420p -preset veryfast
   -crf 18 -movflags +faststart`, 1080x1920, 30fps, h264 + AAC.

How to choose: number race / count-up → make-the-film; big chart → Motion
Canvas, Manim as backup; live tracker / math curve → animate; 3D object →
Three.js. If one tool's shot looks flat, try another tool for that shot and
pick the best-looking one.

## Step 6 — Draw the video: copy render_fast.py, do not start from scratch

Reference implementation: `~/workspace/finance-channel/fast52_54/render_fast.py`
(Reels 52–54) and `~/workspace/finance-channel/render_reel48_mtf.py` (Reel 48).
Copy one of those files and edit it for the new topic. Do not write a new
renderer from scratch.

- Canvas: Python + PIL. `W, H = 1080, 1920`, `FPS = 30`. One
  `draw_frame(reel, i)` function returns a PIL image for frame `i` at time
  `t = i / FPS`. Scenes are functions taking the draw context and time,
  dispatched by a `STARTS` list of segment start times.
- Palette, exact RGB — use these, do not improvise: NAVY (10, 22, 40),
  NAVY2 (16, 34, 62), GOLD (245, 185, 66), GREEN (46, 204, 113),
  CORAL (228, 87, 46), WHITE (255, 255, 255), GREY (140, 160, 190).
- Fonts: DejaVuSans-Bold / DejaVuSans at `/usr/share/fonts/truetype/dejavu/`.
- Text safety: a `text_fit` helper that shrinks the font until the text fits
  the max width (never below 18 pt). Long lines must never overflow the frame.
- Easing, copy verbatim: `ease_out(t) = 1-(1-t)^3`, `ease_out_back`,
  `ease_in_out(t) = t²(3−2t)`. Bars grow with `ease_out`, chips pop with
  `ease_out_back`, line charts with `ease_in_out`.
- Disclaimer on every scene: "Educational only, not financial advice."
  centred at y=1455-1490 (above platform UI), 28 pt, grey. Assumption / source line at y=1820.
- CTA pill (last ~3 s only): rounded rectangle `[190, 980, 890, 1110]`,
  radius 65, gold fill, navy text "Follow WealthCraft for more money tips."
  at 36 pt.
- Captions, word-by-word from `words.json`: current word gold if it is a
  number, else bold white; spoken words white; unspoken words light grey.
  Window: 3 words back, 6 forward; ≤5 words per line, max width 920 px,
  max 2 lines; pill rounded rectangle `[40, 1620, 1040, 1620+total_h]`,
  radius 28, fill (8, 18, 34), outline (50, 75, 110), 44 pt bold,
  line height 62 px.
- Numbers on screen must be computed live from the same functions as the
  script. Never hard-code a number on screen that the script computes differently.
- Encoding: pipe raw RGB frames into ffmpeg —
  `ffmpeg -y -v error -f rawvideo -pix_fmt rgb24 -s 1080x1920 -r 30 -i - -an -c:v libx264 -pix_fmt yuv420p -preset veryfast -crf 18 -movflags +faststart /tmp/fast<NN>/video_only.mp4`.
  Never store all frames on disk — stream them.
- Checks mode first: render 5 stills (1 s, 25%, 50%, 75%, dur−1 s) and LOOK
  at them. Fix clipping before the full render.

### Step 6b — Pick the right tool per shot, creatively

Do not force one repo for the whole video. Pick the best tool for EACH shot:
- **make-the-film** (`~/workspace/custom-skills/make-the-film/`): race shots,
  number explainers, payment races, bar charts, payoff bars. The Reel 48 /
  52–54 look. ~2.5 min for a 78 s video.
- **animate** (`~/workspace/motion-graphics/claude-code-repos/animate/`,
  math style): number-led explainers. Live tracker dot, live balance readout,
  count-ups. Rendered at 24 fps — when compositing into a 30 fps Reel, map
  film time to piece frame by `* 24`, clamp to the last frame. Do not stretch
  piece frames to 30 fps.
- **Motion Canvas** (`~/workspace/motion-graphics/fast-repos/motion-canvas-test/`):
  chart-led Reels, count-ups, clean charts. Always set 1080x1920 / 30 fps
  before rendering (it defaults to 1920x1080 @ 60 fps). ~0.17 s/frame.
- **Manim** (venv `~/workspace/motion-graphics/venv-manim`): backup for charts.
  Must set `config.frame_width = 4.5` and `config.frame_height = 8` explicitly,
  or the scene letterboxes. Never use `FadeIn(..., scale=1.2)` on wide text —
  it clips.
- **Three.js** (`~/workspace/motion-graphics/web/`): 3D-ish shots only —
  spinning coin, 3D jar.
- **Do NOT use Blender for finance Reels.** CPU-only, ~3–4 min per full frame.
  Do NOT use AI video, AI images, or any AI video model.
- If one repo's shot looks flat, try another repo for that shot before
  settling. Compare, pick the best-looking one, and say in the script which
  repo you used for each shot and why.

---

## Step 7 — Sound design + mix: SFX Kit, then loudnorm to −18 LUFS

- SFX source: `~/workspace/motion-graphics/sfx/sfx-kit/` — 320 CC0 WAVs.
  Files actually used: `pops/pop-large-bubble.wav`, `pops/pop-medium-in.wav`,
  `whooshes/whoosh-medium-soft.wav`, `money/money-coin-stack.wav`,
  `money/money-coin-drop.wav`, `money/money-coins-pour.wav`,
  `risers-and-fallers/riser-2s-soft.wav`, `swishes-and-zips/swish-medium.wav`.
- Placement: pop on the hook stamp; whoosh when a chart draws or a scene
  changes; coin-stack / coin-drop / pour on payoffs; riser before the payoff;
  pop on the end card. One cue per beat — never a wall of sound, never music.
- Mix pattern (copy `fast52_54/mix_audio.py`): one ffmpeg `-filter_complex`
  with every input delayed onto the film clock, SFX at volume 0.4–0.6, then
  `amix, loudnorm=I=-18:TP=-1.5:LRA=11` to a WAV, then marry to picture with
  `-map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -t <DUR>`.
- Measure the delivered file:
  `ffmpeg -i reel-XX-topic.mp4 -map 0:a:0 -af ebur128=peak=true -f null -`
  — want Integrated ≈ −18.0 LUFS, True Peak ≤ −1.0 dBFS.

---

## Step 8 — Verify before delivery: always, no exceptions

```bash
ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,r_frame_rate -of default=noprint_wrappers=1 reel-XX-topic.mp4
ffmpeg -v error -xerror -i reel-XX-topic.mp4 -map 0:v:0 -map 0:a:0 -f null -
ffmpeg -y -v error -i reel-XX-topic.mp4 -ss 1 -frames:v 1 /tmp/check_1s.png
# check at 1 s, 25%, 50%, 75%, dur-1 s, and the last frame. Full-frame? No letterboxing, no clipped text, chart not cut off.
```

- **Channel-name check (mandatory):** transcribe the final audio tail
  (last 11 s) with faster-whisper and confirm the CTA sentence is present
  (`"follow wealthcraft for more money tips" in text.lower()`) and that
  `wealthcraft` appears nowhere else outside the CTA.
  Pattern: `fast52_54/verify_cta.py`.
- **Checklist:** duration exact · 1080x1920 · 30 fps · h264 + AAC ·
  loudness −18 LUFS · no clipped text · channel name only in the CTA · disclaimer on screen · illustrative assumption shown ·
  sources listed in the script file.
- **Deliverables:** the −18 LUFS mp4 in `~/workspace/finance-channel/`
  named `reel-XX-<topic-slug>.mp4`, plus the script md. Record it in
  `CHANNEL_PLAN.md` Done topics. Say what you checked and what you could
  not check.

---

## Step 9 — Worked example: Reel 53, "Cancel PMI" (W2-03)

Copy this Reel's structure for a new fast Reel. Do not start from scratch.

- File: `reel-53-pmi-cancel.mp4` — 46.7 s, 1080x1920, 30 fps, −18.2 LUFS,
  3,122,429 bytes.
- Topic: PMI — the fee you can cancel. $400,000 home, 10% down, $360,000 loan,
  PMI 0.5% per year = $150 per month, $1,800 per year.
- Source: CFPB — cancel on request at 80% LTV, auto-terminates at 78% LTV.
- Numbers, all computed, not guessed:
  - Cancel on request at 80%: balance $320,000, about month 103, about 8.6 years.
  - Auto-terminates at 78%: balance $312,000, about month 118, about 9.8 years.
  - Total PMI if you never cancel: $150 × 118 months = $17,700.
- Assumption line on screen: "Illustrative: $400,000 home, $360,000 loan, PMI 0.5%/yr - CFPB 80% / 78% rules"
- Shots (make-the-film pattern):
  1. Hook — "$150 a month for insurance that protects the bank." Big $150, pop sound.
  2. Setup — down-payment split bar: $40,000 down, $360,000 loan.
  3. Race / clock — balance line falling over time, with 80% and 78% threshold
     lines drawn across it. Live balance counter.
  4. Payoff — $17,700 counter, coin-stack sound.
  5. Close — gold CTA pill, "Follow WealthCraft for more money tips."
- Segment starts (film clock): `[0.5, 6.3, 18.94, 31.38, 38.08]` — 5 narration segments.
- SFX cues: pop at 3.0 s, whoosh at 19.5 s, coin-stack at 33.0 s, pop at 44.5 s.
- Tool: make-the-film (custom Python + PIL 2D vector renderer, frames piped raw to ffmpeg).

The other proof Reels, same method:
- Reel 48, "15 vs 30 year mortgage", 78.0 s, −17.9 LUFS. $400k loan, 15-yr
  $3,484/mo / $227,197 interest, 30-yr $2,718/mo / $578,430 interest, gap
  $351,233. Rates Freddie Mac PMMS week ending Dec 3, 2026: 30-yr 7.21%, 15-yr 6.50%.
- Reel 52, "Mortgage points", 58.6 s, −18.4 LUFS. 1 point = $4,000 buys
  7.21% → 6.96%, $2,718 → $2,650/mo, saves $67/mo, break-even month 59,
  $24,260 interest saved.
- Reel 54, "2026 limits", 45.0 s, −17.8 LUFS. 401(k) $24,500, +$8,000 at 50,
  +$11,250 at 60–63 (replaces, does NOT stack); IRA $7,500; HSA $4,400 self /
  $8,750 family. Sources: IRS IR-2025-111, Rev. Proc. 2025-19. The 401(k)
  ladder in Reel 54 is a genuine animate math piece (24 fps frames composited
  into the 30 fps Reel).

---

## What NOT to do

- Do not use Sam, poses, or any character in this format.
- Do not use AI video, AI images in the video, or an AI voice clone.
  These videos are code-rendered motion graphics, human-directed.
- Do not use a slideshow of still images. This is pro animation: drawing
  charts, races, count-ups, camera moves, transitions, captions, sound design.
- Do not use Blender for finance Reels. Do not use Remotion as a main tool
  (too slow, ~18–20 min per 30 s).
- Do not mention the channel name anywhere. Do not use the old brand
  "MONEY IN MOTION".
- Do not publish, post, or upload a video anywhere unless the user explicitly
  says so. Deliver the mp4 file + script, and stop.
- Do not make a near-copy of a previous Reel — different story, hook and chart
  every time, or YouTube/Facebook will flag it as mass-produced / repetitive.
  Read `sam-character/MONETIZATION_RULES.md` before building.

## Files Claude needs

- This file: `finance-channel/HOW_TO_MAKE_FINANCE_VIDEOS_WITHOUT_SAM_FOR_CLAUDE.md`
- Script playbook: `sam-character/SCRIPT_HOOK_RETENTION_PLAYBOOK.md`
- Monetization rules: `sam-character/MONETIZATION_RULES.md`
- Full pipeline (both formats): `sam-character/HOW_WE_CREATED_THESE_VIDEOS_FOR_CLAUDE.md`
- Render code to copy: `finance-channel/fast52_54/render_fast.py`,
  `finance-channel/fast52_54/mix_audio.py`, `finance-channel/fast52_54/whisper_words.py`,
  `finance-channel/fast52_54/verify_cta.py`, `finance-channel/render_reel48_mtf.py`
- Topic bank: `finance-channel/WAVE2_TOPIC_BANK_DRAFT.md`
- Channel plan / done topics: `finance-channel/CHANNEL_PLAN.md`
