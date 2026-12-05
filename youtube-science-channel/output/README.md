# Generated episode output

This directory is the destination for completed episode packages created by the generator in `../scripts/original_script_studio.py`.

No episode has been generated here yet. Once a **full** generation succeeds, the expected structure is:

```text
output/
├── YYYY-MM-DD-topic-slug/
│   ├── script.md                    # COMPLETE VOICE-OVER NARRATION
│   ├── scenes.json                  # SCENE-BY-SCENE BREAKDOWN
│   ├── render-ready-scenes.json     # Structured scene data for a future renderer
│   ├── visual-production-plan.md   # What appears on screen
│   ├── ai-visual-prompts.md         # AI visual prompts
│   ├── stock-search-prompts.md      # Stock visual search phrases
│   ├── calculation-animations.md    # Diagrams/animation directions
│   ├── research-notes.md
│   ├── claim-evidence-ledger.md
│   ├── sources.json
│   ├── sources-and-references.md
│   ├── quality-review.md
│   ├── human-review.md
│   ├── pronunciation-guide.json
│   ├── editorial-alternatives.md
│   └── episode.json
├── topics-used.json
└── _failures/
    └── RUN_ID.json
```

**Start with `script.md` to read the narrator's exact words. Open `scenes.json` to inspect each scene's narration, visuals and duration.**

A dry run creates only topic-candidate output, not a full episode. The existing older-project Actions workflow does not currently invoke this folder's generator; a separate workflow is still required.
