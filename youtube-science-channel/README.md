# YouTube Science Channel — Start Here

This is the dedicated workspace for the **Science, Technology & How the World Works** faceless YouTube channel.

## Important: what is here right now?

**There is not yet a generated episode in this folder.** The files currently here are the script generator, its tests, schemas, instructions and a blank script template. The actual narration and scene breakdown appear only after the dedicated generator is run successfully with a topic and a working Gemini API key.

Do not mistake the template or generator code for a finished narration.

## Folder map — where everything belongs

| Folder / file | What it contains | Is it a finished episode? |
|---|---|---|
| `scripts/original_script_studio.py` | Python program that researches a topic and generates the episode package | No — it creates the episode |
| `scripts/test_original_script_studio.py` | Automated tests for the generator | No |
| `schemas/scenes.schema.json` | Required structure/fields for scene data | No |
| `schemas/sources.schema.json` | Required structure/fields for source data | No |
| `templates/script-template.md` | Empty example layout for a human-written episode | No |
| `output/` | Destination for generated episodes (created when the generator runs) | Yes — generated files go here |
| `MANUAL_AI_SCRIPT_MASTER_PROMPT.md` | Prompt for manually preparing a complete script package | No |
| `RESEARCH_GUIDELINES.md` | Research and fact-check standards | No |
| `WORKFLOW_GUIDE.md` | How to run the generator and understand its files | No |
| `PIPELINE_OVERVIEW.md` | Step-by-step explanation of the process | No |
| `IMPROVEMENT_AUDIT_AND_ROADMAP.md` | Implementation audit and remaining work | No |

## Inside a generated episode: where is the narration and where are the scenes?

After a successful run, an episode should be saved at:

`youtube-science-channel/output/YYYY-MM-DD/topic-slug/`

Open these files first:

| File | What you will find |
|---|---|
| **`script.md`** | The readable, complete voice-over narration, divided into scenes/sections |
| **`scenes.json`** | Structured scene-by-scene data: narration, visual beat, visual strategy, duration, claim links and citations |
| **`render-ready-scenes.json`** | Scene data arranged for a later video-rendering step; it is not an MP4 |
| **`visual-production-plan.md`** | What should appear on screen for each part of the narration |
| **`ai-visual-prompts.md`** | Prompts for generating visuals |
| **`stock-search-prompts.md`** | Search phrases for finding stock visuals |
| **`calculation-animations.md`** | Ideas/instructions for diagrams and numerical animations |
| **`research-notes.md`** | Research summary, story outline and open questions |
| **`sources-and-references.md` / `sources.json`** | Source names, URLs and retrieved-source metadata |
| **`claim-evidence-ledger.md`** | Each important factual claim mapped to its evidence and source IDs |
| **`quality-review.md`** | Automated review notes; advisory, not approval |
| **`human-review.md`** | Checklist for your own fact-check and production approval |
| **`pronunciation-guide.json`** | Names and technical terms that may need pronunciation guidance |
| **`editorial-alternatives.md`** | Alternative titles and opening hooks |
| **`episode.json`** | Episode metadata, language, duration, counts and review status |

A dry run creates topic-candidate output only. It does **not** create narration or scenes.

## Current automation status — important

The generator copy in `youtube-science-channel/scripts/` is configured to write to `youtube-science-channel/output/`. However, the existing workflow at `.github/workflows/science-original-script-studio.yml` was deliberately restored to the older `science-channel/` project and runs `science-channel/scripts/original_script_studio.py`. It searches for output under `science-channel/original-scripts/`.

**Therefore, the existing Actions workflow does not currently run this folder's generator and does not currently populate this folder's `output/`.** The two projects are kept separate. A dedicated workflow for this folder still needs to be added before it can be run from the Actions tab without affecting the older process.

Do not change the existing `science-channel/` generator or workflow as part of this project.

## How to use this folder

1. Read [WORKFLOW_GUIDE.md](WORKFLOW_GUIDE.md).
2. Use [MANUAL_AI_SCRIPT_MASTER_PROMPT.md](MANUAL_AI_SCRIPT_MASTER_PROMPT.md) if preparing a package manually.
3. For an automated run, first add a separate workflow that calls this folder's generator. Keep that workflow YAML under `.github/workflows/` (GitHub requirement).
4. After a successful run, open `output/`, then open `script.md` for narration and `scenes.json` for scene data.
5. Verify the original sources and complete `human-review.md` before recording or publishing.

## What this project does not do yet

The generator prepares a research and script package. It does not itself create a finished voice recording, animate the stickman scenes, edit a timeline, export an MP4 or publish to YouTube. Those are separate production stages.

## Project boundaries

All documentation, prompts, templates, schemas, generator copy, and generated episode files for this project belong under `youtube-science-channel/`. The GitHub Actions YAML must live under `.github/workflows/`. The older `science-channel/` project is separate and must remain untouched.

The ChatGPT fallback, Claude fallback and Meta AI fallback/limitations guides are intentionally excluded.


## Full project folder structure

The workspace now also includes the familiar production folders for character references, Colab tools, date-organized daily episodes, topic history, reviewed original scripts and optional Telegram uploads. See [STRUCTURE_GUIDE.md](STRUCTURE_GUIDE.md) for the complete folder map and what belongs in each location. These are clean folders for this project; old episode content and settings were not copied.
