# How to Make Finance Videos WITHOUT Sam — Clear Instructions for Claude

Paste this whole file into Claude. It tells Claude exactly how to make the
Wealth Visualized finance videos that have NO character in them — pure
motion graphics, charts and numbers. This is how Reels 01-47, Reel 48,
Reels 52-54 and the 3-minute Roth vs 401(k) video were made.

No Sam in this format. No poses. No character at all.

## 0a. START HERE — what to do the moment this prompt is pasted

Do this FIRST, before writing anything, before building anything:

1. **ASK the user to select a topic.** Do not pick one yourself, do not
   auto-select, do not start with a random topic. Present 5-8 topic options
   from the Wave 2 topic bank (mortgages, credit/debt, insurance, retirement,
   tax, everyday money), each with its hook in one line, and ask the user to
   pick ONE — by number or by name.
2. **WAIT for the user's reply.** Do nothing else until they pick a topic.
   If they give their own topic instead, use that — fact-check it first.
3. **After they pick:** create the script (hook + open loop + beats + payoff
   + CTA, per the Script Hook & Retention Playbook), show it to the user,
   then **make the video** — render, add narration + captions + SFX, verify,
   and deliver the mp4 + script.
4. **One topic, one video, then stop.** Do not start a second video unless
   the user asks for one.

In short: paste → Claude asks you to select a topic → you pick → Claude
creates the script → Claude makes the video. Understood.

## 0. Repos & tools used to create these videos — install / use these, no other tools

These are the ONLY repos/tools used for the no-Sam format. Do not use AI video,
do not use Blender, do not use a different video generator unless this file says so.

| Repo / tool | What it is for | Where to get it |
|---|---|---|
| **make-the-film** — https://github.com/JamesDimachkie/make-the-film | Code-rendered motion graphics, number-led explainers, races, count-ups. Use for Reels 48, 52-54. | GitHub repo above |
| **animate** (Claude Code repo, math style) | Live tracker dot, live balance readout, math-style charts. Use for number-led explainers. | `motion-graphics/claude-code-repos/animate/` |
| **Motion Canvas** — https://motioncanvas.io | Chart-led Reels, count-ups, race scenes. ~0.17s/frame on CPU. | npm install |
| **Manim** Community v0.22.1 | Chart explainers, backup to Motion Canvas. Used for Reels 01-47. | pip, venv-manim, LaTeX required |
| **Three.js** | 3D-ish shots (spinning coin, 3D jar) in the browser, no GPU needed. | `motion-graphics/web/` |
| **faster-whisper** (tiny model) | Word-by-word captions from narration. Reinstall first if not installed: `pip install faster-whisper` in a venv. Merge comma tokens like "$122" + ",000". | pip |
| **SFX Kit** (320 CC0 WAVs) | Sound design only — whooshes, pops, coin sounds. No music, ever. | `motion-graphics/sfx/sfx-kit/` |
| **Muse TTS** | Narration, one file per segment, trim silence, 8ms/25ms fades, -18 LUFS. | local tool |
| **ffmpeg / ffprobe** | Rendering, mixing (loudnorm I=-18, TP=-1.5), verification. | system |

## 0c. Follow OUR exact method — create it the same way we created it

Do NOT invent your own method. Do NOT use a different tool, a different order,
or a shortcut. Create the video EXACTLY the way we created the no-Sam Reels,
step by step, in this order:

1. **Fact-check first** — every number, rate and claim from its primary source
   (Freddie Mac PMMS, IRS, CFPB, Experian, KBB/Cox, SSA.gov). List sources in
   the script. Never fake a number. Assumptions labelled "illustrative" on screen.
2. **Script** — hook ≤8 words with big number at 0.0s, open loop, one idea,
   payoff every ~10s, end on payoff then CTA last 3s only
   (per SCRIPT_HOOK_RETENTION_PLAYBOOK.md).
3. **Charts in code** — make-the-film / Motion Canvas / animate / Manim, live
   computed numbers, bars grow, lines move, numbers count up. Never put a fake
   number on screen. No character, no poses — the chart IS the star.
4. **Narration** — Muse TTS, one file per segment, measure durations, trim
   silence, 8ms fade-in / 25ms fade-out, loudness-match to -18 LUFS.
