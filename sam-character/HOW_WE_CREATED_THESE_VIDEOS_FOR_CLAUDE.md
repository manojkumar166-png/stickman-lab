# How We Created These Videos — Complete Guide for Claude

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


Paste this whole file into Claude as instructions. It describes exactly how the WealthCraft finance Reels were made, both types, with the exact commands, paths, numbers and mistakes — so Claude can replicate the method and build the next videos the same way.

Claude is different from ChatGPT here: Claude runs commands directly in a Linux VM (this machine), so this guide gives the real pipeline — the actual scripts, repos, file paths and shell commands — not just a description. Do not ask Claude to "generate the video". Claude renders the video by running the code pipeline below.

Companion file: `HOW_WE_CREATED_THESE_VIDEOS_FOR_CHATGPT.md` (same method, written for ChatGPT). This file must not contradict it. Where the two disagree, this file wins on commands and paths, because it was checked against the machine.

---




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

## 1. The Channel — Locked Facts

- **Channel name: WealthCraft.** The channel name appears ONLY in the CTA (last 3 seconds, spoken + on-screen) — nowhere else in the video: no brand text in the hook/body, no narration mention outside the CTA, no caption mention. This is checked mechanically before delivery (see §9). (Changed 2026-12-07: Manoj renamed the channel WealthCraft and said to include the name in the Reels — this reverses the old never-mention rule.)
- **CTA, always, word-for-word:** "Follow WealthCraft for more money tips." It goes in the last 3 seconds only, as on-screen text and narration.
- **Audience:** US viewers FIRST (maximum RPM), then UK / Canada / Europe. US dollars ($) only. American examples: 401(k), Roth IRA, FICO, mortgage rates, Social Security, HSA, IRA. American English narration and captions. Adults 25–54. Everyday American households (rent, paycheck, 401(k), credit card) — never Indian examples, never rupees, never Indian financial products.
- **Format, always:** vertical 9:16, 1080x1920, 30 fps, h264 + AAC, `-movflags +faststart`, audio 192 kbps AAC.
- **Loudness:** −18 LUFS integrated, true peak −1.5 dBFS or lower. Measured with `ebur128` on the delivered file, never guessed.
- **Visual system:** dark navy background `#0A1628` (RGB 10, 22, 40), gold `#F5B942` (245, 185, 66) for growth / numbers, green for gains (`#2ECC71` / 46, 204, 113 in the PIL renders, `#3ECF6E` in the Sam film), white for text, grey (140, 160, 190) for secondary text, coral (228, 87, 46) for warnings / costs. One chart per Reel, big numbers, glow on the key line. Caption pill background (8, 18, 34) with outline (50, 75, 110).
- **Lengths by content type (locked):** money facts 20–30 s; financial mistakes 30–45 s; credit score education 45–60 s; investing explanations 60–90 s; retirement planning 60–90 s; detailed tutorials 2–3 min. 12–15 s hook cuts remain for reach. Reels must be at least 10 s for Facebook monetization.
- **Script rules:** hook in the first 2 seconds (big number, ≤8 words, big number at 0.0 s); open loop (promise a payoff early, deliver it at the end); one idea per Reel, no tangents; something changes on screen every 3–5 seconds; speak to "you" with relatable stakes; payoff, then CTA. Retention killers, never allowed: slow start, jargon without explanation, three numbers at once, no payoff.
- **Narration pace:** ~80 words per 30 s, ~240 words per 2-min tutorial.
- **Money rules (honesty + compliance):** educational only, never personalised advice. Every Reel carries on screen: "Educational only, not financial advice." Every projection states its assumption on screen (e.g. "Illustrative: 7% average annual return, not guaranteed"). No stock tips, no guaranteed returns, no get-rich-quick claims, no crypto tips. Numbers must be computed, not guessed. Show the assumption next to the result.
- **Facebook / YouTube monetization rules:** 100% original content (every frame code-rendered by us, no reused clips, no stock footage passed off as ours); no copyrighted music (only our own SFX and original audio); no misleading financial claims; no engagement bait ("share this or you'll stay poor", begging for likes/comments/shares); no misinformation; authentic growth only (never buy views or followers). Facebook Content Monetization is invite-only with no published follower/view threshold.
- **Why this is not labelled AI:** motion graphics are CODE-RENDERED, not AI-generated video. No AI video model, no AI images in the video. That is why YouTube does not label it as AI and does not demonetise it — it is animation / motion graphics, human-directed. Never add anything that would change that (no AI video, no AI images, no AI voice clone of a real person).
- **Cadence:** 1 Reel per day to start (5–7 per week). Post around 11:00–12:00 Chicago time. Cross-post to Instagram Reels, YouTube Shorts, TikTok. Facebook Reels is primary.
- **RPM reality (creator-reported, not a guarantee):** most Reels creators earn $0.02–$0.20 per 1,000 views; finance is the top niche at a reported $0.30–$2.00+ per 1,000 views. Meta publishes no fixed rate.
- **Token hard gate (Manoj, 2026-12-06):** stop the production run when additional tokens reach 500M left. At last check ~753M were left — the gate was NOT hit; the Wave 1 run stopped because the topic bank was exhausted, not because of tokens.

## 2. The Machine — What You Are Running On

Everything in this guide was built and measured on this machine. Do not assume a different machine.

- Linux VM, root, **4 CPUs, ~7.7 GB RAM, NO GPU** (CPU-only). This decides every tool choice: anything that needs a GPU, or renders slower than ~0.2 s/frame at 1080x1920, is out.
- `ffmpeg 8.1.2`, `node v24.22.1`, `npm 10.9.4`, `python3 3.12.3`, `PIL 10.2.0`, `numpy 2.5.5`.
- Disk: 150 GB total, ~148 GB free at last check (2026-12-06). `/tmp` is tmpfs, only ~512 MB — **never put large intermediates in /tmp** (video renders, mixes). Use the project folder or `~/workspace` for intermediates. Check-frame PNGs in `/tmp` are fine.
- **Apt / system installs do NOT survive VM replacements; the home directory does.** Anything installed with `apt` (Blender 4.0.2, Kdenlive 23.08.5) can vanish overnight. Anything under `~/workspace/` or `~/.claude/skills/` survives. Prefer portable installs inside the workspace (e.g. portable Blender 5.3.0 at `~/workspace/motion-graphics/blender/`, Playwright Chromium in `~/.cache/ms-playwright/`).
- Working directory for all finance work: `~/workspace/finance-channel/`. Motion-graphics toolkit: `~/workspace/motion-graphics/`.
- Fonts used by the PIL renders: `/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf` and `DejaVuSans.ttf`. The JS/Canvas renders use `Arial, sans-serif` (falls back in headless Chromium).
- **Never publish, post, send, or upload anything anywhere unless Manoj explicitly says so.** Preparing files is not authorization to publish. Videos are delivered as files in `~/workspace/finance-channel/`; Manoj decides distribution. (48 finished mp4s were waiting for Telegram Saved Messages at last count — Manoj still needs to log in to Telegram.)

---

## 3. Tools and Repos — Exact Locations, Versions, and What Each Is Best For

Do not force one tool for everything. Pick intelligently, per shot. The table below is the whole toolkit, with the exact path on this machine and the measured speed. "Best for" is from real test renders, not from READMEs.

| Tool / Repo | Exact location / version | Best for | Measured speed (this CPU-only machine) |
|---|---|---|---|
| **make-the-film** (skill) | `~/workspace/custom-skills/make-the-film/` (`SKILL.md` + `TOOLING.md`); repo clone `~/workspace/motion-graphics/repos/make-the-film` | Race shots, number explainers, payment races, bar charts, payoff bars. The Reel 48 / 52–54 look. | ~2.5 min for a 78 s video, 2,340 frames. ~4–5 min total per Reel incl. TTS + whisper + mix |
| **animate** (Claude Code repo, `cth9191/animate`) | `~/workspace/motion-graphics/claude-code-repos/animate/`; pieces in `pieces/`; tools `tools/export.mjs`, `tools/review.mjs`, `tools/voice.mjs` | Number-led explainers, math style. Live tracker dot, live balance readout, count-ups. | ~54 ms/frame; 8 s test exported in ~37 s total. Export is 24 fps by default — see §5.4 |
| **Motion Canvas 3.17.2** | Working project `~/workspace/motion-graphics/fast-repos/motion-canvas-test/` (scaffolded with `npx @motion-canvas/create`, NOT from the repo clone); repo clone `~/workspace/motion-graphics/fast-repos/motion-canvas/` — do not execute code inside the clone | Chart-led Reels, count-ups, clean charts, morphing diagrams | ~0.17 s/frame; ~2.5–3 min per 30 s Reel. ~7–9× faster than other Chromium capture routes |
| **stickman-skill engine** | Skill `~/.claude/skills/stickman/`; scripts `~/.claude/skills/stickman/scripts/` (`build.py`, `stills.py`, `storyboard.py`, `audit.py`, `audio_kit.py`, `tts.py`, `common.py`); repo `https://github.com/krishnagoswami52/stickman-skill` (MIT) | Character-led story Reels, Sam puppet, sets, cinematic camera work, storyboard previews, per-shot re-renders | 4m35s for 900 frames (30 s, 4 parallel jobs) |
| **Manim Community v0.22.1** | venv `~/workspace/motion-graphics/venv-manim` (475 MB) + LaTeX (texlive — needed for axis numbers) | Charts, backup for explainers, maths-native work | Medium; ~4m41s for the 30 s Reel 01 |
| **faster-whisper (tiny model)** | **NOT currently installed — reinstall before use** (see §4.4). Used as `WhisperModel("tiny", device="cpu", compute_type="int8")` | Word-by-word captions from narration; lip-sync timings (word intervals + RMS envelope) | Faster than realtime |
| **Kokoro-82M am_michael** | `~/workspace/finance-channel/kokoro-tts/tts.py --voice am_michael --lang en-us` | All narration, American male | Seconds per segment |
| **SFX Kit by Wyzowl** | `~/workspace/motion-graphics/sfx/sfx-kit/` — 320 CC0 WAVs, 65 MB, plain audio files, no install | Full sound design on every Reel: whooshes, pops, coin sounds, payoff sounds. Place by timestamp | — |
| **Three.js 0.187.0** | `~/workspace/motion-graphics/web/` (`three`, `@react-three/fiber 9.8.2`, `@react-three/rapier 2.2.0`, `@react-three/postprocessing 3.2.2`) | 3D-ish shots: spinning coin, 3D jar. Renders in the browser, fast, no GPU needed | Fast |
| **GSAP 3.15.1 + ECharts 6.1.0 + lottie-web** | (fast-repos test setup) | Chart polish, count-ups, flourishes | Slow capture ~1.2–1.6 s/frame — use only if needed |
| **Remotion 4.0.484** | (fast-repos test setup) | Text / layout-heavy Reels | ~18–20 min per 30 s — slow, backup only |
| **PixelFX v0.3.1** | `~/workspace/motion-graphics/repos/pixelfx/` | Small coin/payoff flourishes composited in only (`node tools/render.mjs ui/coin-collect pickups/coin-spin --mp4`, 12.5 s for both effects) | Narrow use; pixel/game look does not match navy/gold style as a main look |
| **Kdenlive 23.08.5** | apt install (will NOT survive a VM replacement) | Pro timeline finishing / final cut | — |
| **Blender portable 5.3.0** | `~/workspace/motion-graphics/blender/` (1.3 GB) | **DO NOT USE for finance Reels.** CPU-only, ~3–4 min per full 1080x1920 Cycles frame — a 30 s Reel is not practical. Practical only for stills/thumbnails. Manoj, 2026-12-07: "blender is unnecessary here" | — |

**Locked pipeline:** make-the-film + faster-whisper, with animate / Motion Canvas per shot as needed, and the stickman engine + Sam rig for character stories. Manim is backup for charts. Three.js for 3D-ish shots.

**Blocked repos — do not work around, do not install without Manoj's explicit plain-words confirmation for that specific repo:** Soundbox/Mirli (blocked twice; Manoj chose to skip it), LTX-2 (blocked; also cannot generate video here — no GPU, 22B params, ~66 GiB weights, CUDA-only), plinkfx (blocked). The standing "always use permission" rule does NOT clear these blocks; each repo needs its own fresh confirmation. Reports: `~/workspace/motion-graphics/SOUNDBOX_REPORT.md`, `LTX2_REPORT.md`, `PLINKFX_REPORT.md`. Plain audio-file libraries (Pixabay Sound Effects, Freesound) are the reliable fallback for sound if SFX Kit ever falls short.

