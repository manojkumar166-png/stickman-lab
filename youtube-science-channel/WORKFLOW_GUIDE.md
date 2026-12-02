# Workflow Guide — Science Original Script Studio

## Improvement status\n\nFor a feature-by-feature assessment of the proposed upgrades, including what is already implemented and what remains, see [IMPROVEMENT_AUDIT_AND_ROADMAP.md](IMPROVEMENT_AUDIT_AND_ROADMAP.md).\n\n## What this workflow is

**Science — Original Script Studio** is a manually triggered, Gemini-powered research and documentary-script pipeline for **Science, Technology & How the World Works**. It prepares an AI-assisted, source-linked script package; it is not a scheduled daily job and does not produce a finished video.

The workflow definition stays at `.github/workflows/science-original-script-studio.yml` for GitHub Actions. Generator and test source files currently remain in `science-channel/scripts/`; generated project outputs are directed to `youtube-science-channel/output/`.

## What happens during a run

1. You manually start the workflow from GitHub Actions.
2. You enter a topic or leave the topic field blank.
   - **Blank topic:** Gemini uses Google Search grounding to suggest up to five timely topic candidates in the channel niche. The generator checks recent topic history to avoid exact repeats, filters candidates marked high copyright-footage risk, scores candidates for novelty, visual potential, source availability, and evergreen value, then selects the highest-scoring candidate.
   - **Manual topic:** the supplied topic is used instead of automatic topic discovery.
3. Gemini researches the selected topic using Google Search grounding. The generator builds research notes, a story outline, source references, and a claim-evidence ledger.
4. Gemini writes the documentary narration and scene plan using the editorial instructions, duration target, and language input.
5. The generator validates source metadata, claim references, scene structure, and duration. If the narration falls outside the requested duration range, it requests one revision.
6. Gemini performs an advisory quality review for evidence support, missing qualifications, sensitive wording, YouTube/advertiser-suitability risks, and natural narration.
7. The package is written beneath `youtube-science-channel/output/`.
8. For a normal run, the workflow commits the episode package and topic history to `main`, and uploads the package as a GitHub Actions artifact.

Candidate scores are model-generated editorial assessments, **not measured search volume, view forecasts, or proof that a topic is trending**.

## How to run it

1. Open the repository's **Actions** tab.
2. Select **Science — Original Script Studio**.
3. Click **Run workflow**.
4. Leave **Topic** blank for automatic discovery, or enter your own idea.
5. Select the target duration and narration language.
6. Choose whether **Dry run** is enabled.
7. Set artifact retention and start the run.
8. Open the run to inspect the summary, logs, and downloadable artifact.

