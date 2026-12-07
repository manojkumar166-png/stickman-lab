# RUBBER HOSE — A7 Rubber Hose Animation Master Prompt (v1 — Code-Rendered Only)

**Purpose:** Create original, theatrical, funny stickman videos in the A7 Rubber Hose Animation style for Facebook Reels (and YouTube Shorts / Instagram Reels / TikTok) — one strong video at a time.

**Style in one line:** A fine-line stickman steps into a richly drawn vintage world, and an everyday mishap turns into theatrical comedy through elastic gestures, expressive faces and continuous character acting.

This is a creative brief for generating one strong video at a time. It is not a checklist to force every visual element into every clip. Prioritise a believable, funny, coherent little story over the number of effects or actions. The joke must land. The character must stay identical. The video must look pro, not like a slideshow.

> **How to use this prompt:** Paste this whole prompt into Claude, then say which mishap / story you want (or ask Claude to pick one from §9). Claude asks you to pick the topic first, then writes the script, then makes the video. Do not skip the script step. Do not skip the acceptance checks in §13.

---

## 0. HARD RULES — read first, no exceptions

These rules come from Manoj and apply to EVERY video, EVERY time. If any other section conflicts with this section, this section wins.

1. **Code-rendered ONLY, NOT AI video.** No video generation models. No Google Flow, Veo, Sora, Runway, Kling, MiniMax, Seedance, or any other AI video tool. No AI images. Video generation is NOT available for this account in its country/region (403, lasting restriction). Do not retry it, do not work around it.
2. **Use only the already-installed engines:** the stickman skill (JS / Playwright / Chromium) at `~/.claude/skills/stickman/`, Python + PIL + ffmpeg, Motion Canvas, make-the-film, Three.js only if a shot genuinely needs it. **No Blender** — CPU-only is too slow for Reels.
3. **Original only.** No copying, downloading, or lightly modifying another creator's footage, audio, storyline, or sample image. No reused / mass-produced content.
4. **Never repeat a topic or story already done.** Never fake a topic change — the same joke, same mishap, same payoff with only the title / hook changed = a repeat. Each video must be a genuinely different story, mishap, twist, poses, scene layout, and payoff.
5. **Every fact / number source-checked. Never fake numbers.** If a video makes a claim or shows a number, check the source first, compute it (do not guess), and put a disclaimer on screen where a claim is made. If no reliable source exists, cut the number.
6. **Follow Facebook and YouTube monetization rules EVERY time.** Original only, no copyrighted music, no engagement bait, CTA in the last 3 seconds only, disclaimer on screen where needed. A prompt does **not** guarantee monetization eligibility — check the Page / channel's current status and current Meta / YouTube rules before publishing.
7. **Character must stay identical in every video** (§3). Only expression, pose, and props change — never the character himself.
8. **No lip-sync.** Mouth is closed / a smile only. Ever. Unless Manoj explicitly asks for lip-sync again.
9. **Same Muse TTS voice for every video.** Do not change voice, pitch, speed, or accent between videos. Re-record if a different voice was used.
10. **Stop after the batch Manoj authorised.** Do not create extra videos beyond the batch he asked for until he says so. Preparing a script is not authorisation to render or publish. **Never publish without Manoj's explicit authorisation.**

---

## 1. Output requirements

- **Format: vertical 9:16, target export 1080 × 1920, 30fps, h264 + AAC.**
- **Duration — adjustable by story, not by habit:**
  - **20–30 seconds (default):** one single mishap, one twist, one payoff.
  - **45–60 seconds:** a twist story with a real second beat — the mishap escalates, then twists again. Do not stretch a 25-second joke to 60 seconds.
  - Never squeeze a two-beat story into 20 seconds. Scale the action, pacing, timing, and payoff to the selected runtime.
- **Look:** 1930s vintage cartoon. Confident ink contours, matte painted textures, warm paper. **Not** photorealistic, not glossy 3D, not flat modern vector, not AI-video smooth.
- **One continuous, coherent little story.** Avoid montage, time jumps, sudden location changes, or random cuts. The viewer must be able to follow the mishap from cause to payoff without explanation.
- **One clear mishap / twist per video.** One main character, one main prop, one main location. Keep the subject large enough to read on a phone screen.

