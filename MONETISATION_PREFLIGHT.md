# Monetisation-risk preflight

The generation workflow runs a deterministic preflight before topic-history updates and Telegram delivery.

## What it checks
- Story structure and minimum narration/visual-description completeness.
- Near-duplicate scene descriptions within the current episode.
- Complete narration similarity against up to 20 recent completed story checkpoints (not just topic/title similarity).
- Presence of structured factual-claim source references when the story schema supplies them.
- Existence and minimum size of the final rendered MP4.

The check writes `output/monetization-preflight-<run-key>.json` and `output/rights-manifest-<run-key>.json`. Objective structural and severe similarity failures stop the workflow. Warnings are preserved in the report.

## Important limitations
This is not an automated YouTube policy decision, copyright clearance, scientific fact-check, audio review, or channel-level YPP review. Similarity thresholds are heuristic and can produce false positives/negatives. Review every warning and verify factual claims independently.

The rights manifest records provider/asset provenance but intentionally marks rights as `UNVERIFIED`. AI-generated assets are not automatically cleared for commercial use. Check the current terms that apply to your account, model, region, and use, then record the evidence in the manifest. The current renderer declares no music/SFX track; if one is added later, update the manifest and record its source/licence.

## Channel-level originality
The generator still uses a common animated visual style and a still-image scene renderer. Varying titles alone is not enough: each upload needs a genuinely distinct script, explanation, examples, pacing, and meaningful educational value. This tool cannot evaluate that qualitative standard.