[Open Science — Original Script Studio in GitHub Actions](https://github.com/manojkumar166-png/stickman-lab/actions/workflows/science-original-script-studio.yml).

## Workflow inputs

| Input | Default | What it does |
|---|---|---|
| Topic | Blank | Blank invokes automatic topic discovery; a supplied topic bypasses discovery |
| Target duration | Topic-dependent | Topic-dependent, 5–8, 8–12, or 12–18 minutes |
| Language | English | Passed into narration-generation and duration-revision prompts |
| Dry run | false | Discovers/ranks topic candidates only; no topic research or full script |
| Artifact retention | 14 days | Must be an integer from 1 to 90 days |

### Language selector note

The generator reads the workflow's `SCRIPT_LANGUAGE` input and inserts it into the narration-generation and duration-revision prompts. English is the default; the selector is **not hardcoded to English** in the current generator. However, language quality and end-to-end behaviour have not yet been confirmed by a live run. Review the output carefully.

## Required repository configuration

- Add `GEMINI_API_KEY` as a repository Actions secret.
- Optionally set the `SCIENCE_GEMINI_MODEL` Actions variable. If unset, the workflow defaults to `gemini-3.5-flash-lite`.
- Never put API keys in source files, prompts, commits, or workflow inputs.

## Where generated files are saved

All generated project output is directed to:

`youtube-science-channel/output/`

A normal episode package is saved in:

`youtube-science-channel/output/YYYY-MM-DD/topic-slug/`

The generator also maintains:
- `output/topics-used.json` — recent topic history used to reduce repeat selection.
- `output/_failures/RUN_ID.json` — diagnostic details when generation fails.

**Important:** Older descriptions may refer to `science-channel/original-scripts/`. That is not the current output destination. The workflow and generator have been configured to use `youtube-science-channel/output/` so generated files stay in this dedicated project folder.

## Files in a normal episode package

The generator currently creates files including:

- `episode.json` — topic, title, topic-selection metadata, duration, language, counts, model, and human-verification status.
- `research-notes.md` — research summary, open questions, and story outline.
- `sources.json` and `sources-and-references.md` — retrieved source metadata and URLs.
- `claim-evidence-ledger.md` — claims mapped to evidence and source IDs.
- `script.md` — documentary narration organised by scene.
- `scenes.json` and `render-ready-scenes.json` — scene and render-oriented data.
- `visual-production-plan.md`, `stock-search-prompts.md`, `ai-visual-prompts.md`, and `calculation-animations.md` — visual production guidance.
- `quality-review.md` — advisory AI review, issues, missing evidence, sensitive-content flags, and narration notes.
- `human-review.md` — mandatory human fact-check and production checklist; starts pending.
- `pronunciation-guide.json` — pronunciation guidance for narration/TTS.
- `editorial-alternatives.md` — alternative titles and hooks.
- `README.md` — package contents and review status.
- `topic-candidates.md` — included when topic candidates were generated.

Exact files vary by run path; a dry run creates candidate output rather than a full episode.

## Commits and artifacts

- A successful **normal episode run** commits the new episode package and updated `topics-used.json` to `main`.
- The package is also uploaded as an Actions artifact.
- Artifact retention defaults to **14 days** and is configurable from 1 to 90 days.
- A **dry run** uploads topic-candidate output as an artifact; it does not commit a full episode.
- A failed run may upload a failure-status JSON report if the report was successfully written.

To download an artifact, open the workflow run page and use its **Artifacts** section.

## What the workflow does not do

- It does not create, render, or export a finished video or MP4.
- It does not generate a final voice-over, edit footage, add music, or assemble a timeline.
- It does not automatically publish to YouTube.
- It does not guarantee YouTube approval, monetization, advertiser suitability, copyright clearance, or factual accuracy.
- It does not replace human research or fact-checking.

## Human review is mandatory

Every generated package is a draft. The code marks it as awaiting human fact-checking and sets `human_verified` to false. Gemini's quality review is advisory, not approval.

Before recording or publishing:
- Open original sources and verify that they directly support the claims.
- Check numbers, dates, units, calculations, context, and scientific uncertainty.
- Review sensitive-content flags and narration quality.
- Check image, footage, music, and other asset licences and attribution requirements.
- Complete `human-review.md` and approve the final script yourself.

## Troubleshooting

- **Missing API key:** confirm `GEMINI_API_KEY` exists as an Actions secret.
- **HTTP 429/quota:** check the Google AI Studio project, model quota, billing, and usage limits. Retries cannot bypass exhausted quota. Use `MANUAL_AI_SCRIPT_MASTER_PROMPT.md` as a manual alternative if needed.
- **Transient server/network errors:** inspect Actions logs; the generator retries selected HTTP and connection failures.
- **No package found:** inspect the first failed workflow step and the failure report under `output/_failures/`.
- **Syntax or test failure:** the workflow runs Python compilation and unit tests before generation.
- **Push conflict/failure:** the workflow safely fetches/rebases and retries the push; inspect logs if all attempts fail.

## Live-run verification status

The repository configuration points generated outputs to this dedicated folder. Automatic topic discovery and full research/script generation still need a successful live GitHub Actions run to confirm end-to-end operation. Treat the workflow as configured but not end-to-end verified until a run completes and its package has been inspected.

## Project separation

Keep this project's documentation, templates, and generated assets under `youtube-science-channel/`. Do not move generated output into `science-channel/original-scripts/`.

The workflow YAML must remain in `.github/workflows/`. Generator and test source files currently remain in `science-channel/scripts/` for compatibility with the existing repository setup; these are source files, not generated project output.