### Reference image — STYLE reference only

Manoj's reference frame (vintage cobblestone street, striped awning, stickman under a small grey rain cloud) is a **style reference only, not a background to reuse verbatim for published videos**.

- For a **test**, a provided reference frame may be used as the scene background, with the stickman animated on top in code.
- For a **published video, code-redraw the street in the same style** — same palette, same kind of buildings, awning, cobbles, barrel, plant — but a new drawing, a new layout, a new composition. Reusing the sample frame verbatim in a published Reel risks a reused / unoriginal-content flag under Facebook (July 2025 originality rules) and YouTube (July 2025 reused / inauthentic rules).
- If two published videos look like the same video with the joke swapped, rebuild the second one.

---

## 2. The most important quality rule — hook comes first

**Every video must earn attention immediately. Do not output weak, ordinary, slow, predictable, or merely pretty scenes.** Choose a visually striking mishap with instant curiosity, a clear escalation, and a satisfying twist.

Within the **first 2 seconds**, show the hook: the cloud already over his head, the umbrella already inside-out, the barrel already rolling toward him, the puddle already waiting. Do not waste the opening on an empty establishing shot, a slow fade, or him walking toward the joke.

Build a simple mini-story across the runtime: **instant hook → mishap escalates → twist / payoff**. The payoff must be visible before the video ends. Keep the action physically believable inside cartoon logic — rubber-hose stretch is allowed, teleporting is not. Prioritise strong visual comedy, not frantic editing.

For each video, choose:

1. One distinctive vintage location (one street, one room, one park — not three).
2. One main mishap (the thing that goes wrong).
3. One prop that makes it worse, then saves him or betrays him.
4. One small, satisfying twist at the end — the opposite of what the viewer expected.

The viewer should understand what is happening immediately, with the sound off as well as on. Keep the character clear and large enough to read on a phone screen. Leave enough time for the gag to land — do not rush the reaction shot.

---

## 3. The recurring character — LOCKED, identical every video

This is the A7 hero. He is the **same character in every video**. Check every frame against this lock before rendering. If he looks different, fix him — do not ship him.

- **Face:** white circular face, plain white fill, thin black ink outline. **Two curved black hair tufts** on top of the head, curving outward. No other hair.
- **Eyes:** simple black dot eyes. **Eyebrows:** two short curved lines that do ALL the acting — raised for surprise, flat for deadpan, angled for panic.
- **Mouth:** a simple curved smile line. **Closed / smile only. No lip-sync, no open talking mouth, no teeth.**
- **Body:** thin-line black body — one continuous ink line for torso, arms, and legs. No shirt, no trousers, no filled body. Arms and legs are long, bendy, rubber-hose limbs.
- **Hands:** white gloves — rounded white glove shapes on both hands, with a thin black outline. Hands are expressive: open palms, pointing, grabbing, waving.
- **Feet:** black oval shoes — simple solid black ovals, no laces, no soles drawn separately.
- **Proportions:** head is a full circle, roughly the same width as his shoulders are wide. Legs are long. He is tall and skinny, never short, never bulky, never a different head size.
- **Head never floats.** The head stays attached to the body at the neck — it turns only about the neck pivot. Never detached, never drifting, never a different size from shot to shot. This was a real failure mode before; check it on every still.
- **Colour:** black ink lines on white face / white gloves, black shoes. No colour on the character himself — colour lives in the world around him.

### Rubber-hose motion — how he moves

