# Workflow Guide — Science Original Script Studio

## Purpose

The **Science — Original Script Studio** GitHub Actions workflow researches a topic and creates an original, source-linked script package for the faceless channel **Science, Technology & How the World Works**.

The workflow file must remain at `.github/workflows/science-original-script-studio.yml` so GitHub Actions can discover it. Its generated project files are directed to `youtube-science-channel/output/`.

## Run the workflow

1. Open the repository's **Actions** tab.
2. Select **Science — Original Script Studio**.
3. Choose **Run workflow**.
4. Enter a topic, or leave it blank to let the workflow discover and rank topic candidates.
5. Choose the target duration and narration language.
6. Set **Dry run** to true to discover/rank topics without generating a full episode.
7. Choose artifact retention (1–90 days) and start the run.
8. Open the run to inspect its summary, logs, and downloadable artifact.

## Inputs

| Input | Purpose |
|---|---|
| Topic | Optional manual topic; blank enables topic discovery |
| Target duration | Topic-dependent, 5–8, 8–12, or 12–18 minutes |
| Language | Narration/review language |
| Dry run | Topic discovery only; no full script |
| Artifact retention | Retention period for uploaded Actions artifacts |

## Required repository configuration

- Add `GEMINI_API_KEY` as a repository Actions secret.
- Optionally set the `SCIENCE_GEMINI_MODEL` Actions variable to select the Gemini model. Otherwise the workflow uses its configured default.
- Do not place API keys in source files, prompts, commits, or workflow inputs.

## Where files go

Generated packages are written beneath:

`youtube-science-channel/output/YYYY-MM-DD/topic-slug/`

The workflow also maintains `youtube-science-channel/output/topics-used.json` to reduce repeated topic selection. Failure diagnostics are written to `youtube-science-channel/output/_failures/`.

A normal episode package can include:
- `script.md` and `episode.json`
- `research-notes.md`, `sources-and-references.md`, `sources.json`
- `claim-evidence-ledger.md`
- `scenes.json` and `render-ready-scenes.json`
- visual production, stock search, AI visual, and animation prompt files
- `quality-review.md`, `human-review.md`, and `pronunciation-guide.json`
- alternative titles/hooks and topic candidates when generated

Successful non-dry-run packages are committed to the repository by the workflow. Uploaded Actions artifacts are also available from the run for the configured retention period. Dry-run candidate files are uploaded as artifacts; they are not committed as a full episode.

## Review before production

Every package is an AI-assisted draft. Its status is explicitly pending human fact-checking. Open the original sources and verify important claims, numbers, dates, units, context, calculations, and licences before recording or publishing. The automated quality review is advisory and is not approval.

## Troubleshooting

- **Missing API key:** confirm `GEMINI_API_KEY` exists as an Actions secret.
- **HTTP 429/quota:** check the Google AI Studio project, model quota, billing, and usage limits; wait for quota reset or use the manual prompt in `MANUAL_AI_SCRIPT_MASTER_PROMPT.md`.
- **Repeated transient errors:** inspect the run logs and the failure report under `output/_failures/`.
- **No output package:** inspect the first failed workflow step; the package-discovery step expects exactly one newly created episode or dry-run candidate file.
- **Test/syntax failure:** the workflow runs Python compilation and unit tests before generation.

## Project separation

Do not move or merge these generated files into `science-channel/`. That folder and the generator source/tests are retained in their existing locations because another process may depend on them. Keep this project's documentation, templates, and generated assets under `youtube-science-channel/`.