**Do NOT adopt:** video 1's Nanobanana AI images (paid, breaks the code-only rule); video 2's Claude Code cloud dependency; FishAudio / ElevenLabs / any other voice (only Kokoro-82M am_michael is allowed); any AI video model; the two Google Drive links from the YouTube videos (not needed — the useful parts were retrieved in full).

---

## 4. The Locked Pipeline — Step by Step, With Exact Commands

Every Reel, both types, follows these steps in this order. Do not skip verification.

### 4.1 Pick a topic — random, never repeat

1. Read `CHANNEL_PLAN.md` (Done topics) and `WAVE2_TOPIC_BANK_DRAFT.md` (40 topics, W2-01–W2-40).
2. Pick a RANDOM unused topic. Never in order, never repeat a done topic — including close cousins (no second 25x-rule, no second emergency-fund Reel).
3. Wave 1 (Reels 01–47) is DONE — all 47 topics filmed. Wave 2 is a DRAFT for Manoj's approval (2026-12-06); Reels 48, 49, 52, 53, 54 are already built from it, Reels 50–51 were dispatched but their mp4s were not finished at last check. Check the folder before assuming a Wave 2 topic is free, and record every finished Reel in `CHANNEL_PLAN.md` under Done topics.
4. Write the topic down with its Wave 2 number (e.g. W2-02) and its planned length from the length table (§1).

### 4.2 Fact-check first — before any script

- Check sources for EVERY fact, rate, and claim. Never fake a number, a rate, or a rule. Primary sources where possible.
- **Where to check what (primary sources used so far):** mortgage rates — Freddie Mac PMMS (weekly survey, cite the week ending date); 401(k)/IRA/HSA limits — IRS (IR-2025-111, Notice 2025-67, Rev. Proc. 2025-19, Pub. 969/970); PMI / mortgage rules — CFPB; credit scores — myFICO / CFPB; Social Security — SSA.gov; insurance definitions — III.org / NAIC; average credit-card APR — Federal Reserve G.19; student loans — studentaid.gov (rules change; never reuse old figures).
- **Compute, don't guess.** Amortisation: monthly payment `m = P·r / (1 − (1+r)^−n)`, `r = annual/12`, `n = years·12`; walk the balance month by month for interest totals and payoff dates. Future value: `FV = pmt · (((1 + r)^n − 1) / r)`, `r = 0.07/12`, `n = months`. In Python (as in `render_fast.py`): `def amort_schedule(P, annual, years)` returning `(monthly_payment, [(month, cum_interest, balance), ...])`. In JS (as in `film.js`): `FV = y => 100 * (((1 + 0.07/12) ** (12*y) - 1) / (0.07/12))`.
- If a figure can't be verified from a reliable source, it does NOT go in the script — use a clearly labelled illustrative example instead ("Illustrative: $400,000 loan…").
- **Every script file lists its sources before the video is rendered.** Save the script as `reel-XX-<topic-slug>-script.md` (or `-mtf-script.md` for make-the-film Reels) in `~/workspace/finance-channel/`, with a Sources section naming the primary source and the date/version (e.g. "Freddie Mac PMMS week ending Dec 3, 2026").

### 4.3 Write the script — hook, beats, payoff, CTA

Structure: **Hook (0–2 s, big number, ≤8 words) → Stakes (what you lose) → 2–3 beats, each with a live number / race / chart → Payoff (final gap, big number) → CTA (last 3 s only).**

- One idea per Reel. Speak to "you". Something changes on screen every 3–5 s.
- Write the narration as numbered segments with start times. Segments are recorded separately (one TTS file per segment) so the film clock is built from MEASURED durations, not estimates. Standard clock: **0.5 s lead, 0.4 s gaps between segments, ~1.1 s tail.** Reel 48's measured segments: 6.12 / 15.40 / 11.92 / 13.48 / 12.28 / 15.20 s, starts 0.5 / 7.02 / 22.82 / 35.14 / 49.02 / 61.70, total 78.0 s.
- Write numbers in narration as words ("sixty-seven dollars", "seven point two one percent") so TTS pronounces them naturally; the on-screen text shows the digits ("$67", "7.21%"). But keep the exact CTA sentence identical in narration and on screen: "Follow WealthCraft for more money tips."
- Save the segment texts in a `segs.txt` alongside the render folder (format used for 52–54: `52|1|<segment 1 text>` — see `~/workspace/finance-channel/fast52_54/segs.txt`).

### 4.4 Narration — Kokoro-82M am_michael, then clean it

```bash
cd ~/workspace/finance-channel/kokoro-tts && .venv/bin/python tts.py --text "<segment text>" --voice am_michael --lang en-us --output r<NN>_seg<n>.wav
# HARD GATE: Kokoro am_michael only; never Muse TTS; fail = wait/retry, never switch
# one file per script segment; keep the raw files — never regenerate a saved raw clip
```

Then measure every segment (never guess durations — the whole film clock depends on them):

```bash
ffprobe -v error -show_entries format=duration -of csv=p=0 r52_seg1.mp3
```

Then clean each clip (audio rules adopted from the YouTube code-video lessons — they cost nothing and make every Reel sound professional):

- Trim leading silence below **−50 dB**; trim trailing silence below **−60 dB**, keeping ~150 ms so the last word's decay isn't cut.
- Add **8 ms fade-in** and **25 ms fade-out** per clip (no clicks/pops).
- Standard ffmpeg form (measure the clip duration first with ffprobe, then substitute it for DUR):

```bash
ffmpeg -y -v error -i r52_seg1.mp3 -af \
  "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-60dB,areverse,afade=t=in:st=0:d=0.008,afade=t=out:st=<DUR-0.025>:d=0.025" \
  r52_seg1_clean.mp3
```

- Loudness-match every clip to **−18 LUFS** (EBU R128) with a gentle limiter, peaks ≤ −1 dBFS. The final mix is normalised to −18 LUFS anyway (§4.6), but matching the clips first keeps the mix honest.

### 4.5 Captions — faster-whisper (tiny, CPU int8)

**WARNING — install state (checked 2026-12-07): faster-whisper is NOT currently installed anywhere on this machine** — not in system python3, not in `~/workspace/motion-graphics/venv`, not in `~/workspace/motion-graphics/venv-manim` (`pip3 show faster-whisper` → "Package(s) not found"). It WAS used for Reels 52–54 and for the Sam v3 lip-sync timings, so the environment that ran it is gone. **Reinstall before any caption or lip-sync work:**

```bash
pip install faster-whisper
# needs ctranslate2; CPU-only is fine. Then verify:
python3 -c "from faster_whisper import WhisperModel; print('ok')"
```

Usage (exactly as in `~/workspace/finance-channel/fast52_54/whisper_words.py` — run it from the folder holding the segment mp3s):

```python
from faster_whisper import WhisperModel
model = WhisperModel("tiny", device="cpu", compute_type="int8")
segments, _ = model.transcribe("r52_seg1.mp3", word_timestamps=True, language="en")
for s in segments:
    for w in s.words:
        words.append({"w": w.word.strip(),
                      "s": round(seg_start + w.start, 2),
                      "e": round(seg_start + w.end, 2)})
```

- Transcribe each segment separately and offset by its measured start time on the film clock (segment starts, e.g. Reel 52: `[0.5, 7.3, 26.34, 35.86, 48.82]`).
- **Merge comma tokens.** Whisper splits thousands: `"$122" + ",000"` must become `"$122,000"`, `"80" + "%"` must become `"80%"`. Merge any word that is only punctuation (`,000`, `,500`, `,750`, `,250`, `,997`, `,260`, `,700`, `,400`, `,800`, `,300`, `,100`, or any ≤2-character word starting with `,`) into the previous word, extending its end time. The merge list in `whisper_words.py` is the exact rule — reuse it.
- Save the merged words as `words.json` (Type A) or `vo-timings.json` / `whisper-words.json` (Sam v3) with `{"w", "s", "e"}` per word, absolute film times.
- The same word timings drive lip-sync in Type B: the mouth envelope (`MOUTH`, 900 frames) is the faster-whisper RMS per frame, gated by word intervals (see §6.4).

### 4.6 Sound design + mix — SFX Kit, then loudnorm to −18 LUFS

- **SFX source:** `~/workspace/motion-graphics/sfx/sfx-kit/` — 320 CC0 WAVs. Files actually used: `pops/pop-large-bubble.wav`, `pops/pop-medium-in.wav`, `pops/pop-large-in.wav`, `whooshes/whoosh-medium-soft.wav`, `whooshes/whoosh-fast-soft.wav`, `money/money-coin-stack.wav`, `money/money-coin-drop.wav`, `money/money-coins-pour.wav`, `risers-and-fallers/riser-2s-soft.wav`, `swishes-and-zips/swish-medium.wav`.
- **SFX placement rules:** pop on the hook stamp; whoosh when a chart draws or a scene changes; coin-stack / coin-drop / pour on payoffs and coin drops; riser before the payoff; pop on the end card. One cue per beat — never a wall of sound, never music (no copyrighted music, ever; no background music track in any Reel so far).
- **Mix pattern (Type A, from `fast52_54/mix_audio.py` — copy this pattern):** one ffmpeg `-filter_complex` with every input delayed onto the film clock (`adelay=<ms>|<ms>` after `aresample=44100,aformat=channel_layouts=stereo`), SFX at volume 0.4–0.6, then `amix=inputs=N:normalize=0,apad=whole_dur=<DUR>,atrim=0:<DUR>,loudnorm=I=-18:TP=-1.5:LRA=11` to a WAV, then marry to picture:

```bash
ffmpeg -y -v error -i /tmp/fast52/video_only.mp4 -i mix52.wav \
  -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -t 58.6 \
  ~/workspace/finance-channel/reel-52-mortgage-points.mp4
```

  Reel 48's equivalent is the shell script `~/workspace/finance-channel/build_reel48_audio.sh` — same pattern, 6 narration segments + 7 SFX cues, `loudnorm=I=-18:TP=-1.5:LRA=11`, `-t 78`.
- **Mix pattern (Type B Sam, from `reel-01-pro-sam-teal-v3/audio_mix.py`):** `build.py` runs `audio_mix.py` inside the film folder (env `STICKMAN_SCRIPTS` points at the skill scripts). It uses `audio_kit.Mix(dur, seed=9)`: a quiet room bed (`m.room_bed([(0, .3), (dur, .25)])`), one `kit()` call per event in `film.json` (pop1/pop2 → `pops/pop-medium-in.wav` 0.55; coin → `money/money-coin-drop.wav` 0.6; whoosh → `whooshes/whoosh-medium-soft.wav` 0.5; pour → `money/money-coins-pour.wav` 0.6; popbig → `pops/pop-large-in.wav` 0.6; swish → `swishes-and-zips/swish-medium.wav` 0.5; riser → `risers-and-fallers/riser-2s-soft.wav` 0.45), narration `m.voice("vo-v3.mp3", at=.5, gain_db=-3.5)`, no music. Output `audio.wav` in the film folder. The stickman voice chain (`tts.py:190`) is `acompressor=threshold=0.125:ratio=2.5:attack=8:release=120,loudnorm=I=-18:TP=-1.5:LRA=9`.
- **Two-pass loudnorm (use when one-pass lands off-target — this is what fixed the Sam v2 master):** measure the master first (`ebur128`), then run loudnorm with the MEASURED values as `measured_I / measured_TP / measured_LRA / measured_thresh / offset`. The v2 fix used measured `I=-19.33, TP=-1.03, LRA=17.40, thresh=-30.82, offset=0.60` with `-t 30 -shortest` — the first attempt used guessed values and came out 30.100 s instead of 30.000 s. Never guess measured values.
- **Measure the delivered file** (do this on the final mp4, not the WAV — an AAC track can peak higher than its source WAV):

```bash
ffmpeg -hide_banner -nostats -i reel-52-mortgage-points.mp4 -map 0:a:0 -af ebur128=peak=true -f null -
# want: Integrated ≈ -18.0 LUFS, True Peak ≤ -1.0 dBFS
# Sam v3 final measured: I: -18.0 LUFS, LRA 3.2 LU, TPK -1.5 dBFS
```