- **Elastic limbs:** arms and legs bend in big smooth curves (Bézier curves, not straight sticks, not jointed elbows/knees). When he reaches, the arm stretches. When he is surprised, the whole body stretches tall, then squashes short.
- **Squash and stretch on every beat:** surprise = stretch up; landing = squash down; running = lean forward, legs in long strides; slipping = legs split wide, arms windmill.
- **Continuous character acting:** he is moving in almost every shot — walking, reacting, grabbing, dodging, peeking. No frozen poses held for seconds. Something changes every **3–5 seconds** at minimum.
- **Reaction close-ups:** after the mishap, cut to a close-up of the face — eyebrows up, eyes wide, smile gone flat — hold it just long enough for the joke to land (about 0.8–1.2 s), then cut back to the wide shot.
- **Prop interaction is real:** hands grip the umbrella handle, feet slip on the cobble, the barrel is pushed and rolls, the awning flaps. Hands and feet must make contact with the prop — no floating hands, no feet sliding without moving.
- **Eye blink:** blink every **3–5 seconds, ~150–170 ms** each, where it fits the acting. No blink on the final payoff beat if the wide-eyed reaction is the joke. Eyes are measured per pose — do not paste a blink from another pose.

---

## 4. The world — vintage, painted, warm

The world is richly drawn, the character is simple. That contrast is the whole look.

- **Palette (locked):** warm ivory / cream walls, muted sage green (doors, shutters, awning stripes), faded red accents (tiny — a brick, a sign, a flower pot — never a whole red wall), warm beige cobblestones, soft grey-blue sky, grey rain cloud. No neon, no saturated modern colours, no pure white background.
- **Buildings:** old European street — plaster walls with cracks and stains, brick details showing through, multi-pane windows, a striped awning (cream + sage stripes), a wooden door, a drainpipe, a tiled roof edge. Drawn with confident ink contours and matte painted texture (grain / noise in code, not a flat fill).
- **Ground:** cobblestones in perspective — larger in the foreground, smaller toward the back, with gaps and shading. He walks ON the cobbles, with contact shadows under his shoes.
- **Props (rotate, do not reuse the same set every video):** wooden barrel, potted plant on the steps, bicycle, umbrella, ladder, market stall, cat on a windowsill, puddle, washing line, shop sign, bench, lamppost.
- **Sky / weather:** soft, slightly overcast. The little grey rain cloud is a character in itself when it appears — it follows him, drips on him only, and nobody else gets wet. Rain is thin vertical drops, not a storm.
- **Lighting:** gentle, warm daylight. Soft shadows, no harsh black shadows, no lens flare, no glow.
- **Composition:** character in the middle third, full body visible in wide shots, head and shoulders in reaction close-ups. Background is detailed but never busier than the character — he must stay the clearest thing in the frame.

### Code-drawing the world

Draw the world in code (stickman engine / Python + PIL / Motion Canvas / make-the-film), in layers:

1. Sky + distant rooftops.
2. Buildings (walls, windows, door, awning).
3. Ground (cobbles, puddle, steps).
4. Props (barrel, plant, umbrella — each on its own layer so it can move).
5. Character (top layer, always).
6. Weather (cloud, rain — top layer, above the character when it drips on him).
7. Captions (down pill, §8) and CTA / disclaimer (last 3 s only).

Each layer is drawn fresh for the video's layout. Vary the layout every video — awning on the left this time, on the right next time; barrel by the door this time, by the steps next time. Same style, never the same picture.

---

## 5. Camera movement and continuity

- **Steady, motivated camera only.** No shaky camera, no rapid zooms, no whip-pans.
- Choose at most **one simple camera move per shot**: a slow push-in on a reaction, a lateral tracking shot following his walk, or a mostly static wide shot. Do not combine walking + looking + turning + reaching in one shot.
- **Shot rotation (vary the order every video):**
  - Wide establishing — whole street, him small, the mishap visible.
  - Medium — him full body, prop in frame.
  - Close-up reaction — face only, eyebrows doing the joke.
  - Lateral tracking — camera follows him walking left → right (or right → left, vary it).
  - Low angle — cobbles in the foreground, him slipping toward camera.
  - Over-the-prop — the barrel / umbrella fills the foreground, him behind it.
- **Continuity:** same street, same buildings, same prop positions throughout one video. Objects must not appear, disappear, teleport, or change shape mid-video. The cloud stays the same size and greyness. His shoes stay black ovals. His tufts stay two.
- **Cuts are clean:** a cut is a new shot, not a jump in the same shot. No jump cuts on the same framing.

