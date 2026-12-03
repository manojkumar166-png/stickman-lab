# Canonical character reference

The approved visual reference is the user-supplied image titled **Whimsical Boy Character Storybook Sheet**.

## Permanent character identity

- Small, charming, human-like storybook boy with a large round youthful head.
- Warm pale skin; large simple dark expressive eyes; tiny nose and subtle mouth.
- Abundant messy/fluffy dark-brown tousled hair with loose curls and tufts.
- Loose cream/beige long-sleeved oversized top.
- **Vivid warm red scarf wrapped at the neck with two flowing ends. This is a permanent signature feature.**
- Slim very dark brown/charcoal trousers.
- Simple understated dark shoes.
- Small expressive storybook proportions and a warm, painterly, cinematic illustrated finish.

## Continuity rules

1. Keep the same face, eye style, hair silhouette and color, skin tone, scarf shape and red color, clothing colors, body proportions, and overall silhouette in every image and video clip.
2. Never remove, hide, or recolor the red scarf.
3. Never add hats, glasses, or other accessories; no costume changes.
4. Change only pose, expression, gesture, action, camera framing, and environment.
5. Use the supplied character sheet as the visual authority. Do not imitate its individual story panels or copy another creator's artwork.
6. Generated video must remain silent: no speech, narration, music, or generated sound. Add only separately approved, commercially licensed sound effects if supplied.

## Reference-image integration status

The prompt-level character rules are included in `scripts/generate_story.py`, `scripts/make_art.py`, and `scripts/generate_video.py`.

**Important:** The original uploaded WebP image itself has not yet been committed as a binary asset in this repository. Until that file is added and explicitly passed to Cloudflare's image/video generation calls as a reference input, continuity is prompt-guided rather than image-reference-locked. The reference image should be added as `character/character-reference.webp` and wired into the image-generation request before claiming exact visual matching.
