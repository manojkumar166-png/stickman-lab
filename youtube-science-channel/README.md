# YouTube Science Channel

This is the dedicated top-level workspace for the YouTube Science Channel project.

Keep this project's documentation, prompts, templates, research notes, and generated assets together here. Do not place them in or merge them with other project folders.

## Project scope

Channel niche: **Science, Technology & How the World Works**.

The channel creates original, engaging, evidence-led faceless videos about science, technology, engineering, human biology, space, inventions, and how the world works.

## Folder contents

- `MANUAL_AI_SCRIPT_MASTER_PROMPT.md` — full manual prompt for generating a production-ready script package when the automated Gemini run is unavailable.
- `WORKFLOW_GUIDE.md` — how to run the GitHub Actions script studio, configure it, find outputs, and troubleshoot failures.
- `PIPELINE_OVERVIEW.md` — end-to-end pipeline, topic-selection logic, output delivery, and current verification status.\n- `IMPROVEMENT_AUDIT_AND_ROADMAP.md` — status of each proposed improvement, implemented safeguards, remaining gaps, and recommended next steps.
- `RESEARCH_GUIDELINES.md` — source quality, evidence verification, originality, copyright, and pre-publication fact-checking standards.
- `templates/script-template.md` — reusable structure for a video script, visual plan, claim ledger, sources, and review.
- `output/` — generated episode packages, topic history, dry-run topic candidates, and failure reports.

## Automated workflow outputs

The **Science — Original Script Studio** workflow writes generated files under `youtube-science-channel/output/`.

A normal episode is saved under `output/YYYY-MM-DD/topic-slug/`. Topic history is stored in `output/topics-used.json`; failure diagnostics are stored in `output/_failures/`. See `PIPELINE_OVERVIEW.md` for the end-to-end process and `WORKFLOW_GUIDE.md` for run instructions and the full package contents.

## Current verification status

The workflow and generator are configured to save generated output under this folder. Automatic topic discovery and full script generation still need a successful live GitHub Actions run to confirm end-to-end operation. The language input is passed into narration-generation and duration-revision prompts; English is the default, but language fidelity also needs a live check.

## Project separation

The existing `science-channel/` folder and its generator source/tests remain in their current locations because another process may depend on them. Only this project's generated outputs and project documentation are organized under this folder.

The GitHub Actions workflow definition must remain in `.github/workflows/science-original-script-studio.yml` for GitHub Actions to detect it. The workflow has been configured to write generated project outputs under this dedicated folder.

## Human review is mandatory

Generated scripts and automated quality reviews are drafts, not publication approval. A human must inspect original sources, verify claims and calculations, review visuals and asset licences, and approve the final script before recording or publishing.

## Explicitly out of scope

No separate ChatGPT fallback guide, Claude fallback guide, or Meta AI fallback/limitations guide is being added. Those documentation items are intentionally left out as requested.