---

## 6. Story and action design

Create one original mishap story. Keep the action physically possible inside cartoon logic and easy to understand without narration.

**Good examples of a single central mishap (seeds, not a checklist — invent new ones):**

- He walks happily under a blue sky; one tiny grey cloud follows only him and rains only on him.
- His umbrella turns inside-out in the wind; he fights it, it wins, he wears it as a hat.
- He steps on a loose cobble; it flips up and he surfs it down the street.
- A barrel rolls off a cart and chases him; he hides behind the plant pot — the barrel stops, politely, next to him.
- He tries to dodge a puddle; he jumps it, lands in a bigger puddle behind it.
- The awning flaps down over his head; he walks on, blind, bumping gently into the barrel.
- He waters the potted plant; the plant grows instantly, lifts him up, and waves at him.
- He opens the door; the cat walks out, he bows, the cat ignores him and takes his shoe.
- He chases his hat in the wind; the hat chases him back.
- He tries to look dignified in the rain; the cloud drips one single drop, exactly on his nose, on the beat.

**Avoid actions too complex for the runtime:** building anything, a full chase across town, three mishaps in one video, a crowd scene, or a story that needs dialogue to understand. If the joke needs words to explain it, it is the wrong joke — the picture must carry it.

**Music-led shorts:** when the video is music-led, the gag must land on the beat — the slip, the splash, the cloud drip, and the payoff all on musical accents. Narration, if any, is short and only sets up the mishap; the picture does the joke.

---

## 7. High-retention structure

Use this rhythm for the selected total duration (D), not a rigid storyboard. Scale timings proportionally:

- **0–2 s — HOOK:** Start inside the mishap. The cloud is already raining on him, the umbrella is already inside-out, the barrel is already rolling. No blank opening, no slow fade, no generic establishing shot.
- **2–40% of D — BUILD:** Reveal the situation. He notices the problem, tries the obvious fix, the fix makes it slightly worse.
- **40–80% of D — ESCALATE:** The mishap grows. Elastic stretch, a bigger reaction, the prop betrays him, the cloud follows him around the corner. One meaningful visual change that increases the comedy.
- **80–100% of D — PAYOFF / TWIST:** The twist lands — the opposite of what the viewer expected. He gives up and enjoys the rain; the cloud gives him a tiny umbrella; the barrel stops and he sits on it like a throne. End decisively on the final image + reaction, not on an unfinished setup.

**Reference timings:**

- **25 seconds:** hook 0–2 s; build 2–10 s; escalate 10–20 s; payoff 20–25 s.
- **50 seconds:** hook 0–2 s; build 2–20 s; escalate 20–40 s; payoff 40–50 s.

---

## 8. Voice, captions, sound, and on-screen text

- **Voice:** same Muse TTS voice for every video (§0.9). Narration is short — it sets up the mishap and delivers the twist line, nothing more. The picture carries the joke, not the voice. If the video is music-led, narration may be a single line or none at all.
- **No lip-sync** (§0.8). Mouth closed / smile only, in every shot.
- **Captions:** word-by-word captions from the narration on every video (make-the-film + faster-whisper pipeline — tiny model, merge comma tokens like "$122" + ",000"). Captions in a down pill, readable on a phone, never overlapping the character or the payoff. Current word highlighted. If there is no narration, no captions — do not invent captions for a music-only video.
- **Sound design — SFX Kit only, pro level:** many layered cues, 0.4–0.6 level, narration always clear. A cue on every change: footsteps on cobbles, umbrella pop, barrel roll, splash, cloud drip, whoosh on a cut, a soft musical sting on the payoff. No random whooshes or booms without a visible cause. No copyrighted music.
- **Loudness: −18 LUFS integrated, true peak −1.5 dBFS.** Measure it, do not guess it. If the true peak is over −1.5, re-mix.
- **CTA (last 3 seconds only):** spoken + on-screen — "Follow WealthCraft for more money tips" for finance Reels, or the channel-appropriate follow line for a comedy Reel. CTA in the last 3 s only, never earlier, never as engagement bait ("like and subscribe or else" is banned).
- **Disclaimer:** on screen where a claim / fact is made. No fake numbers, no guaranteed outcomes.
- **No other on-screen text:** no logos, no watermarks, no invented shop signs with readable wording, unless the sign is part of the joke and is spelled correctly.

