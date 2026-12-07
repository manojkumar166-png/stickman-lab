# STICK MAN — A7 Rubber Hose Animation Master Prompt (v2 — AI Only)

**Purpose:** Create original, theatrical, funny Stick Man videos in the A7 Rubber Hose Animation style for Facebook Reels (and YouTube Shorts / Instagram Reels / TikTok) — one strong video at a time. **The character's name is Stick Man.**

**Style in one line:** Stick Man, a fine-line stickman, steps into a richly drawn vintage world, and an everyday mishap turns into theatrical comedy through elastic gestures, expressive faces and continuous character acting.

This is a creative brief for generating one strong video at a time. It is not a checklist to force every visual element into every clip. Prioritise a believable, funny, coherent little story over the number of effects or actions. The joke must land. Stick Man must stay identical. The video must look pro, not like a slideshow.

> **How to use this prompt:** Paste this whole prompt into Claude, then say which mishap / story you want (or ask Claude to pick one from §9). Claude asks you to pick the topic first, then writes the script and storyboard, then writes self-contained AI video prompts for each scene. **Claude / Muse does NOT generate the video clips itself** — generate them in Google Flow (recommended, closest to the A7 samples) or another AI video tool Manoj chooses, then edit the clips together. Do not skip the script step. Do not skip the low-resolution test clip. Do not skip the acceptance checks in §13.

> **This is a SEPARATE series from Manoj's WealthCraft finance Sam Reels. Those stay code-rendered only, NOT AI video. This AI-only rule applies ONLY to the Stick Man / Rubber Hose series in this file.**

---

## 0. HARD RULES — read first, no exceptions

These rules come from Manoj and apply to EVERY video, EVERY time. If any other section conflicts with this section, this section wins.

1. **AI ONLY (Model Engine A).** Generate the video with AI video / image generation models — Google Flow as the default / recommended tool for the closest match to the A7 samples, or another video model Manoj chooses (Veo, Sora, Runway, Kling, MiniMax, Seedance, etc.). **No code-rendered animation for this series** — no stickman engine, no Python + PIL, no Motion Canvas, no make-the-film. The AI model makes the moving pictures; the edit (trim / split / combine, captions, narration, SFX, music) is done afterwards.
2. **Muse does NOT generate the clips.** AI video generation is NOT available on Muse's machine here (403, lasting restriction for this account / region). Do not retry it, do not work around it. In this workflow Muse writes the script, storyboard, and self-contained AI video prompts (§15); Manoj (or his AI video tool) generates the clips in Google Flow / the chosen tool. A prompt delivered is a complete stopping point — generating clips is a separate, authorised step.
3. **Original only.** No copying, downloading, or lightly modifying another creator's footage, audio, storyline, or sample image. No reused / mass-produced content. Prompts and scripts must be original — write them fresh for each video.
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
- **Duration: 10 seconds (default).** One mishap + one twist + one payoff inside 10 seconds. Hook in the first 2 seconds, payoff visible before the end. Do not stretch a 10-second joke longer, and do not squeeze a two-beat story into 10 seconds — if a story genuinely needs a second beat, it is not a 10-second video; pick a simpler mishap.
- **Look:** 1930s vintage cartoon, AI-generated in that style. Confident ink contours, matte painted textures, warm paper. **Not** photorealistic, not glossy 3D, not flat modern vector.
- **One continuous, coherent little story.** Avoid montage, time jumps, sudden location changes, or random cuts. The viewer must be able to follow the mishap from cause to payoff without explanation.
- **One clear mishap / twist per video.** One main character (Stick Man), one main prop, one main location. Keep the subject large enough to read on a phone screen.

### Reference image — STYLE reference only

**Saved reference image (local only — do NOT push this binary to GitHub):**
`~/workspace/finance-channel/stick-man-reference/stick-man-a7-rubber-hose-reference.png` — 480 × 270 PNG, MD5 `35fa578f5fac8108adb2230094f8f324`, copy of Manoj's uploaded A7 reference frame (vintage cobblestone street, striped awning, Stick Man under a small grey rain cloud).

This image is a **style reference only, not to be reused verbatim for published videos**.

- Use it as the character / style reference when writing AI prompts and when setting up the AI video tool (image-to-video / character reference where the tool supports it) — describe Stick Man and the vintage street from it, in words, in every prompt.
- For a **published video, generate a NEW scene in the same style** — same palette, same kind of buildings, awning, cobbles, barrel, plant — but a new drawing, a new layout, a new composition. Do NOT publish the saved reference frame verbatim as a background or a clip. Reusing the sample frame verbatim risks a reused / unoriginal-content flag under Facebook (July 2025 originality rules) and YouTube (July 2025 reused / inauthentic rules).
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

