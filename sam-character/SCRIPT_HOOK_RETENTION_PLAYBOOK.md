# Script Hook & Retention Playbook — WealthCraft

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

Written 2026-12-07. Use for EVERY Sam Reel and fast Reel from now on.
Based on our YouTube research (YT_TITLE_HOOK_STRATEGY.md) + what worked in Reels 48-55.
Channel name only in the CTA. CTA last 3s only: "Follow WealthCraft for more money tips."

## The problem with our old scripts
Reel 55's old script was clear and correct — but it was a lecture.
It gave the answer in the hook ("The gap is $36,000"), then explained it
for 50 seconds. Once the answer is out, there is no reason to stay.
Retention drops after the hook because there is nothing left to find out.

## The 7 rules (use all 7, every script)

### 1. Hook in 0-2 seconds, 8 words or fewer, big number at 0.0s
- No "Hey guys", no intro, no setup first.
- The big number must be ON SCREEN in frame 1 AND spoken in the first 3 seconds.
- Specific beats round: "$36,041" beats "$36,000" — only use a number the video actually shows.
- Write 3 hook variants per script, pick the strongest. Never use the first draft.

Hook formulas that work for us:
- Shock number: "Leasing costs you $36,000 more." (6 words)
- Direct question: "Lease or buy — which one steals $36,000?"
- Trap reveal: "You're paying $600 a month for a car you'll never own."
- Contrarian: "Buying a car is NOT always smarter than leasing."
- Mistake: "The $145 mistake most car buyers make."

### 2. Open loop — promise an answer, delay it
- After the hook, say what you will reveal, but DON'T reveal it yet.
- Example: "At 3 years it's a tie. At 10 years it's not even close — stay for the number."
- One open loop per Reel is enough. Two is the maximum. Close the loop
  at the payoff, never earlier.
- NEVER give the payoff number in the hook. The hook promises it; the
  payoff delivers it.

### 3. A payoff every 10 seconds
- A 60s Reel needs 5-6 payoffs, not one at the end.
- A payoff = a new number, a twist, a "but wait", a visual change.
- Reel 55 old script had payoffs at 0s (gap), 36s (10-year cost) and
  47s (final gap) — a 36-second desert in the middle. That is where
  people leave.
- Target: something new on screen every 3-5 seconds (chart grows,
  number counts up, pose swaps, Sam turns his head), and a new
  *fact* every ~10 seconds.

### 4. One idea, one enemy, one decision
- One idea per Reel. If the script needs "and also", cut it.
- Name one enemy: the dealer, the lease, the interest, the habit.
  People stay for a fight, not a lecture.
- End on a decision Sam makes, not a summary. "Buy to keep the money."
  beats "So, in summary, leasing costs more."

### 5. Talk like a person, not a textbook
- Short sentences. 8-12 words each. No sentence over 15 words.
- "You" not "one". "Your $600 a month" not "the monthly payment".
- Read the script out loud. If you stumble, it is too long. Cut it.
- Numbers spoken as words, one number per sentence. Never two
  numbers in one sentence — the viewer keeps neither.

### 6. Pattern interrupt every 3-5 seconds
- Something must change on screen: pose swap, chart grows, number
  counts up, Sam blinks/turns, camera push-in, sound pop.
- If a shot lasts 10 seconds with nothing moving, it is dead.
  Split it into two shots.
- Sound: pop on the hook, whoosh on a scene change, coin sound
  on a payoff, riser before the big number. Silence between lines
  should be under 0.4s.

### 7. End on the payoff, then CTA — never the other way round
- Last line before the CTA is the answer / twist, so the Reel loops cleanly.
- CTA is one line, last 3 seconds only, on screen + spoken once:
  "Follow WealthCraft for more money tips."
- Never ask to follow in the first 10 seconds. Never stack follow +
  comment + watch-next.

## Script template (fill this in for every Reel)

```
HOOK (0-2s, ≤8 words, big number on screen):
OPEN LOOP (one sentence, promise the answer):
BEAT 1 — setup, one fact, one visual (0:02-0:15):
BEAT 2 — twist / "but wait", one fact, one visual (0:15-0:30):
BEAT 3 — the stretch / the real cost, one fact, one visual (0:30-0:45):
PAYOFF (0:45-0:55, the number, full-screen moment):
DECISION (one line, Sam chooses):
CTA (last 3s):
```

## Worked example — Reel 55 rewritten (same facts, same numbers)

Old hook: "Lease it for three years, or buy it for ten. The gap is
thirty-six thousand dollars." — gives the answer away in 2 seconds.

New hook (pick one):
- A: "Leasing costs you $36,000 more." 
- B: "You're paying $600 a month for a car you'll never own."
- C: "Lease or buy — which one steals $36,000?"

New narration (same $40,000 car, same computed numbers, ~55s):

| # | Time | Pose | Narration |
|---|---|---|---|
| 1 | 0-6s | worried-bill | Leasing costs you thirty-six thousand dollars more. But not in the first three years. |
| 2 | 6-16s | car-keys | A forty thousand dollar car. Lease it — six hundred a month, two thousand down. |
| 3 | 16-27s | explaining | Buy it — seven hundred eighty-three a month, for five years. In three years, leasing costs twenty-three thousand six hundred. |
| 4 | 27-37s | thinking-loan | Buying costs more in payments. But you still own a car worth twenty-two thousand. So after three years — almost a tie. Just a hundred forty-five dollars apart. |
| 5 | 37-48s | counting-cash | Now stretch it to ten years. Leasing, again and again — eighty thousand dollars. And you own nothing. Buy once, keep it — about forty-four thousand. |
| 6 | 48-55s | happy-payoff | That's the gap. Thirty-six thousand dollars. Lease for a new car every three years. Buy to keep the money. |
| 7 | 55-58s | thumbs-up-closing | Follow WealthCraft for more money tips. |

What changed vs the old script:
- Hook no longer gives the payoff away — it *promises* it ("But not in the first three years").
- The $145 tie is now a twist in the middle (Beat 2), not a flat fact.
- One number per sentence. Short sentences throughout.
- The 10-year cost is a separate payoff, not buried in one long sentence.
- Same facts, same sources, same CTA. No numbers changed.

This rewrite is a SCRIPT only. It is NOT re-rendered yet — Reel 55 v2
keeps the old narration. If Manoj wants v3 with this script, re-record
narration + captions + re-render from render55_v2.py.

## Checklist before any script is approved
- [ ] Hook ≤8 words, big number at 0.0s, 3 variants written
- [ ] Payoff number NOT in the hook
- [ ] One open loop, closed at the payoff
- [ ] A new fact every ~10s (list them with timestamps)
- [ ] One number per sentence, no sentence over 15 words
- [ ] One idea, one enemy, one decision
- [ ] Every number source-checked, assumptions labelled illustrative
- [ ] CTA last 3s only, word-for-word, channel name only in the CTA
