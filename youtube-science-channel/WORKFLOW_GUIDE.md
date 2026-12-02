# Workflow Guide — YouTube Science Channel

## First, understand what is ready and what is not

The project has a generator copy, tests, JSON schemas, research instructions and a blank script template. **There is not yet a generated episode in this folder.** The narration and scene breakdown are created only after a successful full run.

The current existing GitHub Actions workflow is for the older `science-channel/` project. It was intentionally restored and must not be changed for this project. It does not call this folder's generator. A separate workflow under `.github/workflows/` is still needed to automate this project.

## Where the actual narration and scenes will appear

After the dedicated generator runs successfully, open:

`youtube-science-channel/output/YYYY-MM-DD/topic-slug/`

Then:

| Open this file | To see this |
|---|---|
| **`script.md`** | Full voice-over narration, readable and organised into sections/scenes |
| **`scenes.json`** | Every scene's narration, visual beat, visual strategy, duration and evidence links |
| **`render-ready-scenes.json`** | Structured scene data intended for a future renderer |
| **`visual-production-plan.md`** | Plain-language instructions for what viewers should see |
| **`ai-visual-prompts.md`** | AI image/video visual prompts |
| **`stock-search-prompts.md`** | Stock footage/image search phrases |
| **`calculation-animations.md`** | Diagram and calculation animation directions |
| `research-notes.md` | Research summary and story outline |
| `claim-evidence-ledger.md` | Factual claims mapped to source IDs and evidence |
| `sources-and-references.md` and `sources.json` | Research sources and URLs |
| `quality-review.md` | AI review notes; not final approval |
| `human-review.md` | Your fact-check and approval checklist |
| `pronunciation-guide.json` | Names and technical terms for narration |
| `editorial-alternatives.md` | Alternative hooks and titles |
| `episode.json` | Episode metadata and generation status |

**The two most important files are `script.md` (what the narrator says) and `scenes.json` (what happens on screen, scene by scene).**

## Current repository paths

- Generator for this project: `youtube-science-channel/scripts/original_script_studio.py`
- Tests: `youtube-science-channel/scripts/test_original_script_studio.py`
- Scene/source schemas: `youtube-science-channel/schemas/`
- Blank reusable format: `youtube-science-channel/templates/script-template.md`
- Intended generated output: `youtube-science-channel/output/`
- Existing old-project workflow: `.github/workflows/science-original-script-studio.yml`

The generator in this folder is configured to save under its own `output/`. But the existing workflow still runs the old generator in `science-channel/scripts/` and looks for output under `science-channel/original-scripts/`. **Do not use that existing workflow expecting it to populate this folder.**

## What must happen before an automated run

A separate GitHub Actions workflow needs to be added for this project. It should:
1. Install this generator's dependencies, including `requests` and `jsonschema`.
2. Run `youtube-science-channel/scripts/original_script_studio.py`.
3. Locate and upload the package from `youtube-science-channel/output/`.
4. Commit only successful output to the project folder.
5. Leave the existing `science-channel/` workflow and source files unchanged.

The workflow YAML itself must be stored in `.github/workflows/`, because that is where GitHub Actions discovers workflows.

## Manual preparation

If you want to prepare an episode manually while the dedicated workflow is not yet available, open [MANUAL_AI_SCRIPT_MASTER_PROMPT.md](MANUAL_AI_SCRIPT_MASTER_PROMPT.md). It requests a complete package including narration, scene breakdown, research, sources, visual prompts and review notes. Save the completed files under a new episode folder inside `youtube-science-channel/output/`.

The blank template at [templates/script-template.md](templates/script-template.md) is only a structure to fill in; it is not a finished script.

## Topic discovery and dry runs

A dry run creates topic candidates only. It does not perform full research or create the narration and scenes. A full generation requires a topic (or topic discovery), a working `GEMINI_API_KEY`, and successful access to the Gemini API and source websites.

## What this generator does not do

It creates a script/research/visual-planning package. It does not record voice-over, create finished animation, edit footage, export an MP4 or publish to YouTube.

## Human review is mandatory

Before recording or publishing:
- Open the original sources and verify every important claim.
- Check dates, numbers, units, calculations and uncertainty.
- Read the narration aloud and correct awkward phrasing.
- Check each scene's visual direction against the narration.
- Confirm licences/permissions for footage, images, music and other assets.
- Complete `human-review.md` yourself.

AI review is advisory and never counts as human approval.