## 3. The recurring character — STICK MAN, LOCKED, identical every video

This is the A7 hero. His name is **Stick Man**. He is the **same character in every video**. Check every frame against this lock before generating / publishing. If he looks different, fix the prompt and re-generate — do not ship him.

Repeat this character lock, in words, in **every** AI video prompt (§15). Do not rely on the tool remembering him from the last clip.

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

### Generating the world in AI

Describe the world in every AI prompt, in words, with the character/style lock repeated (§15). The AI model draws the scene; do not expect it to remember the layout from the last clip — re-state it each time, and use the last approved frame as the next clip's start frame for continuity (§5, §15).

Layers to describe in each prompt, in order:
1. Sky + distant rooftops.
2. Buildings (walls, windows, door, awning).
3. Ground (cobbles, puddle, steps).
4. Props (barrel, plant, umbrella).
5. Stick Man (top layer, always — §3).
6. Weather (cloud, rain — above Stick Man when it drips on him).

Vary the layout every video — awning on the left this time, on the right next time; barrel by the door this time, by the steps next time. Same style, never the same picture.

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
- **Continuity:** same street, same buildings, same prop positions throughout one video. Objects must not appear, disappear, teleport, or change shape mid-video. The cloud stays the same size and greyness. His shoes stay black ovals. His tufts stay two. **To keep continuity between AI clips, use the last approved frame of the retained source range as the next clip's start frame, then review the join in motion.** For a new scene, reuse the character and drawing descriptions with new scene and action beats. Reject face or anatomy errors, broken contact, cast swaps, stiff acting, and visual drift in source footage — re-generate the affected clip, do not patch it in the edit and hope it passes.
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

## 7. High-retention structure — 10 seconds

- **0–2 s — HOOK:** Start inside the mishap. The cloud is already raining on him, the umbrella is already inside-out, the barrel is already rolling. No blank opening, no slow fade, no generic establishing shot.
- **2–5 s — BUILD:** Reveal the situation. He notices the problem, tries the obvious fix, the fix makes it slightly worse.
- **5–8 s — ESCALATE:** The mishap grows. Elastic stretch, a bigger reaction, the prop betrays him, the cloud follows him around the corner. One meaningful visual change that increases the comedy.
- **8–10 s — PAYOFF / TWIST:** The twist lands — the opposite of what the viewer expected. He gives up and enjoys the rain; the cloud gives him a tiny umbrella; the barrel stops and he sits on it like a throne. End decisively on the final image + reaction, not on an unfinished setup.

**Reference timing (10 s):** hook 0–2 s; build 2–5 s; escalate 5–8 s; payoff 8–10 s.

---

## 8. Voice, captions, sound, and on-screen text

- **Voice:** same voice for every video (§0). Use the same Muse TTS voice where narration is recorded, or the same voice profile in the AI tool where it generates native audio — do not change voice, pitch, speed, or accent between videos. Narration is short — it sets up the mishap and delivers the twist line, nothing more. The picture carries the joke, not the voice. If the video is music-led, narration may be a single line or none at all.
- **No lip-sync** (§0.8). Mouth closed / smile only, in every shot.
- **Captions:** word-by-word captions from the narration on every narrated video, added in the edit (not baked into the AI clips). Captions in a down pill, readable on a phone, never overlapping Stick Man or the payoff. Current word highlighted. If there is no narration, no captions — do not invent captions for a music-only video.
- **Sound design — SFX Kit only, pro level:** many layered cues, 0.4–0.6 level, narration always clear. A cue on every change: footsteps on cobbles, umbrella pop, barrel roll, splash, cloud drip, whoosh on a cut, a soft musical sting on the payoff. No random whooshes or booms without a visible cause. No copyrighted music.
- **Loudness: −18 LUFS integrated, true peak −1.5 dBFS.** Measure it, do not guess it. If the true peak is over −1.5, re-mix.
- **CTA (last 3 seconds only):** spoken + on-screen — "Follow for more Stick Man" (or the channel-appropriate follow line for this series). CTA in the last 3 s only, never earlier, never as engagement bait ("like and subscribe or else" is banned). Do NOT use the WealthCraft finance CTA here — this is the Stick Man comedy series, not a finance Reel.
- **Disclaimer:** on screen where a claim / fact is made. No fake numbers, no guaranteed outcomes.
- **No other on-screen text:** no logos, no watermarks, no invented shop signs with readable wording, unless the sign is part of the joke and is spelled correctly.

