# Pipeline Overview

## What this project is

This folder is the dedicated workspace for the faceless YouTube channel **Science, Technology & How the World Works**. Its generator is intended to turn a topic into a researched script package with voice-over narration and scene-by-scene visual instructions.

## The process

1. Choose a topic manually or discover candidate topics.
2. Research the topic and retrieve credible source pages.
3. Build a research summary and a claim/evidence ledger.
4. Write the narration in the selected language.
5. Divide the narration into scenes with visual beats, visual strategies, timings and source/claim references.
6. Validate the source and scene data.
7. Produce a reviewable episode package under `youtube-science-channel/output/`.
8. A human checks the sources, narration and visuals before production.

## Where narration and scenes are

A successful full generation creates an episode folder:

`youtube-science-channel/output/YYYY-MM-DD/topic-slug/`

The key files are:

- **`script.md`** — the complete readable voice-over. This is where you read or record the narration.
- **`scenes.json`** — structured scene-by-scene breakdown. Each scene contains its narration, visual beat, visual strategy, duration, claim IDs and citation IDs.
- **`render-ready-scenes.json`** — scene data formatted for a later renderer. It is not a rendered video.
- **`visual-production-plan.md`** — human-readable visual instructions.
- **`ai-visual-prompts.md`** — prompts for AI visuals.
- **`stock-search-prompts.md`** — search terms for stock footage/images.
- **`calculation-animations.md`** — animation/diagram instructions.
- **`research-notes.md`, `claim-evidence-ledger.md`, `sources-and-references.md`** — research and evidence.
- **`human-review.md`** — mandatory human approval checklist.

See [README.md](README.md) for the full file-by-file map.

## What is currently in the repository

At the time of this documentation update, there is **no generated episode folder and no actual narration or scene breakdown saved in this project yet**. The repository contains the generator source, schemas, tests, documentation and a blank template. These are the tools and instructions used to create the episode, not the episode itself.

A dry run only creates topic-candidate information. It does not create `script.md` or `scenes.json`.

## Important workflow separation

The generator copy in `youtube-science-channel/scripts/original_script_studio.py` writes to this folder's `output/`. But the existing workflow `.github/workflows/science-original-script-studio.yml` was restored to the older `science-channel/` project and invokes `science-channel/scripts/original_script_studio.py`, looking for output in `science-channel/original-scripts/`.

So the existing Actions workflow does **not** currently run this new folder's generator. A separate workflow must be created for this project before automated runs can populate this output directory. The older workflow and `science-channel/` files are intentionally left alone.

## Not included in this pipeline

This script generator does not make a finished voice-over, animate scenes, edit a video, export an MP4 or publish to YouTube. These require later production tools and a separate approved workflow.

## Human review

AI-generated research, narration and review are drafts. Check every important claim against the original sources, verify figures and caveats, inspect all visual assets and licences, and complete `human-review.md` before recording or publishing.