5. **Captions** — faster-whisper tiny, word-by-word, merge comma tokens,
   current word gold if it is a number, else bold white.
6. **Sound** — SFX Kit only, no music. Pop on hook, whoosh on scene change,
   coin sounds on payoffs, riser before the big number.
7. **Mix & verify** — 1080x1920, 30fps, h264 + AAC, -18 LUFS, true peak ≤ -1.5 dBFS,
   full decode clean, check frames at 1s / 25% / 50% / 75% / last frame,
   no clipped text, no frozen frames. Transcribe last 11s and grep for the
   channel name — zero hits allowed. Disclaimer on screen:
   "Educational only, not financial advice."
8. **Deliver mp4 + script, then stop.** One topic, one video. Do not publish
   anywhere unless the user explicitly says so.

If any step cannot be done the same way we did it, say so plainly and stop —
do not silently do it a different way.

## 0d. Creatively use the BEST repo for each shot — get the best video

Do not force one repo for the whole video. Use your judgment, creatively,
and pick the best tool for EACH shot.

- **Number races / count-ups:** make-the-film first, Motion Canvas second.
- **Live tracker / math curve:** animate math style.
- **Big chart / line moving:** Motion Canvas first, Manim as backup.
- **3D-ish shots (coin, jar):** Three.js — fast, no GPU.
- **Mix them in one video if it makes it better.** A Reel can open with a
  make-the-film race, cut to a Motion Canvas chart, and close with an animate
  payoff. Pick the best-looking shot, not the easiest repo.
- If one repo's shot looks flat, try another repo for that shot before settling.
  Compare, pick the best-looking one, and say in the script which repo you used
  for each shot and why.
- Never use a repo just because it is new. Use the one that makes THAT shot
  look best. Quality first, always.

## 1. Lengths — by content type

- Money facts: 20-30s
- Credit score education: 45-60s
- Investing explanations: 60-90s
- Retirement planning: 60-90s
- Financial mistakes: 30-45s
- Detailed tutorials: 2-3 min (like the 3-minute Roth vs 401(k) video)
- 12-15s hook cuts remain

## 2. Worked example — Reel 53, PMI cancel (46.7s, no Sam)

Topic: cancel PMI. $400k home, 10% down, $360k loan, PMI 0.5%/yr = $150/mo.
Cancel on request at 80% ($320k, about month 103 / 8.6 years), auto-terminates
at 78% ($312k, about month 118 / 9.8 years), $17,700 total to auto-termination.
Source: CFPB 80%/78% rules. Tool: make-the-film + faster-whisper captions.
Segments: [0.5, 6.3, 18.94, 31.38, 38.08]. SFX: pop 3.0s, whoosh 19.5s,
coin-stack 33.0s, pop 44.5s. -18.2 LUFS. No channel name, CTA correct.

## 3. What NOT to do

- Do not use Sam, poses, or any character in this format.
- Do not use AI video, AI images in the video, or an AI voice clone.
- Do not use Blender. Do not use a slideshow of still images.
- Do not mention the channel name anywhere in the video.
- Do not use copyrighted music, images or clips. SFX Kit only.
- Do not publish, post, or upload a video anywhere unless the user explicitly says so.
- Do not make a near-copy of a previous Reel — different story, hook and chart
  every time, or YouTube/Facebook will flag it as mass-produced / repetitive.

## 4. Monetization — Facebook + YouTube, EVERY video

Read `sam-character/MONETIZATION_RULES.md` before building. Short version:
original only, no reused content, every number source-checked, disclaimer on
screen, no guaranteed returns, no engagement bait, CTA last 3s only, no
channel name in the video, at least 10s long. Same mp4 works for Facebook
Reels AND YouTube Shorts (9:16, 1080x1920).

## 5. Files Claude needs

- This file: `finance-channel/HOW_TO_MAKE_FINANCE_VIDEOS_WITHOUT_SAM_FOR_CLAUDE.md`
- Script playbook: `sam-character/SCRIPT_HOOK_RETENTION_PLAYBOOK.md`
- Monetization rules: `sam-character/MONETIZATION_RULES.md`
- Full pipeline (both formats): `sam-character/HOW_WE_CREATED_THESE_VIDEOS_FOR_CLAUDE.md`
- Topic bank: `finance-channel/WAVE2_TOPIC_BANK_DRAFT.md`
