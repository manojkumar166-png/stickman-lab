# Social video originality and rights policy

Target platforms: Facebook, Instagram and X. TikTok is not a current priority.

## Non-negotiable production rules
- Write a new episode-specific story, narration and caption. Do not copy, translate, lightly rewrite or imitate another creator's script.
- Use the approved original recurring character. Preserve the approved design; do not use third-party characters, logos or artist-name imitation prompts.
- Generate original scene artwork or use assets with documented commercial licences.
- Use original narration or a voice/service whose applicable terms expressly permit the intended commercial use.
- Export narration plus sound effects only. Background music is prohibited in the generated master video.
- Use SFX only when each exact sound file has documented commercial-use permission for Facebook, Instagram and X. Keep an asset licence record.
- Add music separately inside Facebook or Instagram at publishing time, using only tracks permitted for the account type, territory and intended use.
- Do not include copied clips, watermarks, third-party logos or unlicensed footage/artwork.
- Fact-check claims and captions. Do not fabricate statistics, endorsements or outcomes.
- Never buy, automate or deceptively manipulate likes, follows, comments or views.
- Retain source scripts, prompts, generated assets, final exports, provider terms and dated licence evidence.

## Publication hold
The workflow's content-safety report is a pre-publication checklist, not a legal opinion or platform approval. Its default status is REVIEW_REQUIRED and publication_authorized=false. A human must complete the review and asset register before uploading publicly. AI generation alone does not establish commercial-use rights or monetisation eligibility.

## Current pipeline limitations
The current image pipeline generates scene stills using Cloudflare Workers AI. Narration is generated using Microsoft Edge TTS via edge-tts. The FFmpeg renderer accepts an optional per-run SFX manifest at output/sfx-<run_key>/manifest.json and mixes only those SFX with narration. It has no background-music input. If no SFX manifest is supplied, the output contains narration only. The renderer does not yet enforce the approved character master-reference image. Verify commercial rights for every SFX and service before publication.