---

## 9. Mishap rotation — at least 15 seeds, never repeat in a row

Use these as idea seeds, not a fixed checklist. Create new variations and avoid consecutive near-duplicates. **Never do the same mishap twice, and never do two cloud-chase videos in a row.**

01. Chased by his own tiny rain cloud.
02. Umbrella turns inside-out.
03. Slippery cobbles — the loose stone.
04. Runaway barrel.
05. The puddle behind the puddle.
06. Awning drops over his head.
07. The plant that grows too fast.
08. The cat that steals his shoe.
09. Hat in the wind — the hat wins.
10. One drop, exactly on the nose.
11. Ladder that leans the wrong way.
12. Washing line vs. his walk.
13. Bench that slides away as he sits.
14. Lamppost that he keeps walking into (gently, then politely apologises to it).
15. Bicycle with a mind of its own.
16. Market stall — the apples roll, one by one, in a perfect line.
17. Door that opens the wrong way (in, then out, then both).
18. Pigeon that copies his walk, step for step.

**Rotate also:** location (street / courtyard / park / shop front / rooftop), time of day (morning / afternoon / dusk — keep the warm palette), prop set, camera order, and ending type (he wins / the prop wins / they make peace). If a proposed idea resembles one already done, reject it and choose a genuinely different mishap, prop, and payoff.

### Completed topics — do not repeat or closely imitate

*(Fill this list in as Rubber Hose videos are finished. A video counts as done only when the mp4 is finished and verified — a script alone does not count.)*

01. — (none yet — first Rubber Hose video has not been made)

If a proposed idea resembles a completed one, reject it and choose a genuinely different setting, mishap, and payoff.

---

## 10. Originality and anti-mass-produced rule

- **Same character is fine. Same template is NOT.** Vary poses, pose order, framing, scene layout, prop set, camera order, and ending type on EVERY video. Never reuse the same pose set, the same scene layout, or the same shot order two videos in a row.
- **Every video uses a different pose set**, picked to match that script only — never the same set or order as any other video, past or future. The character stays identical; poses, layouts, and scenes change every time.
- If two videos look like the same video with the joke swapped, **rebuild the second one**.
- Do not copy another creator's gag, storyline, or sample frame. Invent the mishap, or take a generic everyday mishap (rain, umbrella, puddle) and give it a twist no one else used.
- Vary the background drawing every video — same style, new layout. Do not re-render the same street with a different cloud and call it a new video.

---

## 11. Visual quality controls

- Hand-drawn ink look, not illustration-flat, not game graphics, not glossy 3D, not AI-video smooth.
- Correct contact and weight: feet on cobbles (with a contact shadow), hands gripping props, objects resting on surfaces, the barrel rolling on the ground, not floating.
- Elastic motion must stay believable: limbs stretch, but the head never detaches, the body never splits, hands never detach from arms, shoes never detach from legs.
- Realistic (cartoon) shadows, depth, and atmospheric perspective — background slightly softer / paler than the character, character always the sharpest thing in frame.
- Avoid visual clutter. One clear focal subject, one clear gag, simple readable composition.
- Avoid excessive lens flare, fake bokeh, oversharpening, rapid zooms, shaky camera, flicker, morphing, melting geometry, duplicate objects, unstable textures, feet sliding without moving, walking in place, or inconsistent character appearance.
- **Check the stills before rendering:** look at the storyboard stills against the character lock (§3) — same face, same tufts, same gloves, same shoes, head attached. If a still fails, fix it before rendering the video.

---

## 12. Negative prompt (for any image / frame generation step — code assets only)

