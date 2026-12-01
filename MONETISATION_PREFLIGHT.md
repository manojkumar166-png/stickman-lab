# Monetisation-risk preflight

The generation workflow runs a deterministic preflight before topic-history updates and Telegram delivery.

## What it checks
- Story structure and minimum narration/visual-description completeness.
- Episode-specific unique angle, learning objective, and audience takeaway.
- Each scene has an explicit teaching method and a concrete example/demonstration.
- Variety of teaching methods and examples across the episode.
- Near-duplicate scene descriptions within the current episode.
- Complete narration similarity against up to 20 recent completed story checkpoints (not just topic/title similarity).
- Presence of structured factual-claim source references when the story schema supplies them.
- Existence and minimum size of the final rendered MP4.

The check writes `output/monetization-preflight-<run-key>.json` and `output/rights-manifest-<run-key>.json`. Objective structural and severe similarity failures stop the workflow. Warnings are preserved in the report.

## Asset rights and provenance
The rights manifest records provider/asset provenance but intentionally marks rights as `UNVERIFIED`. AI-generated assets are not automatically cleared for commercial use. Verify current terms for your account, model, region, and commercial use; save dated evidence and the applicable licence/terms reference for each asset provider. The current renderer declares no music/SFX track; if one is added later, update the manifest and record its source/licence. Verify voice/TTS commercial-use terms separately.

## Factual accuracy
The generator requests source URLs for checkable factual claims. These URLs are model-supplied references, not independently verified evidence. Open the sources, confirm that they support the exact claim, prefer primary/authoritative sources, and correct or remove unsupported claims before publishing.

## Final editorial checklist (not an automatic approval gate)
Before uploading, review the complete video with sound:
- Confirm narration is intelligible, natural, and not repetitive; confirm music/SFX are licensed.
- Check factual claims against their cited sources.
- Confirm scenes actually illustrate the narration and provide meaningful visual variety rather than a slideshow of interchangeable images.
- Check subtitle accuracy, timing, readability, and contrast.
- Write an accurate, non-misleading title and description; use a thumbnail that represents the actual video.
- Confirm the episode has a distinct explanation, examples, pacing, and viewer takeaway compared with the channel's other uploads.

## Channel-level originality
The generator retains a common animated visual identity, which is fine as branding, but repeated scripts, identical episode structures, and mass-produced low-value output remain risks. Vary the substance, not merely the topic, character pose, or wording. Compare each upload with the channel's existing catalogue.

## Important limitations
This is not an automated YouTube policy decision, copyright clearance, scientific fact-check, audio review, metadata review, or channel-level YPP review. Similarity thresholds are heuristic and can produce false positives/negatives. It cannot guarantee monetisation or future policy compliance. Review warnings and verify rights and claims independently.
