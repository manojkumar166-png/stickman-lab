# Original Script Studio

This is a separate, manual workflow for the channel niche **Science, Technology & How the World Works**.

## Run it

1. Open the repository Actions tab.
2. Choose **Science — Original Script Studio**.
3. Click **Run workflow** on the main branch.
4. Enter one topic or question.
5. Choose a preferred duration, or leave it as Topic-dependent.
6. Wait for the run to research the topic and create the package.

The workflow requires the repository Actions secret `GEMINI_API_KEY`. It uses the configured repository variable `SCIENCE_GEMINI_MODEL`, or defaults to `gemini-3.5-flash-lite`. The research stage uses Gemini Google Search grounding and then attempts to retrieve the returned source pages over HTTPS.

## Output

Each run creates a new folder under:

```text
science-channel/original-scripts/YYYY-MM-DD/topic-slug/
```

The package contains:

- `script.md` — original narration draft with claim references.
- `research-notes.md` — research summary, open questions and story outline.
- `claim-evidence-ledger.md` — factual claims mapped to retrieved source IDs.
- `sources-and-references.md` and `sources.json` — source titles, direct URLs and retrieval details.
- `scenes.json` — variable-length scene breakdown and per-scene visual plan.
- `visual-production-plan.md` — stock/AI/archival/animation decisions.
- `stock-search-prompts.md` — stock video and image search phrases.
- `ai-visual-prompts.md` — AI image/video prompts.
- `calculation-animations.md` — custom animation and calculation guidance.
- `quality-review.md` — automated adversarial review.
- `human-review.md` — mandatory human verification checklist.

## Accuracy and approval rules

The workflow does not impose 48 scenes. Gemini chooses the scene count based on the topic and narrative.

The research stage obtains candidate URLs from Google Search grounding, retrieves source pages, and only then asks the model to build a claim ledger from the retrieved page text. Claim and scene source IDs are validated against the retrieved-source list. If too few sources can be retrieved, the workflow stops rather than writing an unsourced script.

This is an evidence-assisted process, not a guarantee that every source is authoritative or that every claim is correct. A successful HTTP retrieval does not prove that a source supports a claim. **Every package remains marked as awaiting human fact-check; AI never marks it human-approved.** Open the original sources, check the evidence, calculations, uncertainty, quotations and licensing, then edit and approve the script yourself.

The original daily planner, fixed 48-scene pipeline, Telegram image intake and renderer are not changed by this workflow.

The research search step requires a Gemini model/API configuration that supports Google Search grounding. If grounding is unavailable or too few source pages can be retrieved, the run intentionally fails instead of generating a source-free script.