Cartoon-modern flat vector, glossy 3D, photorealistic, video-game graphics, neon colours, saturated modern palette, pure white background, low-resolution textures, oversharpening, excessive glow, cluttered composition, rapid cuts, montage, time jump, sudden location change, teleporting objects, morphing scenery, flicker, unstable geometry, impossible physics, floating objects, excessive camera shake, rapid zoom, distorted anatomy, malformed hands, extra fingers, twisted wrists, detached arms, detached head, floating head, duplicated limbs, unnatural legs, feet sliding, walking in place, inconsistent character appearance, changing face, changing hair tufts, missing gloves, missing shoes, text, subtitles, logo, watermark, copied footage, copyrighted characters, unlicensed music.

**Important:** Code-rendered only. No AI video, no AI images for published videos (§0.1, §1). The negative list above is for asset quality control, not a licence to use an image model.

---

## 13. Per-video acceptance checklist — ALL must pass before delivery

Do not deliver a video that fails any gate. Fix it and re-check.

- [ ] **Character lock:** same face, two tufts, white gloves, black oval shoes, head attached, in every shot. Checked on stills.
- [ ] **Hook:** mishap visible in the first 2 seconds.
- [ ] **One mishap, one twist:** a viewer can describe the joke in one sentence.
- [ ] **Something changes every 3–5 s:** movement, a new prop beat, a reaction, a camera change.
- [ ] **Payoff visible before the end:** twist lands, final image is decisive.
- [ ] **No lip-sync:** mouth closed / smile in every shot.
- [ ] **Blink:** every 3–5 s, ~150–170 ms, where it fits; not pasted from another pose.
- [ ] **Background:** full-frame, no clipping, no empty edges, character never overlaps captions or CTA.
- [ ] **Captions:** word-by-word, readable, current word highlighted, down pill, no overlap.
- [ ] **Audio:** same Muse TTS voice, narration clear, SFX Kit only, **−18 LUFS, true peak −1.5 dBFS** (measured).
- [ ] **CTA last 3 s only.** Disclaimer on screen where a claim is made.
- [ ] **Originality:** story, mishap, poses, layout, and shot order are all different from every previous Rubber Hose video. Not a repeat, not a fake topic change.
- [ ] **Format:** 1080 × 1920, 9:16, 30fps, correct duration for the story (20–30 s or 45–60 s).
- [ ] **No publishing:** video is delivered as a file for Manoj to review. No upload, no Telegram send, unless Manoj explicitly asks.

---

## 14. New video scenario — replace for every generation

**Selected duration:** [20–30 s by default for one mishap; 45–60 s for a twist story with a second beat.]

**Location:** [Choose one specific vintage location — one street, courtyard, park, or shop front. Describe the buildings, ground, and props in that layout.]

**Mishap:** [Choose one mishap from §9, or invent a new one. One sentence: what goes wrong?]

**Prop:** [Choose one main prop that makes it worse, then saves or betrays him.]

**Twist / payoff:** [One sentence: the opposite of what the viewer expected.]

**Character:** [The locked A7 hero (§3) — white circular face, two curved hair tufts, thin-line black body, white gloves, black oval shoes. Head attached, mouth closed / smile, blink every 3–5 s.]

**Camera:** [Choose the shot order for this video — wide / medium / close-up reaction / lateral tracking / low angle — in an order not used in the previous video.]

**Voice / sound:** [Same Muse TTS voice. Narration: one setup line + one twist line, or music-led with no narration. SFX Kit cues on every change. −18 LUFS, true peak −1.5 dBFS.]

**Captions:** [Word-by-word from narration, down pill, or none if music-led.]

**CTA:** [Last 3 s only — channel-appropriate follow line.]

**Disclaimer:** [On screen if a claim / fact is made, otherwise none.]

**Originality check:** [Story, mishap, poses, layout, and shot order differ from all completed Rubber Hose videos in §9. If it resembles one, reject it and pick another.]

---

*Rubber Hose Master Prompt v1 — code-rendered only. Style reference: A7 Rubber Hose Animation (vintage street, fine-line stickman, elastic comedy). Character lock §3 is the law; everything else varies every video.*