---

## 9. Mishap rotation — Batch 1 is the first 12, never repeat

Use these as idea seeds, not a fixed checklist. Create new variations and avoid consecutive near-duplicates. **Never do the same mishap twice, and never do two cloud-chase videos in a row.**

**Batch 1 — the first 12 (Manoj's list, in order):**

01. Chased by a cloud — a tiny cloud follows Stick Man everywhere; he runs, hides under the awning, the cloud waits for him.
02. A rainy street — he opens an umbrella, the wind flips it inside-out, he uses it as a boat in a puddle.
03. The runaway barrel — he kicks a barrel, it rolls downhill, he chases it through the whole street.
04. Slippery cobbles — he slips on wet stones, slides like he is skating, lands perfectly on a bench.
05. The stubborn awning — the awning keeps flapping in his face every time he tries to walk past the shop.
06. A potted plant grows wild — he waters one small plant, it grows huge in seconds and lifts him up.
07. His hat won't stay on — the wind steals his hat, it flies shop to shop, he finally catches it on a chimney.
08. The door that won't open — he pulls, pushes, the door opens the other way and he falls into the bakery.
09. A puddle mirror — he sees his reflection, the reflection waves back and steals his smile.
10. The street lamp — he tries to turn off a lamp in daytime, it keeps turning itself back on to follow him.
11. Two left shoes — he puts on his shoes in a hurry, both are left shoes, he walks in circles.
12. The cloud's revenge — the same little cloud from #01 comes back, this time it rains only on him.

**Further seeds (after Batch 1):**

13. Umbrella turns inside-out.
14. The puddle behind the puddle.
15. Awning drops over his head.
16. The cat that steals his shoe.
17. One drop, exactly on the nose.
18. Ladder that leans the wrong way.
19. Washing line vs. his walk.
20. Bench that slides away as he sits.
21. Lamppost that he keeps walking into (gently, then politely apologises to it).
22. Bicycle with a mind of its own.
23. Market stall — the apples roll, one by one, in a perfect line.
24. Door that opens the wrong way (in, then out, then both).
25. Pigeon that copies his walk, step for step.
26. He steps on a loose cobble; it flips up and he surfs it down the street.
27. A barrel rolls off a cart and chases him; he hides behind the plant pot — the barrel stops, politely, next to him.
28. He waters the potted plant; the plant grows instantly, lifts him up, and waves at him.
29. He opens the door; the cat walks out, he bows, the cat ignores him and takes his shoe.
30. He chases his hat in the wind; the hat chases him back.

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
- **Check the generated clips before editing:** look at the frames against the character lock (§3) — same face, same tufts, same gloves, same shoes, head attached. If a clip fails, re-generate it with a tighter prompt before editing the video. Matching prompts do not certify output.

---

## 12. Negative prompt (for every AI video / image generation step)

Cartoon-modern flat vector, glossy 3D, photorealistic, video-game graphics, neon colours, saturated modern palette, pure white background, low-resolution textures, oversharpening, excessive glow, cluttered composition, rapid cuts, montage, time jump, sudden location change, teleporting objects, morphing scenery, flicker, unstable geometry, impossible physics, floating objects, excessive camera shake, rapid zoom, distorted anatomy, malformed hands, extra fingers, twisted wrists, detached arms, detached head, floating head, duplicated limbs, unnatural legs, feet sliding, walking in place, inconsistent character appearance, changing face, changing hair tufts, missing gloves, missing shoes, text, subtitles, logo, watermark, copied footage, copyrighted characters, unlicensed music.

**Important:** AI only for this series (§0.1–0.2). Append this negative list (or the tool's equivalent) to every AI generation prompt. A generated clip is source footage, not necessarily one finished shot — choose its length to suit the story and the model's capabilities, then trim, split, and combine clips in the edit.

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
- [ ] **Format:** 1080 × 1920, 9:16, 30fps, **10 seconds**.
- [ ] **AI disclosure:** YouTube 'Was AI used?' answered Yes, honestly (§15). No claim that this is code-rendered or hand-drawn.
- [ ] **No publishing:** video is delivered as a file for Manoj to review. No upload, no Telegram send, unless Manoj explicitly asks.

---

## 14. New video scenario — replace for every generation

**Selected duration:** [10 seconds — one mishap, one twist, one payoff. Hook 0–2 s, build 2–5 s, escalate 5–8 s, payoff 8–10 s.]

**Location:** [Choose one specific vintage location — one street, courtyard, park, or shop front. Describe the buildings, ground, and props in that layout.]

**Mishap:** [Choose one mishap from §9 Batch 1, or invent a new one. One sentence: what goes wrong?]

**Prop:** [Choose one main prop that makes it worse, then saves or betrays him.]

**Twist / payoff:** [One sentence: the opposite of what the viewer expected.]

**Character:** [Stick Man (§3) — white circular face, two curved hair tufts, thin-line black body, white gloves, black oval shoes. Head attached, mouth closed / smile, blink every 3–5 s.]

**Camera:** [Choose the shot order for this video — wide / medium / close-up reaction / lateral tracking / low angle — in an order not used in the previous video.]

**AI prompts:** [Write self-contained prompts for each scene per §15 — character + style lock repeated in every prompt, last approved frame as the next clip's start frame.]

**Voice / sound:** [Same voice. Narration: one setup line + one twist line, or music-led with no narration. SFX Kit cues on every change. −18 LUFS, true peak −1.5 dBFS.]

**Captions:** [Word-by-word from narration, down pill, or none if music-led.]

**CTA:** [Last 3 s only — "Follow for more Stick Man".]

**Disclaimer:** [On screen if a claim / fact is made, otherwise none.]

**Originality check:** [Story, mishap, poses, layout, and shot order differ from all completed Rubber Hose videos in §9. If it resembles one, reject it and pick another.]

---

## 15. AI-ONLY WORKFLOW, PROMPTS, AND DISCLOSURE

### 15a. Workflow — one video at a time

1. **Pick the topic** (Batch 1 in §9, in order, never repeat). Manoj approves the topic.
2. **Script + storyboard:** one sentence per beat — hook (0–2 s), build (2–5 s), escalate (5–8 s), payoff (8–10 s). Include the shot order, the prop, and the twist line. Manoj approves the storyboard.
3. **Write self-contained AI video prompts** — one per scene / clip (usually 2–4 clips for 10 seconds). Every prompt must repeat, in full: Stick Man's character lock (§3), the A7 vintage style and palette (§4), the location and props, the action in that clip, the camera, and the negative list (§12). Never write "same as before" — the tool does not remember.
4. **Low-resolution test first:** generate ONE representative clip at the tool's lowest available resolution. Review it in motion against §3 and §11. If Stick Man drifts, the face changes, or the joke is unclear, fix the prompt and re-generate. Do not generate the rest until the test is approved.
5. **Generate the remaining clips** at the final resolution, reusing the last approved frame as the next clip's start frame for continuity. Keep the total credit budget in mind — longer / higher-resolution clips cost more; re-rolls cost more again.
6. **Edit:** trim, split, and combine the clips to exactly 10 seconds, 9:16, 1080 × 1920. Add captions, narration, SFX, and music in the edit. Review the full cut for continuous, visible character-driven story beats.
7. **Acceptance:** pass every gate in §13 before delivery. No publishing without Manoj's explicit authorisation.

### 15b. AI disclosure and monetization — read every time

- **These ARE AI videos.** Answer YouTube's 'Was AI used?' question **Yes** — AI-generated video, cartoon character Stick Man, not a real person, no altered real footage, no realistic-looking generated scene of a real person. Disclose honestly on YouTube and wherever the platform asks.
- **Follow Facebook and YouTube monetization rules EVERY time** (§0.6): original prompts and scripts only, no reused clips, no mass-produced content, no copyrighted music, no engagement bait, CTA last 3 s only. A prompt does **not** guarantee monetization eligibility — check the Page / channel's current status and current Meta / YouTube rules before publishing.
- **Do NOT claim these are code-rendered, hand-drawn, or filmed.** They are AI-generated animation in the A7 Rubber Hose style, edited with captions, narration, and SFX.
- **Muse's role is limited:** Muse writes the script, storyboard, and AI prompts, and can help with the edit (captions, audio mix, verification). Muse does **not** generate the AI video clips on this machine — AI video generation is NOT available here (403, §0.2). Generate clips in Google Flow or the AI video tool Manoj chooses.

---

*Stick Man Master Prompt v2 — AI only. Style reference: A7 Rubber Hose Animation (vintage street, Stick Man, elastic comedy). Character lock §3 is the law; everything else varies every video. This AI-only rule applies ONLY to the Stick Man series — Manoj's WealthCraft finance Sam Reels stay code-rendered only.*