### 4.7 Verify before delivery — always, no exceptions

```bash
# 1. Structure: exact duration, 1080x1920, 30 fps, h264 + AAC
ffprobe -v error -show_entries format=duration,size \
  -show_entries stream=codec_name,width,height,r_frame_rate \
  -of default=noprint_wrappers=1 reel-XX-topic.mp4

# 2. Full decode — must be silent when clean (catches corrupt frames / audio)
ffmpeg -v error -xerror -i reel-XX-topic.mp4 -map 0:v:0 -map 0:a:0 -f null -

# 3. Loudness (see §4.6) — must read ≈ -18.0 LUFS integrated

# 4. Look at frames from the DELIVERED file, not the workprint:
ffmpeg -y -v error -i reel-XX-topic.mp4 -ss 1 -frames:v 1 /tmp/check_1s.png
# check at 1 s, 25%, 50%, 75%, dur-1 s, and the last frame. Full-frame?
# No letterboxing, no clipped text, no text touching the character's hair,
# no floating head, no foot skate, no frozen frames, chart not cut off.
# For a full pass: ffmpeg -i file.mp4 -vf "fps=2,scale=480:-1,tile=6x5" sheet-%03d.png
```

- **Channel-name check (mechanical, mandatory):** transcribe the final audio tail (last 11 s) with faster-whisper and confirm the CTA sentence is present — check `"follow wealthcraft for more money tips" in text.lower()` — and confirm `wealthcraft` appears NOWHERE ELSE in the narration, captions, or on-screen text outside the CTA. The exact pattern is `fast52_54/verify_cta.py`: extract the tail (`ffmpeg -ss <dur-11> -vn -ac 1 -ar 16000`), transcribe with the tiny model, print the tail text. Also eyeball the captions and on-screen text in the check frames — the name must appear only in the CTA pill/text. (Note: Reel 01's two cuts still carry the OLD placeholder brand "MONEY IN MOTION" — do not copy that; new Reels carry the brand only in the CTA.)
- **Checklist before delivery:** duration exact · 1080x1920 · 30 fps · h264 + AAC · loudness −18 LUFS · no clipped text · no floating head · channel name only in the CTA (last 3s) · disclaimer on screen · illustrative assumption shown · sources listed in the script file.
- **Deliverables per Reel:** the `-18 LUFS` mp4 in `~/workspace/finance-channel/` named `reel-XX-<topic-slug>.mp4`, plus the script md, plus a storyboard/contact-sheet jpg for Sam Reels. Record it in `CHANNEL_PLAN.md` Done topics. Say what you checked and what you could not check (e.g. "sound not heard by the agent — listen to the payoff before judging" is an honest, required caveat when it applies).

---

## 5. TYPE A — Fast No-Character Reels (Reels 48, 49, 52, 53, 54 — the proof)

No character at all. Just voice + motion graphics + big numbers. This is the fastest type: **~4–5 minutes per Reel total**, including TTS + whisper + render + mix.

### 5.1 The verified examples — copy their numbers and structure

**Reel 48 — "15 vs 30 year mortgage" (W2-01), 78.0 s, 1080x1920, 30 fps, −17.9 LUFS.**
File: `reel-48-15-vs-30-year-mortgage-mtf.mp4` (3,658,228 bytes). Script: `render_reel48_mtf.py` + `build_reel48_audio.sh`. Tool: make-the-film method (custom Python + PIL 2D vector renderer, frames piped raw to ffmpeg). Causal arc: same house bought, so two loan lines race, so the 30-year line keeps paying interest long after the 15-year line is done, so the total-cost payoff lands. Rates: Freddie Mac PMMS week ending Dec 3, 2026 — 30-yr 7.21%, 15-yr 6.50%. $400k loan: 15-yr $3,484/mo, $227,197 interest; 30-yr $2,718/mo, $578,430 interest; gap **$351,233** (the draft's "$150k more" was wrong — the computed number replaced it). At year 15 the 30-yr still owes $298,466. Render: 2,340 frames in ~2.5 min. Manoj loved the animation — the make-the-film look is APPROVED for Wave 2. Honest note: the race shot with live interest counters beats Manim for number explainers, but the payments scene is static, no character/camera moves. Sound not heard by the agent — listen to the payoff (~56–58 s) before judging.

**Reel 49 — "One extra mortgage payment a year" (W2-05).** File: `reel-49-one-extra-mortgage-payment-mtf.mp4` (2,911,325 bytes). Same make-the-film + faster-whisper pipeline. Script: `reel-49-one-extra-mortgage-payment-mtf-script.md`.

**Reel 52 — "Mortgage points" (W2-02), 58.6 s, −18.4 LUFS.** File: `reel-52-mortgage-points.mp4` (3,641,815 bytes). $400k loan, 1 point = $4,000 buys 7.21% → 6.96%, $2,718 → $2,650/mo, saves $67/mo ($67.39 exact), break-even month 59 (~5 years), $24,260 interest saved. Source: Freddie Mac PMMS week ending Dec 3, 2026. Tool: make-the-film — two-bar payment race + break-even savings line + payoff bars. Segment starts `[0.5, 7.3, 26.34, 35.86, 48.82]`; SFX cues: pop at 2.2 s, whoosh at 26.8 s, coin-stack at 43.0 s, pop at 55.3 s.

**Reel 53 — "Cancel PMI" (W2-03), 46.7 s, −18.2 LUFS.** File: `reel-53-pmi-cancel.mp4` (3,122,429 bytes). $400k home, 10% down, $360k loan, PMI 0.5%/yr = $150/mo, $1,800/yr; cancel on request at 80% ($320k, ~month 103 / 8.6 y), auto-terminates at 78% ($312k, ~month 118 / 9.8 y), $17,700 total ($150 × 118 months). Source: CFPB 80%/78% rules. Tool: make-the-film — down-payment split bar + balance-clock line chart with 80% / 78% threshold lines + $17,700 counter. Segment starts `[0.5, 6.3, 18.94, 31.38, 38.08]`; SFX cues: pop at 3.0 s, whoosh at 19.5 s, coin-stack at 33.0 s, pop at 44.5 s.

**Reel 54 — "2026 limits" (W2-22), 45.0 s, −17.8 LUFS.** File: `reel-54-2026-limits.mp4` (2,770,994 bytes). 401(k) $24,500, +$8,000 at 50 ($32,500), +$11,250 at 60–63 ($35,750 — replaces the $8,000, does NOT stack); IRA $7,500; HSA $4,400 self / $8,750 family, +$1,000 at 55. Source: IRS IR-2025-111 / Notice 2025-67; IRS Rev. Proc. 2025-19. Tool: make-the-film + **animate math style** — the 401(k) ladder segment is a genuine animate piece (live count-ups $24,500 / $32,500 / $35,750, bars growing, payoff flash, navy stage), composited under the captions (see §5.4). Segment starts `[0.5, 7.34, 22.42, 28.54, 37.34]`; SFX cues: pop at 3.2 s, whoosh at 8.0 s, pop at 29.0 s, coin-stack at 33.0 s, pop at 43.0 s.

### 5.2 The shared renderer — how a Type A Reel is actually drawn

The reference implementation is `~/workspace/finance-channel/fast52_54/render_fast.py` (Reels 52–54) and `~/workspace/finance-channel/render_reel48_mtf.py` (Reel 48). Copy one of them for a new Reel; do not start from scratch. The pattern:

- **Canvas:** Python + PIL. `W, H = 1080, 1920`, `FPS = 30`. One `draw_frame(reel, i)` function returns a PIL image for frame `i` at time `t = i / FPS`. Scenes are functions taking the draw context and time (`s52_hook(d, t)`, `s52_setup(d, t)` …), dispatched by a `STARTS` list of segment start times.
- **Palette (exact RGB tuples — use these, do not improvise):** `NAVY = (10, 22, 40)`, `NAVY2 = (16, 34, 62)`, `GOLD = (245, 185, 66)`, `GREEN = (46, 204, 113)`, `CORAL = (228, 87, 46)`, `WHITE = (255, 255, 255)`, `GREY = (140, 160, 190)`, `LIGHTGREY = (190, 205, 225)`, `DARK = (8, 18, 34)`.
- **Fonts:** `FONT_BIG = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"`, `FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"`, cached in a `_fcache` dict.
- **Text safety:** a `text_fit(d, cx, y, s, size, max_w, fill, ...)` helper that shrinks the font by 2 pt until the text fits `max_w` (never below 18 pt). Long lines must never overflow the frame — this is the fix for the Reel 16 / Reel 42 label defects (clipped and overlapping bar labels). `text_left` / `text_right` use `anchor="lm"` / `"rm"`.
- **Easing (copy verbatim):** `ease_out(t) = 1-(1-t)^3`, `ease_out_back` (c1=1.70158, c3=2.70158), `ease_in_out(t) = t²(3−2t)`, `clamp(x, 0, 1)`. Bars grow with `ease_out`, chips pop with `ease_out_back`, line charts with `ease_in_out`.
- **Disclaimer and assumption on every scene:** `disclaimer(d)` draws "Educational only, not financial advice." centred at y=1455-1490 (above platform UI), 28 pt, grey. `assumption_line(d, s, y=1820)` draws the illustrative assumption (or source line) at y=1820 — Reel 52's is `"Illustrative: $400,000 loan, 1 point $4,000 buys 7.21% to 6.96% - P&I only"`, Reel 53's is `"Illustrative: $400,000 home, $360,000 loan, PMI 0.5%/yr - CFPB 80% / 78% rules"`, Reel 54's is `"Sources: IRS IR-2025-111 / Notice 2025-67; IRS Rev. Proc. 2025-19"`. The close scene replaces the assumption line with the gold CTA pill: rounded rectangle `[190, 980, 890, 1110]`, radius 65, gold fill, navy text "Follow WealthCraft for more money tips." at 36 pt — shown only in the last ~3 s (e.g. Reel 52's close shows the pill only when `lt > 6.5`, i.e. after the spoken CTA line ends).
- **Captions (Type A style, from `draw_captions` in `render_fast.py`):** word-by-word from `words.json` (absolute film times). Current word: gold if it is a number, else bold white; spoken words white; unspoken words light grey. Window: 3 words back, 6 forward; wrapped into lines of ≤5 words, max width 920 px, max 2 lines; pill: rounded rectangle `[40, 1620, 1040, 1620+total_h]`, radius 28, fill (8, 18, 34), outline (50, 75, 110), width 3; 44 pt bold; line height 62 px. A word counts as current while `w["s"] <= t < w["e"] + 0.08`; between words, hold the last word passed.
- **Encoding (frames → video, from `render_fast.py` main):** pipe raw RGB frames into ffmpeg — `ffmpeg -y -v error -f rawvideo -pix_fmt rgb24 -s 1080x1920 -r 30 -i - -an -c:v libx264 -pix_fmt yuv420p -preset veryfast -crf 18 -movflags +faststart /tmp/fast<NN>/video_only.mp4`. Print progress every 300 frames. Never store all frames on disk — stream them.
- **Checks mode:** run with mode `"checks"` first — it renders 5 stills (1 s, 25%, 50%, 75%, dur−1 s) into `/tmp/fast<NN>/checks/` so you can look before the full render. Look at them. Fix clipping before rendering 1,700+ frames.
- **Numbers on screen must be computed live from the same functions as the script** (e.g. `amort_schedule()` and `interp()` for balances, `money(v) = f"${v:,.0f}"` for formatting). Never hard-code a number on screen that the script computes differently — the Reel 48 draft's "$150k more" vs the computed $351,233 gap is what happens when they drift.

### 5.3 The make-the-film method (Reel 48 pattern)

- Read the skill first: `~/workspace/custom-skills/make-the-film/SKILL.md` and `TOOLING.md`. Working method: find the one transition the film is about ("this happens, so that happens") → proof the biggest doubt with the smallest test → build to a workprint fast → look, name, change (check the first frame, last frame, both sides of every join, the fastest motion at full size, anything small that must be read) → deliver what you saw, checked two ways (by measurement: decodes, right length, sound lines up, headroom; by eye: frames decoded from the delivered file).
- On this CPU-only machine, only 2D / pixel / vector styles are feasible. Heavy shader looks need a GPU. Frames to film: pipe raw RGB into ffmpeg with `libx264` (NOT `h264_nvenc` — no GPU). Set colour tags. Decode check: `ffmpeg -v error -xerror -i film.mp4 -map 0:v:0 -map 0:a:0 -f null -`.
- Proof-of-concept that verified the method here: `~/workspace/motion-graphics/make-the-film-test.mp4` — 10.0 s, 1080x1920, 30 fps, 300 frames in ~31 s CPU-only (coin drop → growth line → $12,167 payoff, full-frame, no clipping). Report: `~/workspace/motion-graphics/MAKE_THE_FILM_REPORT.md`.
- **make-the-film must stay installed permanently.** Manoj expects it never to be deleted; it only goes away if he asks for it to be removed. It lives in `~/workspace/custom-skills/make-the-film/` (workspace, survives VM replacements).

### 5.4 The animate math piece (Reel 54 ladder)

- animate lives at `~/workspace/motion-graphics/claude-code-repos/animate/`. It is a Claude Code skill: one `<canvas>`, drawn and scored procedurally, deterministic frame by frame, rendered to MP4 with a headless browser + ffmpeg. Styles are plug-ins; the one we use is **math** (Manim-style). Tools: `tools/build.mjs` (assembles one self-contained `index.html`), `tools/export.mjs` (frames → WAV + stems → MP4), `tools/review.mjs` (contact sheets + measured checks: cuts on the beat grid, story arc loudness, text cut-off/overlap), `tools/voice.mjs` (script → voice + word timings), `tools/storyboard.mjs`, `tools/stills.mjs`.
- Verified test: `test-compound-100-math-8s.mp4` — 8.0 s, 1080x1920, **24 fps**, h264 + AAC, 619 KB; export ~37 s total, frames ~10 s at ~54 ms/frame; `review.mjs` PASS (0 cut-off/overlap, 0 in phone safe zone). Data-accurate live readouts ($121,997.10, matching Reel 01). Note the review loudness (−14.7 LUFS) is a review metric, NOT the −18 LUFS delivery target.
- **The Reel 54 ladder** (`pieces/limits-401k/`, `brief.md`, `piece.json`, `src/`, `frames/`, `renders/`, `review/`) was rendered as 362 frames at **24 fps** and composited into the 30 fps Reel in `render_fast.py` (`draw_frame` for Reel 54 shot 1 loads `frames/f{aidx:04d}.png` where `aidx = min(361, int((t - STARTS54[1]) * 24))`, then draws the disclaimer and captions over it). If you reuse an animate piece inside a 30 fps Reel, do the same: render the piece at 24 fps, map film time to piece frame by `* 24`, clamp to the last frame. Do not stretch or re-time the piece frames to 30 fps — it judders.
- Use animate where the Reel is a number explainer (compound growth, fee drag, payoff timelines, ladders). Keep Manim for fast chart Reels and make-the-film for the Wave 2 race look.

### 5.5 Motion Canvas for chart sections

- Working project: `~/workspace/motion-graphics/fast-repos/motion-canvas-test/` — scaffolded with `npx -y @motion-canvas/create@latest --name wealth-test --path ~/workspace/motion-graphics/fast-repos/motion-canvas-test --language ts --plugins ffmpeg`, then `npm install` (76 packages, 46 s). Versions: `@motion-canvas/core` 3.17.2, `@motion-canvas/2d` 3.17.2, `@motion-canvas/ffmpeg` 1.1.0, Vite 4.5.14, TypeScript 5.2.2. Do NOT run anything inside the repo clone at `~/workspace/motion-graphics/fast-repos/motion-canvas/` (it failed an execution-risk check once; the scaffold route is the approved install).
- Scene file: `src/scenes/example.tsx`, project `src/project.ts`. Write the scene in TypeScript with generators (timing reads like a script). Colours: navy #0A1628, gold #F5B942, green #3ECF6E.
- **Render (headless, via the editor — there is no clean upstream headless CLI):** `npm start` → Vite dev server on `http://127.0.0.1:5173/` (ready in ~1.6 s). Drive the editor headlessly with Playwright + cached Chromium headless shell: set General resolution **1080x1920**, Rendering frame rate **30 FPS**, exporter **Video (FFmpeg)**, click RENDER. Settings persist to `src/project.meta` / `src/scenes/example.meta`. A new project defaults to 1920x1080 @ 60 fps — **always set 1080x1920 / 30 fps before rendering a Reel.**
- Output: `output/project.mp4` (video only, silent — narration/SFX still need ffmpeg assembly afterwards, as with the other pipelines).
- Verified test: `~/workspace/motion-graphics/fast-repos/motion-canvas/test-motion-canvas-5.7s.mp4` — 5.733 s, 1080x1920, 30 fps, h264, 172 frames, 199 KB. Content: "$100 a month" title → "becomes" (gold) → count-up $0 → $121,997 (real FV math) → gold compound-growth line with green head dot → payoff "after 30 years · 7% illustrative", "You put in $36,000 · Growth +$85,997", disclaimer. Render ~30 s for 172 frames ≈ **0.17 s/frame**, extrapolated **~2.5–3 min per 30 s Reel**.
- Limitations: not a character tool (Sam stays in his own rig); upstream is dormant (latest stable 3.17.2, 2024-12-14 — works today, don't expect fixes); scene duration is exact (the test timeline summed to 5.7 s, not 6.0 s — set durations deliberately).
- Verdict: use Motion Canvas for chart/count-up/diagram sections — the best creative upgrade AND a speed win. Do not replace the whole pipeline until a full 30 s Reel has been rendered end-to-end in Motion Canvas (scene + audio assembly) and checked against a Manim Reel of the same topic.

### 5.6 Manim (backup for charts) — the two rules that cost us re-renders

- Run: `cd ~/workspace/motion-graphics && ~/workspace/motion-graphics/venv-manim/bin/manim render -qm -r 1080,1920 --format=mp4 <scene.py> <SceneName>` (verify with `venv-manim/bin/manim --version` → Manim Community v0.22.1).
- **Rule 1 (Reel 03):** every Manim render file MUST set `config.frame_width = 4.5` and `config.frame_height = 8` explicitly. Without them Manim keeps the landscape default frame (14.22 wide) and letterboxes the scene into the middle third of the 1080x1920 video. Also use a `T()` text helper that auto-shrinks any text wider than 4.2 frame units, or long lines overflow. Verify every render by measuring bright-pixel bounds in sample frames (must span most of 0–1920 rows and stay inside 0–1080 cols). Reel 02 had to be re-rendered for exactly this defect.
- **Rule 2 (Reel 05):** NEVER use `FadeIn(..., scale=1.2)` on text wider than ~3.5 frame units — the 1.2x overshoot clips at the frame edges mid-animation ("$600 / YEAR" and "THE MONEY STAYS." both clipped). Use plain `FadeIn` for wide lines; scale pops are only safe on short/narrow text.
- Manim renders axis numbers/equations with LaTeX (texlive installed for this). Report: `~/workspace/motion-graphics/MANIM_SFX_REPORT.md`.

### 5.7 How to build a new Type A Reel — checklist

1. Pick a random unused Wave 2 topic (§4.1). Fact-check and compute every number (§4.2). Write the script with sources and segment start times (§4.3).
2. Kokoro am_michael each segment, measure durations with ffprobe, clean (silence trim, 8 ms / 25 ms fades) (§4.4).
3. Copy `render_fast.py` (or `render_reel48_mtf.py` for a race Reel) to a new render script. Set `DUR`, `STARTS`, scenes, assumption line, SFX cue table. Choose the tool per shot: make-the-film for races, animate math for number ladders (24 fps frames composited in), Motion Canvas for charts.
4. Run in `checks` mode first. Look at all 5 stills. Fix any clipping, overflow, or dead space before the full render.
5. Full render (stream frames to ffmpeg, `libx264`, `veryfast`, `crf 18`, `yuv420p`, `+faststart`). Then faster-whisper word timings → `words.json` with comma-token merging (§4.5). (If captions are baked into the render, as in `render_fast.py`, the words must exist BEFORE the render — order: TTS → whisper → render → mix.)
6. Mix narration + SFX with the `mix_audio.py` / `build_reel48_audio.sh` pattern, `loudnorm=I=-18:TP=-1.5:LRA=11`, marry with `-c:v copy -c:a aac -b:a 192k -t <DUR>` (§4.6).
7. Verify (§4.7): ffprobe, full decode, ebur128, check frames, channel-name grep on the audio tail. Fix and re-render the affected shot only.
8. Save as `reel-XX-<topic-slug>.mp4` in `~/workspace/finance-channel/`. Record in `CHANNEL_PLAN.md` Done topics with duration and sources. Total time: ~4–5 min for a first build.

---

## 6. TYPE B — Sam Character Reels (Exact Sam, v3 rig)

Hero: Sam, full cartoon, NOT stickman. The locked look never changes. This section is the most detail-dense in the guide because the rig is the product of three builds (v1, v2, v3) and every mistake below was paid for with a re-render.

### 6.1 The locked look

- **Reference image (the single source of truth):** `~/workspace/finance-channel/media-generation-sam-option-3-fixed-0-27c53376-3943-47b1-b429-bcfb2c3cbf04.webp` (1120x2240, 137,704 bytes, SHA256 `42ebbd3c4f456434af7ba3060b44258c79fa2540ef5cf46e11872c7e5b05633d`). Teal hoodie, messy brown hair (simplified to one repeatable shape), freckles, light blue jeans, white shoes. Hands FREE — wallet in one hand, gold coins in the other. Navy background.
- **Who he is:** late 20s / early 30s everyday American. Rents, gets a paycheck, has a 401(k) and a credit card. Not a guru, not rich, not in a suit. A learner, like the viewer.
- **Arc (every Reel):** starts worried, confused, or tempted — makes the relatable mistake — learns the fix — ends relieved / confident. One want, one problem per Reel.
- **Acting:** breathing, blinks, planted-feet walks, elbows trail / forearms lead. Hands only when holding something (slim capsule / small fist). Grip → carry → release, three beats. Brows / mouth carry the emotion: worried (sad brow), surprised (wide eyes), relieved (soft smile / laugh). Never white mitten hands, never raised-hand poses unless planned and checked on stills.
- **Supporting cast (if needed):** Maya — PURPLE hoodie (teal is Sam's now), hair #3A2230, for couple / household topics (mortgage, rent vs buy, joint budget, house deposit). Jordan — mustard hoodie (#F6B73C), black disc head, the smart friend who gives the tip, never lectures. Stranger — dark coat, grey face, the institution / pressure (bank, landlord, car dealer, debt collector), never the hero's friend. Guests GUEST_A (purple) and GUEST_B (blue) only for crowd / background, never as leads. Internal names only — never spoken or shown on screen.
- **HARD RULE (Manoj, 2026-12-07): character must NOT change in videos.** The character in the videos is NEVER an AI-generated image. The 10 AI option images (1–10) and the fixed Option 3 image are CONCEPT ART ONLY, to pick the look. Once the look is picked, it is locked into CODE — one rig file, exact colours / proportions / hair / outfit / accessory — and that same code is reused for every Reel. Same face, same height, same hoodie colour, same hair shape, same walk, same expressions in every Reel. Only the expression (worried → relieved), pose, and props change — never the character himself. Check every Reel's storyboard stills against the locked character sheet before rendering. If a still looks like a different person, stop and fix the rig, do not ship the Reel.

### 6.2 How Sam was built — v1 was wrong, v2/v3 use the exact image

**v1 — the redraw (WRONG, do not repeat).** `reel-01-pro-sam-teal/` redrew Sam in JS Canvas: teal #149A8C (the reference teal is actually ~#038C95 on the sleeve / #016A74 in the pocket shadow — v1 was greener), hair as a zigzag crown with a skin-coloured band across the forehead, small dark-dot eyes, a thin smile, a boxy torso, wallet/coins drawn as flat shapes. Manoj spotted it immediately: not him. **Never redraw Sam in code. Never generate a new image of him.**

**v2 — exact-image puppet (the method).** `reel-01-pro-sam-teal-v2/`. Use the EXACT reference image itself:
- Cut him out pixel-for-pixel. The background is a uniform navy (21, 44, 84), so the cut-out is a clean chroma-key: **distance-from-background > 28, holes filled, alpha feathered 1 px.**
- Split into animatable layers, all pixel-for-pixel from that one image: `sam-body.png` (exact body, head erased y<600 / x 240–820, coins painted over with skin (242, 184, 140) so the palm looks empty when the coins are dropped), `sam-head.png` (exact head/hair/face, crop (230,50)–(820,640)), `sam-coins.png` (exact gold coins, crop (830,780)–(980,900)).
- Puppet / Live2D-style animation in JS Canvas (Playwright / Chromium → ffmpeg, `build.py`). No code-drawn Sam anywhere in the final Reel.
- Proof: `sam-v2-comparison.jpg` — reference (left) vs puppet composite (right), full-body, pixel-identical, no seam at the head/body join. `sam-v2-test-stills.jpg` — engine stills at 1.0 / 1.28 / 2.0 / 26.0 s.

**v3 — the locked rig (current).** `~/workspace/finance-channel/reel-01-pro-sam-teal-v3/` — this is the folder to copy for new Sam Reels. Delivered file: `reel-01-pro-sam-teal-v3-18lufs.mp4` — **30.000 s, 1080x1920, 30 fps, h264 + AAC, 3,623,276 bytes, −18.0 LUFS integrated, LRA 3.2 LU, true peak −1.5 dBFS** (verified with ffprobe + ebur128, 2026-12-07). The master `reel-01-pro-sam-teal-v3.mp4` is the same video at −19.3 LUFS; deliver the `-18lufs` file.

### 6.3 The v3 rig, file by file

The film folder is a self-contained JS Canvas film. Load order is fixed (`index.html`): `core.js` → `chars.js` → `sam.js` → `motion.js` → `props.js` → `sets/street.js` → `sets/cafe.js` → `sets/room.js` → `sets/symbolic.js` → `film.js` → boot (`window.SAM_READY ? SAM_READY.then(bootFilm) : bootFilm()`). Canvas: `<canvas id=c width=1080 height=1920>`. Engine constants (`core.js`): `W=1080, H=1920, FPS=30`.

**`sam.js` (150 lines) — the puppet. Read it before touching anything.**
- Rig mapping: reference height 2240 → 788 rig units (`SAMK = 788/2240 = 0.3518`). Feet (shoe soles) at rig y+476, body top at −288. Head centre ref (525,345) → rig (−12,−167). Eyes ref (460,380)/(640,380), mouth ref (550,515).
- Layers (all exact image crops, loaded via `SAM_SRC` with a `SAM_READY` promise): `sam-torso-wallet.png` (exact torso, wallet in hand), `sam-torso-nowallet.png` (exact torso, wallet inpainted away with a diffusion fill of the surrounding hoodie — hand kept, soft shadow kept), `sam-head-v3.png` (exact head/hair/face, crop (230,50)–(820,605), bottom 10 px feathered; the neck bridge — ref x490–570, y555–600 — is baked into the torsos so the join can never gap), `sam-leg-L.png` / `sam-leg-R.png` (exact legs/feet, pivoted at the hips), `sam-coins.png` (exact gold coins, crop (830,780)–(980,900)).
- **One breathing transform for the whole puppet** (the v3 head-neck fix): `translate(0,500); scale(1, 1 + 0.008*br); translate(0,-500)` plus a walk sway `rotate(±0.015)` about the feet — head, torso and legs move together, so the head can never float off the neck. Breathing scale is 0.8% at the feet.
- **Head turns rotate about the NECK pivot** (head-local (0,90), ref ~(525,600)) with only ±4 rig px of translation (`hx = -12 + headX + turn*4`, `hy = -167 + headY + open*1.5`), rotation `turn*0.06 + tilt`, and horizontal squash `scale(1 − 0.18*|turn|, 1)`. The head layer ends at ref y=605 feathered over the neck bridge baked into the torso.
- **Blink:** skin `#FFC39A` ellipse over the exact eyes (local offsets from head centre: left (−23,12), right (40,12), rx 26, ry 14), 0.16 s, with a thin lash line (`rgba(58,36,21,.6)`, 3 px). Partial blinks draw two closing ellipses. 8 scheduled blinks in Reel 01 v3: `[1.2, 5, 9, 12.5, 17, 21.5, 25, 28]` (via `blinkAt` in `motion.js`: `sin((t-b)/.16*π)` while `t` in `(b, b+.16)`).
- **Lip-sync (v3, inside the exact smile):** mouth drawn INSIDE the exact smile in his own lip colours — outer `#964638` ellipse at (6,62) rx 17, ry `1.4 + 5.3*open`; inner `#6E2D23` at (6,63) rx 12, ry `1.1 + 3.9*open`; thin white upper-teeth strip when `open > 0.35`. Drawn only while `open > 0.08`; at rest the exact smile is untouched. Geometry tested on stills at open 0 / 0.3 / 0.6 / 1.0.
- **Legs:** separate layers pivoted at the hips `HIP_L = [-41,204]`, `HIP_R = [25,204]`, `LEG_LEN = 272` (hip → shoe sole). `drawLeg` rotates each leg to its planted foot (`th = atan2(dx,dy)`) and shortens it (`scale = min(1, dist/LEG_LEN)`) like a bent knee when the foot lifts. Foot targets come from the engine's planted-foot walk (`p.feet`, `+22` to undo the stickman rig offset so the sole lands exactly on the floor at rig +476).
- **Coins prop:** exact image in the left hand; shrinks as he drops them — `coinsN` 3 → full pile, 2 → 3/4, 1 → half size (`cs = [1, 0.5, 0.75, 1][coinsN]`), 0 → hidden. Drawn at (95, −14) in rig space, 53x42 px at full size.
- **Wallet:** `p.wallet === false` selects the wallet-free torso; otherwise the wallet torso. No other wallet logic exists — the film decides per shot (see §6.4).

**`film.js` (247 lines) — the Reel 01 v3 film. Copy its structure for a new Sam Reel.**
- Constants: `SAMX = 560, SAMY = 1024` (feet/soles, rig +476, plant on the floor at world y=1500). `JAR = [660, 1240]` (coin jar on the table, under Sam's COINS hand, screen right). `DROPS = [5.5, 6.2, 14.5]` (Sam stands at x=480 for every drop). `PALM = [601, 1031]` (coins hand / left palm when Sam is at x=480, y=1024). `FV(y)` and `fmt(n)` as in §4.2.
- **Cuts:** `[0, 138, 210, 300, 417, 498, 603, 720, 804, 900]` — 9 shots, 900 frames, 30 s. Camera per shot (`cam(s,u,t)`): 9 entries `{x, y, z, b}` with a slow push-in `z * (1 + u*0.06)` and a sine drift `x + sin(t*.5)*16`. Shot 2 (walk-in) is z=1.05 (widest), payoff shot 8 is z=1.0 with Sam at 1.3x.
- **The `sam(t)` pose function** is the per-frame brain — keyframed with `kf()` (smoothstep between `[time, value]` keys). Brow/sad/mouth go from worried (brow .7, sad .8, mouth −.6) to relieved (0, 0, +.7) across the film. Head turns: down at the wallet while worried (`turn −.35`), to the jar on each drop (`+.8`), up at the chart as it bends (`−.2` to `−.3`), back to camera relieved for the payoff (`0`). `headY`: +6 worried, −8 looking up at the chart. `laugh: t > 20.5`. Position: x=480 at the jar for the drops (4.6–7.0 s and 13.9–16.6 s); payoff close-up `s=1.3, y=881` from 26.8 s (feet stay on the floor).
- **Walk-in (shot 2, 7.0–9.4 s):** `WALK = makeWalk({pts: [[180,1500],[540,1500]], t0: 7.0, t1: 9.4, steps: 6, s: 1.25})` — 6 steps over 360 px at 1.25x. `walkPose(p, w, {arms: false})` gives planted feet, torso sway `0.015 * sin(step_phase * 2π)`, bob matching the steps. After the walk (9.4–10.0 s) he settles at x=540, y=905, s=1.25.
- **Coin:** `coinPos(t)` — arcs from the palm to the jar mouth (`lerp(PALM, [JAR.x, JAR.y−65], u) − sin(u*π)*40` over 0.45 s before each drop time), then falls INTO the jar (`[JAR.x, JAR.y−65 + 70*seg²]` over 0.35 s). Drawn as a gold circle r=16 with a `#B97F1E` inner ring r=11. (v2's coin teleported from the palm (655,979) to a jar on the wrong side (320,1240) — it never touched his hand and could land on his torso. The arc is the fix.)
- **Jar:** `drawJar` — table at arm's reach under the jar (`#1B2F52` top at y=1290, legs to the floor at y=1500), glass jar (rounded rect, `rgba(255,255,255,.16)` fill, `.5` stroke), gold coins inside (up to 8, count = `min(8, floor(yearAt(t)))`). The jar + table sit on the MID layer, BEHIND Sam — he stands in front of the table, so the jar never overlaps his body and the table legs never cover his shoes. The falling coin (act layer) stays visible through the jar's glass as it drops in.
- **Chart (animate-math look, no extra render pass):** `drawChart` — panel `#10233F` with gold border, gridlines at $40k/$80k/$120k, a faint white "what-if" line (`1200*y`, straight), the gold FV curve with a live tracker dot (r=11) at the current year, `$0` / `$120,000` labels. `yearAt(t)` eases 0 → 30 years across the chart shots (0 before 7 s, 1→10 during 7–10 s, 10→12, 12→14, then 14→30 during 16.6–20.1 s). Live balance readout `fmt(FV(yr))` is drawn as on-screen text in shots 3/5.
- **Captions (Sam style, REAL whisper words — not estimates):** `WORDS` — 56 words with `t0/t1/num` (injected from `vo-timings.json`); `drawCaptions(t)` shows the last up to 4 spoken words, current word 64 px bold (gold if `num`, else white), earlier words 54 px dimmed `rgba(255,255,255,.62)`, on a pill `rgba(10,22,40,.72)` rounded rect at y 1592–1688, centred at x=540. (v2's captions were estimated sentences that did not match the VO — "A hundred dollars..." vs the spoken "$100 a month". v3 fixed this by injecting the real whisper words.)
- **Text positions (fixed so no line touches Sam's hair):** shot 0 hook at y=150/270 ("$100 A MONTH" 110 px gold, "BECOMES $122,000" 92 px white); shot 1 "Just $1,200 a year." at y=200; shot 2 "YEAR n" y=300 + "Every month. For 30 years." y=430; shot 3 balance y=300 + "At first, it grows slowly." y=800; shot 5 balance y=300 + "That's compounding." y=800 green; shot 6 "After 30 years," y=180 + "You put in $36,000." y=280; shot 7 "$122,000" y=260, 150 px; shot 8 (t > 27.3, after the last caption word ends at 27.08 s) CTA "Follow WealthCraft for more money tips" y=1460, 48 px gold, plus assumption "Illustrative: 7% avg annual return, not guaranteed." y=1700 and disclaimer "Educational only, not financial advice." y=1752, both 30 px grey. Captions are NOT drawn in shot 8 (the CTA replaces them).
- **CTA rule (locked):** shot 8 ends with the CTA as on-screen text ONLY — the VO has no CTA (`vo-v3.mp3` cuts the old "Follow me!" line). Narration, captions and on-screen text name no channel.
- **SFX events (`film.json`):** `{"dur": 30, "cuts": [...], "events": [{"t":0.4,"k":"pop1"},{"t":1.3,"k":"pop2"},{"t":5.5,"k":"coin"},{"t":6.2,"k":"coin"},{"t":7,"k":"swish"},{"t":14.5,"k":"coin"},{"t":16.6,"k":"riser"},{"t":17.8,"k":"whoosh"},{"t":24.6,"k":"pour"},{"t":25.6,"k":"popbig"}]}`. The `say()` calls at the bottom of `film.js` mirror these. `audio_mix.py` maps each key to an SFX Kit file (§4.6).

**`core.js` (52 lines) — engine core.** Helpers: `clamp`, `lerp`, `ease` (smoothstep), `easeIO`, `seg`, `kf(t, [[t0,v0],...])` (every pose value goes through this), `rng(seed)` (seeded random — always consume `r()` whatever the branch, or props change at a cut). Layers: `layer(name, cam, parallax)` creates/clears a canvas layer and applies the camera; `comp([...])` draws layers bottom to top; `camT` applies zoom/pan. `finish(x, t, warm)` adds vignette, warm grade (`warm` 0..1 lifts golden moments — Reel 01 v3 warms 0.5 during 24–26 s), moving grain. `renderAt(t)` is the frame entry point: clamps time, finds the shot, builds the camera, calls `FILM.draw`, applies finish + fades (fadeIn 0.5 s, fadeOut 0.6 s). `report(id, p)` / `contact(name, a, b)` feed the audit (contacts audited to 3 px). `bootFilm` exposes `window.CUTF / DUR / EVENTS / PLANTA` and sets `window.READY = true`.

**`motion.js` (24 lines) — movement.** `blinkAt(t, list)` (0.16 s sine blinks); `talk(t, a, b)` (speaking mouth for on-screen talk between times — NOT used for Sam's lip-sync, which uses the VO envelope); `ramp(t, a, b, r=.14)` (accelerate/cruise/decelerate — a sine ease over a whole walk makes the first step take far too long, so walks use ramp); `pathFn(pts)` (path through floor points, 0..1 by length); `stepF(U, n)` (step phase, stance/swing/lift); `makeWalk({pts, t0, t1, steps, s})` — `w.at(t)` returns `{c, s, lW, rW, bob, moving, U}`; the walk's clock is position along the path, so a stance foot never slides; `w.plants()` gives footfall times for the sound mix. `walkPose(p, w, {arms})` adds planted feet, swinging free arms, walk flag; pass `arms: false` when the hands hold something. `standY(floorY, s)` = `floorY − (STANDY+22)*s`.

**`chars.js` (57 lines) — the engine's CODE-DRAWN character rigs. WARNING: these are NOT Sam.**
- `HERO` (coral hoodie #FF6B5E, skin #F8E9CC) is the OLD retired stickman Sam — do not use for Sam. `FRIEND` (mustard #F6B73C, black disc head), `WOMAN` (teal #2DB2AE — **still teal in this engine copy; the bible moved Maya to purple, so change `WOMAN.cloth` to purple before using Maya**), `STRANGER` (dark coat), `GUEST_A` (purple), `GUEST_B` (blue). Rig units: full figure ~800 at s=1; `UA=102, FA=98, HR=96, TH=235, THIGH=130, SHIN=130, STANDY=TH+250, TW=215`.
- `drawPerson(x, ch, p)` — two-bone IK legs/arms (`ik()` with `over` = out-of-reach distance, audited), breathing (`br = sin(breath)*3`), coat flutter, hair, face (eyes/brows/mouth, `look/lookY`, `blink`, `brow`, `sad`, `mouth`, `open`, `wide`, `laugh`, `tilt`, `headX/headY`, `glasses`, `hat`), `personRim` (rim light: tinted offset silhouette under the figure), `actor()` (rim + draw + report — use this for every code-drawn character). Idle arms end with no hand on purpose — show a hand only when it is doing something. Walking: elbows trail the direction of travel; a tucked arm folds toward the body to hold something close.
- These rigs are for supporting cast and for non-Sam stickman films (e.g. the Turtle & Hare v2, the stickman test Reel). Sam himself is ALWAYS the exact-image puppet in `sam.js`.

**`props.js` (33 lines) + `sets/`** — `gripHand`, `cupGrip`, `openHand` (draw grip hands AFTER the prop so fingers wrap over it), `drawUmbrella`, `drawCup`, `saucer`, `sideTable`, `sideChair`, `drawGun`, `drawBullet`, `muzzle`, `drawClock`, `drawRain` (deterministic from `t`), `rainHits`, `groundHits`, `softShadow`. Sets: `room.js`, `cafe.js`, `street.js`, `symbolic.js` (one world per Reel, fixed positions, wide shot first to show geography).

### 6.4 How to render a Sam Reel — exact commands

The renderer is the stickman-skill engine (`~/.claude/skills/stickman/scripts/build.py`). One command from film folder to checked MP4:

```bash
cd ~/workspace/finance-channel/reel-01-pro-sam-teal-v3
STICKMAN_W=1080 STICKMAN_H=1920 \
  python3 ~/.claude/skills/stickman/scripts/build.py . \
  --out reel-01-pro-sam-teal-v3.mp4
```

- **Vertical is env vars, not flags:** `STICKMAN_W` / `STICKMAN_H` set the Playwright viewport (default 1920x1080 landscape). Per-film, `index.html` canvas and `core.js` W/H are already 1080x1920 — keep them that way.
- **What build.py does:** `info()` loads the film in headless Chromium (Playwright 1.65.3 + full Chromium 159, `chromium-1255`, 414 MB — the headless-shell CDN download failed twice, so `scripts/common.py` `launch_kwargs()` points Playwright at the full Chromium binary via `executable_path`; all four scripts use it) and waits up to 120 s for `window.READY`, then writes `film.json` (dur/cuts/events/plants). It runs `audio_mix.py` in the film folder (env `STICKMAN_SCRIPTS` set to the scripts dir) → `audio.wav`. It renders each shot to its own mp4 (`shots/shot_000.mp4` …) by screenshotting frames (`renderAt` per frame → base64 JPEG → ffmpeg `image2pipe -framerate 30 -c:v mjpeg -i - -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -g 30`), in parallel (default jobs = min(CPU count, 4, shots) — 4 on this machine). It concats the shots (`list.txt` + `ffmpeg -f concat -c copy` → `silent.mp4`), marries `audio.wav` (`-c:v libx264 -preset medium -crf 25 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart`), then runs `audit.py` on the folder and output.
- **Resume / per-shot re-render (the engine's best feature):** a stopped or timed-out run resumes where it left off — shots already rendered are skipped. Re-render only the broken shot: `build.py . --out x.mp4 --shots 6` (this is how the stickman test Reel's shot 6 was fixed: payoff amounts moved below the bars, bars made value-proportional). `--audio-only` rebuilds just the mix. `--jobs N` sets parallelism. `--crf 25` is the final encode default.
- **Render time (measured):** 4m35s for 900 frames (30 s, 4 parallel jobs). A 45–60 s Sam Reel is ~7–9 min. Budget for it; do not start a render you cannot let finish.
- **Stills / storyboard (approve BEFORE the full render):** `stills.py` and `storyboard.py` (same scripts dir, same env vars) render preview stills and a 9-shot contact sheet (`storyboard.jpg`). Check every still against the locked reference: same face, same hoodie, head attached to neck, feet on the floor, hands holding what the script says, jar/coin/eyeline lined up. If a still looks like a different person, stop and fix the rig — do not ship.
- **Audit (`audit.py`, runs automatically at the end of build.py):** 900/900 frames; checks hand steps, foot skate, contacts (3 px), frozen frames, still windows. The Sam v2 audit passed 900/900 with 2 "still window" flags at 3.0 s (0.20) and 22.0 s (0.17) — calm holds, Sam breathing/blinking, not defects. The stickman test Reel's 22 "still window" flags were the intentional fade-in/out and the static 2 s end card. Read the flags; do not ignore them. `audit.py` exits non-zero on real failures.
- **Loudnorm to −18 LUFS:** the build output is NOT yet −18 LUFS. Run the two-pass loudnorm with MEASURED values (see §4.6; v2's measured values were `I=-19.33, TP=-1.03, LRA=17.40, thresh=-30.82, offset=0.60`, with `-t 30 -shortest`), producing the `-18lufs.mp4` deliverable. Then verify with ffprobe + ebur128 (§4.7). Sam v3 final: 30.000 s, −18.0 LUFS, TP −1.5 dBFS.
- **Other useful scripts (same dir):** `doctor.py` (installs/checks Playwright + Chromium), `new_film.py` (scaffold a new film), `bundle_player.py`, `align.py`, `tts.py` (the engine's own TTS helper — we use Kokoro-82M am_michael instead; see §4.4).

### 6.5 The v3 fixes — all of them, do not repeat these mistakes

These are the corrections Manoj gave on v2 ("excellent" + corrections) and the v2/v3 defects found on stills. Every one is already fixed in the v3 rig; a new Sam Reel must keep all of them fixed.

1. **Face turning.** Head looks down at the wallet when worried, turns to the jar when dropping coins, turns to the chart when it grows, back to camera smiling for the payoff. Head must rotate around the neck joint (see §6.3 sam.js). A head that only bobs reads as a nodding doll.
2. **Head-neck join (the big one — Manoj: "head floated away from the neck").** v2's head bobbed `br*2` while the body breathing scale moved the neck the OPPOSITE way (a 6.5 rig-px separation at the join), and the head's bottom edge (a straight cut at ref y=640, over the collar) slid across the chest when the head looked around. v3: ONE breathing transform for the whole puppet anchored at the feet; head turns rotate about the neck pivot with only ±4 rig px of translation; head layer ends at ref y=605 feathered over the neck bridge baked into the torso. Check all 900 frames zoomed in on the neck before delivery.
3. **Position.** Sam large / centred, full body in frame, head never cropped. v2 floated 31 px above the floor (SAMY 993 → 1024, soles at rig +476 = world 1500). Walk shot Sam is 1.25x, payoff shot 1.3x. Feet plant ON the floor line (world y=1500) in every shot.
4. **Wallet / purse matching the script.** Wallet ONLY when the script calls for it. Worried opening: wallet in hand (checking if $100 is affordable). Dropping coins: wallet put away, coins only, shrinking 3 → 2 → 1 → 0. Chart / payoff: hands free, no wallet, no coins. Use the wallet / no-wallet torso layers to hide it — never draw a wallet on top of the wrong torso. In `film.js`: `wallet: t < 4.6`, `coinsN: t<5.5 ? 3 : t<6.2 ? 2 : t<14.5 ? 1 : 0`.
5. **Walk naturally.** Legs must step, feet plant and lift in turn, arms swing slightly, body bob matches steps, no foot skate, no paper-puppet glide. Separate the legs and animate them stepping (v3's `drawLeg` + `makeWalk` + `walkPose`). v2's walk-in (7.0–9.4 s) was a paper-puppet glide: whole sprite translated + bobbed, legs static. That is fixed in v3 and must stay fixed.
6. **Jar in the correct place.** On a table / surface at natural height, in front of Sam at arm's reach, not floating, not too high / low, not behind him. Hand / coins / eyeline must line up with the jar's mouth. Coin must land IN the jar. v3: jar at [660, 1240] on the table under Sam's COINS hand (screen right), coin arcs from palm [601, 1031] to the jar mouth and falls in. v2's jar was on the wrong side (320, 1240) and the coin teleported.
7. **Lip-sync.** While narrating, lips must move and lip-sync. Use VO + faster-whisper word timings: `MOUTH` is a 900-frame RMS envelope gated by word intervals; `open` drives the mouth inside the exact smile (§6.3). Open on vowels / stressed words, close on pauses, amplitude following the VO envelope. **Do NOT use a dark mouth ellipse over the smile — it looks like a moustache.** v2 tried exactly that in round 1 and it read as a moustache; it was removed entirely (talking = head bob + captions) until v3's inside-the-smile mouth was tested on stills at open 0 / 0.3 / 0.6 / 1.0. Also: `laugh` must not close the eyes for 9 s (v2 round 1 bug, t>20.5) — eyes stay open when laughing.
8. **Text never touches the hair.** Hook lines moved off the hair (shot 0 y=150/270; v2 had them at y=240/380 running through the hair spikes), shot 1 line moved up (y=200; v2's y=300 sat on the hair), shot 6 shows only "$36,000" (the "$85,997" line moved to the shot where the VO says it), shot 7's invisible "After 30 years." line removed (it was off-screen in v2).
9. **Channel name only in the CTA.** CTA: "Follow WealthCraft for more money tips" — spoken + on-screen in the last 3s. Narration, captions and on-screen text outside the CTA name no channel.
10. **Captions must be the REAL whisper words.** v2's captions were estimated sentences that did not match the VO. v3 injects the real faster-whisper words (`vo-timings.json` → `WORDS` in `film.js`, 56 words for Reel 01).

**v2's honest remaining differences (what code cannot match — do not promise these):** Sam's arms do not bend (the wallet/coins arms are part of the exact body image — only the coins prop moves); his hair is one fixed shape (it is the exact image, so it is identical every frame by construction — that is the point); in shot 2/3 he reads small standing by the jar table (staging unchanged from v1). The walk is real in v3 (separate stepping legs), but the arms still do not reach — the coin drop reads via the falling coin + hand emptying, not an arm reach.

**Why v3 was slow, and why next runs are fast:** v3 built the reusable rig — exact layers, walk cycle, lip-sync timing, head-neck join, wallet on/off, jar staging. Once locked, next Sam Reels just swap script / chart; same Sam, much faster. Do not rebuild the rig per Reel.

### 6.6 How to build a new Sam Reel — checklist

1. Copy `reel-01-pro-sam-teal-v3/` to a new film folder. Do NOT redraw Sam, do NOT generate a new image, do NOT touch `sam.js` rig constants unless a still proves a defect. Reuse the exact layers (`sam-head-v3.png`, `sam-torso-wallet.png`, `sam-torso-nowallet.png`, `sam-leg-L.png`, `sam-leg-R.png`, `sam-coins.png`).
2. Write the script with Sam beats: worried opening → action (drop coins / check wallet) → chart proof → relieved payoff. Map each beat to a head turn, a prop state (wallet/coins), and a walk. Fact-check first (§4.2).
3. Record narration (Kokoro-82M am_michael, §4.4), transcribe with faster-whisper (§4.5 — reinstall it first), build the `WORDS` array and the 900-frame `MOUTH` envelope (RMS per frame, gated by word intervals) and inject them into `film.js`. Set `cuts`, `cam` per shot, `DROPS`, `JAR`, `PALM` for the new staging. Set `film.json` events to match the new SFX cues.
4. Edit `audio_mix.py` only in the marked block (narration file, SFX mapping, voice gain). Keep the room bed, keep no music.
5. Render stills + storyboard FIRST. Check every still against the locked reference and the §6.5 list (neck join zoomed in, feet on the floor, wallet matches script, jar/coin/eyeline lined up, text off the hair, eyes open when laughing). Fix the rig or the film, then re-render stills.
6. Full render: `STICKMAN_W=1080 STICKMAN_H=1920 python3 build.py . --out <name>.mp4` (~4m35s per 30 s). If a shot is wrong, fix it and re-render only that shot (`--shots N`).
7. Two-pass loudnorm to −18 LUFS with measured values → `-18lufs.mp4`. Verify (§4.7): ffprobe, full decode, ebur128, check frames from the delivered file, channel-name grep on the audio tail.
8. Deliver the `-18lufs.mp4` + storyboard jpg + README (note the script, sources, and what you checked). Record in `CHANNEL_PLAN.md` Done topics.

### 6.7 Sam on GitHub — how the rig is stored (do this when asked to upload)

- **Repo:** `manojkumar166-png/stickman-lab`, branch `main`. **Access:** the Muse GitHub App ("Meta Muse AI") was installed 2026-12-07 02:30 CST on the account `manojkumar166-png` with **"Only select repositories" — stickman-lab only** (not "All repositories"), permissions: read metadata, read/write code, issues, pull requests. That install is what makes pushes possible; without it GitHub returns `403 resource not accessible by integration`. If a push 403s, check the app installation and repository selection first — do not repeat OAuth.
- **Staging folder (verified on disk 2026-12-07):** `~/workspace/finance-channel/sam-character/` — 15 text files, 116 KB: `README.md`, `STICKMAN_CHARACTER.md`, `sam.js`, `film.js`, `core.js`, `chars.js`, `motion.js`, `props.js`, `audio_mix.py`, `film.json`, `index.html`, `sets/cafe.js`, `sets/room.js`, `sets/street.js`, `sets/symbolic.js`. (The folder is the v3 rig + character bible + README. It does NOT contain the images, the mp4s, the shots, or the storyboard.)
- **Push (text files only):** use the GitHub connector's `push-files` flow — `github push-files --owner manojkumar166-png --repo stickman-lab --branch main --message "<message>" --source-dir ~/workspace/finance-channel/sam-character --paths-file <manifest>` — following `/opt/hatch/connectors/github/references/snapshot-push.md` exactly: the repo is NOT empty (it already has many folders and a main-branch head — verify the head SHA with `list_commits` first), the manifest must be NUL-delimited and exclude sync records, at most 2,000 files / 16 MiB UTF-8, no binary contents, no deletions. After a confirmed push with a full commit SHA, record it in the adjacent sync record `<source-dir>.muse-github-snapshot-sync.json`. Never use `gh auth login`, PATs, or tokens in chat.
- **Binary images — upload via the GitHub website, NOT the connector** (the connector cannot push binary files). Upload into `sam-character/images/` with EXACTLY these filenames, then verify each SHA256. The table is in `sam-character/README.md`:

| File | Size (bytes) | SHA256 |
|---|---|---|
| `sam-reference-option3-fixed.webp` | 137704 | `42ebbd3c4f456434af7ba3060b44258c79fa2540ef5cf46e11872c7e5b05633d` |
| `sam-head-v3.png` | 211508 | `3440acc45861ae9cde99a86747cc765d6c5d805fc0c0bd51576eb68bced646aa` |
| `sam-torso-wallet.png` | 647032 | `6cf44790fc0e3d95aaaf5c363b54d93562888e6907578aa23583101f19008c71` |
| `sam-torso-nowallet.png` | 629558 | `d9bbde13500168f415fd8dd035f50889969408c76891c81344afbe4b50b29c6a` |
| `sam-leg-L.png` | 66014 | `f831df02f77f96a830a1764e40d944b5aaf3894b0c18c8454aff7dff9d7476e7` |
| `sam-leg-R.png` | 79705 | `fc79db9d2b45d2670e2e1de7206c306be31cac537cdcec5fe1e27529395d9eae` |
| `sam-coins.png` | 26369 | `e4b20b9ad8812a53ee8514baf73c09fcde1811a496c593afe0b1316260aa6863` |

  Local sources: the `.webp` is `~/workspace/finance-channel/media-generation-sam-option-3-fixed-0-27c53376-3943-47b1-b429-bcfb2c3cbf04.webp`; the six PNGs are in `~/workspace/finance-channel/reel-01-pro-sam-teal-v3/`. The rig code references the six PNG layers by these exact filenames. If a SHA256 does not match after upload, the file is wrong — re-upload, do not edit the rig to match a wrong file.
- **Status note (2026-12-07):** at the time this guide was written the text-file push was in progress. Before claiming Sam is on GitHub, verify `sam-character/` exists in the repo (read-only `get_file_contents` on `manojkumar166-png/stickman-lab`, path `sam-character`) and that the 7 images are in `sam-character/images/` with matching SHA256s.

---

## 7. The 3-Minute Video — Same Pipeline, Longer

Example in progress: Roth IRA vs 401(k), 180 seconds, vertical 1080x1920.

- Pick the best title from YouTube research first: "X vs Y" titles run ~2x median views; Roth IRA titles median ~95k views, 401(k) ~81k — both are in the gap (high views, rare). Do NOT lead with $100/month — it is saturated (≥6 near-identical titles). Full playbook: `~/workspace/finance-channel/YOUTUBE_FINANCE_ANIMATION_PLAYBOOK.md` and `YOUTUBE_PLAYBOOK.md` / `YT_TITLE_HOOK_STRATEGY.md`.
- Structure: Hook 0–2 s, big number at 0.0 s → Stakes → 3 beats, each with a live number / race / chart → Payoff → CTA last 3 s. Same rules as §1, just longer.
- Use the best tool per section: animate math for numbers, Motion Canvas for charts, make-the-film for races, faster-whisper captions throughout, Sam for the open/close (stakes, decision, relief) with Manim/make-the-film owning the middle (chart proof).
- 180 s = 5,400 frames, so render takes ~6x a 30 s Reel. That is normal — budget ~25–30 min for a Sam 3-minute render, ~15 min for a make-the-film one. Render in shots and resume; do not run it as one uninterruptible pass.
- Length rule reminder: 60–90 s is a dead zone for Shorts (~25k median views at 21–30 s vs ~4.5k at 61–90 s). A 3-minute video must earn its length with a real second beat — do not stretch a 30 s idea to 3 minutes.

## 8. Tool Choice — Decision Tree, Speeds, and Why Blender Is Out

**Decision tree (pick per shot, not per Reel):**
- Number-led explainer (ladder, count-up, live readout) → **animate math style**.
- Race / payment comparison / payoff bars → **make-the-film** (Python + PIL renderer).
- Chart / count-up / diagram section → **Motion Canvas** (fastest Chromium route) or Manim (backup).
- Character story, Sam on screen → **stickman engine + v3 Sam rig** (nothing else can host the exact-image puppet).
- 3D-ish flourish (spinning coin, 3D jar) → **Three.js** in the browser.
- Small coin/payoff flourish composited over a chart → **PixelFX** only.
- Text / layout-heavy → Remotion only as backup (slow).
- Never: Blender for finance Reels; AI video; AI images.

**Measured render speeds on this CPU-only machine (do not quote other machines' numbers):**

| Tool | Measured | Per 30 s Reel |
|---|---|---|
| make-the-film (PIL, 78 s Reel 48) | 2,340 frames in ~2.5 min | ~1 min render + ~4–5 min total with TTS/whisper/mix |
| animate math | ~54 ms/frame; 8 s in ~37 s total | ~2–3 min (24 fps export) |
| Motion Canvas | ~0.17 s/frame; 5.7 s in ~30 s | ~2.5–3 min |
| stickman engine (Sam / test Reel) | 900 frames in 4m35s (4 jobs) | ~4m35s |
| Manim | 30 s Reel 01 in 4m41s | ~4m41s |
| GSAP + ECharts + lottie-web | 293.8 s for 6 s | ~25 min — avoid |
| Remotion | 4m15s for 6 s | ~18–20 min — backup only |
| Blender Cycles | ~3–4 min per full 1080x1920 frame | Impossible for Reels — OUT |

**Why Blender is out (Manoj, 2026-12-07: "blender is unnecessary here"):** CPU-only Cycles is ~3–4 min per frame at 1080x1920, so a 30 s Reel (900 frames) would take days. Three.js / Motion Canvas / animate cover the 3D-ish shots faster with no GPU. Blender stays only if a proper 3D model must be built from scratch — and even then only for stills/thumbnails. Do not propose Blender for finance Reels.

**What the 47 Manim Reels taught us (Wave 1, Reels 01–47, all done):** Manim works and the bank is complete, but Manoj said on 2026-12-06 "i dont like those videos" without saying what he dislikes (look / voice / pacing / charts — unanswered at last check). Do not make more videos in the plain Manim style until that is answered. The make-the-film look (Reel 48) is APPROVED — Manoj loved the animation. The stickman test Reel (30 s, $100/month, 8 shots) is NOT clearly better than Manim for chart explainers (same flat-2D-chart look, same render time) — its real win is character-led story Reels, which Manim cannot do. Recommendation that follows from the evidence: Manim for chart explainers, make-the-film / animate / Motion Canvas for fast number Reels, the stickman engine + Sam rig for character stories. Do not switch the second wave wholesale to any single engine.

## 9. The Hard Gate — Non-Negotiable Rules (Manoj, 2026-12-07 02:22 CST)

These five rules are a HARD GATE. No exceptions, no "just this once":

1. **Channel name ONLY in the CTA** — spoken + on-screen, last 3s only: "Follow WealthCraft for more money tips". Nowhere else in the video. Verify mechanically (§4.7): transcribe the audio tail, confirm the CTA is present and `wealthcraft` appears nowhere else; eyeball captions and on-screen text outside the CTA.
2. **Code-rendered motion graphics only, NOT AI video.** No AI watermark/label risk, original human-directed production. No AI video model, no AI images in the video. (Sam's reference image is concept art only — it never appears in a video as an AI image; the rig is a cut-out of it, animated in code.)
3. **Original only.** No low-effort repetitive mass-produced content. Mix Sam + fast Reels, original scripts, every fact source-checked. No reused clips, no re-uploads, no stock footage passed off as ours. One idea per Reel, never repeat a done topic.
4. **No Blender for finance Reels.**
5. **Stop creating Reels after the current batch until Manoj says so.** (2026-12-07 01:52 CST: "after these created stop creating reels until i say" — finish Sam v3, the 3 fast Reels 52–54, and the 3-minute video, then stop. No new Reels until Manoj explicitly says so.)

Plus the standing rules from §1: every fact source-checked, never faked; "Educational only, not financial advice" on screen; illustrative assumptions shown; no copyrighted music; no misleading claims; no engagement bait.

**Pre-delivery hard-gate checklist (run it, don't recite it):** ☐ channel name only in the CTA (whisper tail: CTA present, `wealthcraft` nowhere else) ☐ channel name absent from captions and on-screen text outside the CTA ☐ CTA is exactly "Follow WealthCraft for more money tips" ☐ code-rendered only (no AI video/images) ☐ topic not in Done list ☐ every number computed and sourced ☐ disclaimer on screen ☐ assumption shown ☐ −18 LUFS, 1080x1920, 30 fps, h264 + AAC ☐ no Blender used.

## 10. Fact-Checking — Sources Already Verified (reuse, don't re-verify from scratch)

These figures were verified against primary sources on 2026-12-06/07 and are already used in finished Reels. Reuse them with their sources; re-check any figure marked "verify" at script time.

- **2026 limits (IRS IR-2025-111 / Notice 2025-67; HSA: Rev. Proc. 2025-19):** 401(k) $24,500 (under 50); catch-up 50+ $8,000 (total $32,500); ages 60–63 super catch-up $11,250 (total $35,750 — replaces, does not stack); IRA $7,500; HSA $4,400 self-only / $8,750 family, +$1,000 at 55+; HDHP minimum deductible $1,700 / $3,400.
- **Mortgage rates (Freddie Mac PMMS, week ending Dec 3, 2026):** 30-yr 7.21%, 15-yr 6.50%. $400k loan: 15-yr $3,484/mo, $227,197 interest; 30-yr $2,718/mo, $578,430 interest; gap $351,233; 30-yr still owes $298,466 at year 15.
- **PMI (CFPB):** cancel on request at 80% LTV, auto-terminates at 78%. $400k home / 10% down / $360k loan / 0.5%/yr: $150/mo, $1,800/yr; 80% ($320k) ~month 103 / 8.6 y; 78% ($312k) ~month 118 / 9.8 y; $17,700 total if never cancelled.
- **Compound growth (illustrative, 7% avg annual return, monthly compounding, not guaranteed):** $100/mo × 30 y → FV $121,997; put in $36,000; growth $85,997. $5/day × 10 y, $1,000 starter fund, 25x rule, 4% rule — see the individual Reel scripts for their computed numbers.
- **Social Security / RMDs / Rule of 55 / SECURE 2.0 (age 73):** verify against SSA.gov / IRS at script time — these change, and the Wave 2 bank marks them "verify".

## 11. Topics — Wave 1 Done, Wave 2 Draft

- **Wave 1: DONE.** Reels 01–47 (48 mp4s with Reel 01's two cuts), all in `~/workspace/finance-channel/`, Manim + Kokoro am_michael narration + SFX Kit. Full list with durations in `CHANNEL_PLAN.md` Done topics. Never repeat any of them.
- **Wave 2: DRAFT (40 topics, W2-01–W2-40) in `WAVE2_TOPIC_BANK_DRAFT.md`.** Mortgages & housing (W2-01–08), credit & debt (W2-09–15), insurance & protection (W2-16–20), retirement (W2-21–32), tax & everyday income (W2-33–40). Each entry has a hook and a "verify" note naming its primary source. Built so far from Wave 2: Reel 48 (W2-01), Reel 49 (W2-05), Reel 52 (W2-02), Reel 53 (W2-03), Reel 54 (W2-22). Reels 50 (W2-21 HSA) and 51 (W2-12 credit freeze) were dispatched; their mp4s were not finished at last check — verify before starting them.
- **Manoj still needs to decide:** approve the Wave 2 bank as-is / with lines struck / swapped; same production rules; all 40 or a smaller first batch (e.g. first 10). Do not treat the draft as approved until he says so.
- **The 3 sample scripts** (inflation, credit card minimums, 401(k) match) are all filmed (Reels 37, 06, 36). Nothing remains unfilmed from them.

## 12. What to Ask Claude to Do With This File

Paste this file into Claude, then ask it to:

- Write a script in the §4.3 format, with fact-checked numbers and sources, for a topic you name (random unused Wave 2 topic, or one you choose).
- Pick the best tool per shot from §3/§8, and explain why.
- List the exact render / caption / mix / verify steps for that script, with the real commands from §4–§6.
- Check the script against the hard gate (§9) before rendering: channel name only in the CTA, code-rendered only, original, facts checked, no Blender, Sam exact if Sam is used.
- Output the script with timestamps, on-screen text, narration (as numbered segments), SFX cues, and a storyboard shot list.
- Then build it: run the pipeline end to end (§4.7 verification included) and deliver the mp4 + script + storyboard in `~/workspace/finance-channel/`, recording it in `CHANNEL_PLAN.md`.

Do not ask Claude to generate the video itself — Claude cannot render 1080x1920 video by describing it. Rendering is done by the code pipeline in this file (make-the-film / animate / Motion Canvas / Manim / stickman engine + ffmpeg). Claude's job is script, plan, tool choice, checks, and running the pipeline.

## 13. File Index — Everything Referenced

- Channel plan + Done topics: `~/workspace/finance-channel/CHANNEL_PLAN.md`
- Wave 2 topic bank (draft): `~/workspace/finance-channel/WAVE2_TOPIC_BANK_DRAFT.md`
- Character bible: `~/workspace/finance-channel/STICKMAN_CHARACTER.md`
- ChatGPT version of this guide: `~/workspace/finance-channel/HOW_WE_CREATED_THESE_VIDEOS_FOR_CHATGPT.md`
- Sam reference: `~/workspace/finance-channel/media-generation-sam-option-3-fixed-0-27c53376-3943-47b1-b429-bcfb2c3cbf04.webp`
- Sam v2 (method + README): `~/workspace/finance-channel/reel-01-pro-sam-teal-v2/` (deliverable `reel-01-pro-sam-teal-v2-18lufs.mp4`)
- Sam v3 (locked rig — copy this): `~/workspace/finance-channel/reel-01-pro-sam-teal-v3/` (deliverable `reel-01-pro-sam-teal-v3-18lufs.mp4`)
- Sam GitHub staging: `~/workspace/finance-channel/sam-character/` (15 text files, 116 KB)
- Type A renderer: `~/workspace/finance-channel/fast52_54/render_fast.py`, `mix_audio.py`, `whisper_words.py`, `verify_cta.py`, `segs.txt`, `words.json`
- Reel 48 renderer + audio: `~/workspace/finance-channel/render_reel48_mtf.py`, `build_reel48_audio.sh`
- Manim Reels 01–47: `~/workspace/finance-channel/render_reel_*.py`, `reel-*.mp4`
- Stickman test Reel: `~/workspace/finance-channel/reel-test-stickman-engine.mp4`, film folder `~/workspace/finance-channel/stickman-test-film/`
- Reports: `~/workspace/motion-graphics/MAKE_THE_FILM_REPORT.md`, `STICKMAN_SKILL_REPORT.md`, `MANIM_SFX_REPORT.md`, `YOUTUBE_CODE_VIDEOS_REPORT.md`, `CLAUDE_CODE_REPOS_REPORT.md`, `FAST_CREATIVE_REPOS_REPORT.md`, `BLENDER_REPORT.md`, `HIGGSFIELD_REPORT.md`, `SOUNDBOX_REPORT.md`, `LTX2_REPORT.md`, `PLINKFX_REPORT.md`, `~/workspace/motion-graphics/fast-repos/motion-canvas/MOTION_CANVAS_REPORT.md`
- Playbooks: `~/workspace/finance-channel/YOUTUBE_FINANCE_ANIMATION_PLAYBOOK.md`, `YOUTUBE_PLAYBOOK.md`, `YT_TITLE_HOOK_STRATEGY.md`
- Tools: make-the-film skill `~/workspace/custom-skills/make-the-film/`; stickman skill `~/.claude/skills/stickman/`; animate `~/workspace/motion-graphics/claude-code-repos/animate/`; Motion Canvas project `~/workspace/motion-graphics/fast-repos/motion-canvas-test/`; Manim venv `~/workspace/motion-graphics/venv-manim`; SFX Kit `~/workspace/motion-graphics/sfx/sfx-kit/`; Kokoro `~/workspace/finance-channel/kokoro-tts/tts.py --voice am_michael`

## 14. Known Gaps — Re-verify Before a Run

- **faster-whisper is NOT installed** (checked 2026-12-07 — `pip3 show faster-whisper` → not found; absent from both venvs). Reinstall with `pip install faster-whisper` before any caption or lip-sync work, and record which python/venv it lands in. Do not claim captions are done until whisper actually runs.
- **Reels 50–51 status:** dispatched, mp4s not finished at last check. Verify the folder before starting them.
- **Motion Canvas headless render** needs the editor + Playwright driving it (no clean CLI); the `/tmp/mc_render.py` pattern from the report is the proven flow, but it lives in /tmp — copy it into the workspace before relying on it.
- **animate exports at 24 fps by default;** Reels are 30 fps. Composite animate pieces as 24 fps frames mapped by `* 24` (Reel 54 pattern) or re-export at 30 fps and re-verify timings — do not stretch frames.
- **The engine copy's `WOMAN` rig is still teal** (`chars.js`); the bible moved Maya to purple. Change `WOMAN.cloth` before using Maya.
- **Manoj's unanswered question (2026-12-06):** "i dont like those videos" (the 47 Manim Reels) — what exactly he dislikes is still unknown. Do not make more plain-Manim Reels until that is answered.
- **Publishing / Telegram:** nothing is published anywhere. 48 mp4s wait for Telegram Saved Messages; Manoj needs to log in to Telegram first. Do not send anything without his explicit go-ahead.
- **SNOW WORLD is stopped** (Manoj, 2026-12-06: "leave snow world from now"). This guide covers the finance channel only. Do not resume SNOW WORLD work from this file.

---
*Written 2026-12-07 from the actual files, scripts, and measured renders on this machine. Every number above was read from a file or a tool result, not estimated. If a path or a number disagrees with what is on disk, the disk wins — fix this guide to match.*



**Sam poses — generate ONLY what the script needs:** Do NOT generate all 29 poses. First write the script, pick the 5-7 poses that match its beats from the pose menu in `HOW_TO_MAKE_SAM_POSE_VIDEOS_FOR_CLAUDE.md` §3, then generate ONLY those 5-7 from the ONE reference image the user uploads. The 29 poses are a menu to pick from, not a list to generate in full.

## Hook, retention & monetization — read these first (added 2026-12-07)

- **Script hook & retention:** `sam-character/SCRIPT_HOOK_RETENTION_PLAYBOOK.md` — 7 rules for every script: hook ≤8 words with big number at 0.0s, open loop (never give the payoff number in the hook), a payoff every 10s, one idea / one enemy / one decision, short sentences (one number per sentence, none over 15 words), pattern interrupt every 3-5s, end on the payoff then CTA last 3s only. Reel 55 rewritten there as a worked example (script only, not re-rendered).
- **Monetization rules — Facebook + YouTube, EVERY video:** `sam-character/MONETIZATION_RULES.md` — Facebook Content Monetization is invite-only, Page/professional mode, 30+ days, 18+, Reels ≥10s, original only (stricter since July 2025, 90-day Page penalty for unoriginal). YouTube YPP Shorts: 1,000 subs + 10M Shorts views/90 days, 45% pool, Shorts pay $0.01-$0.07/1k vs $1-$5 long-form; from 1 Feb 2027 new applicants need 20M views/90 days and all partners need 10M/90 days to earn that month. Both platforms: original only, no reused/mass-produced content, no fake numbers or guaranteed returns, disclaimer "Educational only, not financial advice." on screen, no copyrighted music, no engagement bait, CTA last 3s only, channel name only in the CTA. Same mp4 works for both (9:16, 1080x1920). Tick the checklist in that file before EVERY upload.
- **Sam blink rule:** `sam-character/HOW_TO_MAKE_SAM_POSE_VIDEOS_FOR_CLAUDE.md` §4 — blink every 3-5s, ~150-170ms, measure eyes per pose. Mouth stays closed, NO lip-sync unless Manoj explicitly asks again (Reel 55, 2026-12-07).
