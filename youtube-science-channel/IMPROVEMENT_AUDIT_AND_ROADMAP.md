# Script Studio Improvement Audit and Roadmap

Last reviewed: 2026-12-02

This document compares the proposed improvement list with the current repository implementation. It distinguishes implemented safeguards from items that are only partially implemented or still require work. A feature is not considered end-to-end verified merely because code or a mocked test exists.

## 1. Known gaps

| Improvement | Current status | Notes |
|---|---|---|
| Pass selected language into generation | Implemented in code | `SCRIPT_LANGUAGE` is passed to narration generation and the one-time duration revision. |
| Pass language into AI review | Partially implemented | The review receives the generated episode, but the review prompt does not explicitly state the selected language as a separate instruction. |
| Record language in `episode.json` | Implemented | The selected language is saved as `language`. |
| Blank-topic and manual-topic end-to-end tests | Mocked tests implemented | Unit tests mock Gemini and source retrieval. They do not prove live Google Search grounding, Gemini quota availability, or live website retrieval. |
| Parse/check episode and scenes JSON | Partially implemented | The generator serializes JSON and validates scene structures in Python. A separate formal JSON Schema validation stage is not yet configured. |

## 2. Automated validation gates

| Improvement | Current status | Notes |
|---|---|---|
| Formal JSON Schema files for scenes and sources | Not implemented | Current checks are Python validation functions, not JSON Schema documents. |
| Required scene narration, visual and duration | Implemented in Python | Each scene must include narration, visual beat, visual strategy and positive duration. |
| Claim-to-ledger references | Partially implemented | Scene claim IDs must refer to ledger claim IDs; each ledger claim must refer to retrieved source IDs. This does not semantically prove every sentence in the script is supported. Human verification remains essential. |
| Source URL availability | Implemented with a GET retrieval | Grounding URLs are fetched with redirects enabled; only usable HTML pages with sufficient extracted text are retained. This is stronger than a HEAD-only check, but a reachable page is not proof of source quality or claim support. |
| Duration/word-count gate | Implemented | Uses a 135–165 words-per-minute tolerance for the selected duration and requests one revision before failing if still outside the range. Topic-dependent duration uses the model's proposed target. |

## 3. Topic discovery

| Improvement | Current status | Notes |
|---|---|---|
| Avoid recently used topics | Implemented | The last 30 entries in `output/topics-used.json` are included in discovery. Exact normalized repeats are filtered; semantic similarity is not guaranteed. |
| Five candidates with rationale and scores | Implemented | Gemini is asked for novelty, visual potential, source availability and evergreen scores. |
| Select highest-ranked candidate | Implemented | Candidate scores are combined and the top candidate is selected. |
| Save runners-up | Implemented | Candidate details are saved in `topic-candidates.md`. |
| Filter high copyright-footage risk | Implemented | Candidates marked high risk are filtered. This is a model assessment, not legal clearance. |
| Filter sensitive topics | Partially implemented | Discovery asks for careful, non-graphic treatment rather than excluding all sensitive subjects. Human editorial review is required. |

## 4. Video-pipeline connection

| Improvement | Current status | Notes |
|---|---|---|
| Adapt scenes to the existing renderer | Partially implemented | The generator writes `render-ready-scenes.json` with title, narration, background, action and visual fields. The exact compatibility with the separate renderer has not been confirmed by an integration test. |
| Optional `produce_video: true` input | Not implemented | The workflow currently creates script packages only. |
| Human approval as a render gate | Not implemented | `human-review.md` starts pending, but no automated render job checks a human approval flag. Do not treat the AI review as approval. |

No video rendering, voice-over generation, editing or YouTube publishing is triggered by this workflow.

## 5. Reliability and cost

| Improvement | Current status | Notes |
|---|---|---|
| Gemini retry/backoff | Implemented | Retries selected 429/5xx and network failures with capped exponential backoff and Retry-After support; likely exhausted quota is reported clearly. |
| Failure status | Partially implemented | A separate JSON failure report records `status: failed`, run ID, stage and error under `output/_failures/`. It does not update a partially created episode's `episode.json`. |
| Commit only after successful generation | Implemented in workflow flow | The commit step runs only after earlier steps succeed and skips dry runs. |
| Prevent workflow push loops | Implemented by commit message | The generated commit uses `[skip ci]`; a separate `paths-ignore` rule is not currently configured. |
| Secret protection | Configured by workflow environment | The API key is supplied through the Actions secret environment and is not intentionally printed. Avoid enabling shell tracing or printing request headers. |

## 6. Script quality

| Improvement | Current status | Notes |
|---|---|---|
| Alternative hooks and titles | Implemented | Saved in `editorial-alternatives.md`. |
| Long-sentence/TTS review | Partially implemented | Sentences over 25 words are flagged and the AI review is asked to assess jargon and stacked clauses. No automatic jargon detector rewrites the narration. |
| Pronunciation guide | Implemented | Saved as `pronunciation-guide.json`. |
| Consistent visual style prefix | Implemented | The generated style prefix is applied to AI image/video prompts when supplied. |

## 7. Workflow usability

| Improvement | Current status | Notes |
|---|---|---|
| Configurable artifact retention | Implemented | Input accepts 1–90 days; default is 14. |
| Actions job summary | Implemented | Summary includes title, topic, language, narration word count, scene/source/claim counts and review assessment when an episode exists. |
| Topic-discovery dry run | Implemented | Dry run produces topic candidates without full research/script generation and does not commit an episode package. |
| Live workflow verification | Outstanding | A successful blank-topic run and manual-topic run still need to be launched and inspected in GitHub Actions. |

## Recommended next implementation order

1. Add formal JSON Schema files and validate both `sources.json` and `scenes.json` against them.
2. Make the AI review prompt explicitly require review in the selected narration language.
3. Strengthen claim coverage checks and produce a machine-readable list of claims used by each scene. Keep human source inspection mandatory.
4. Write a failure status into a partially created episode's `episode.json` when that file exists, while retaining the run-level failure report.
5. Confirm `render-ready-scenes.json` against the renderer's actual input contract with a non-rendering integration test.
6. Only then consider an optional render workflow, with a separate explicit human approval mechanism. Do not let AI quality review authorize rendering.
7. Run one real manual-topic workflow and one real blank-topic workflow; inspect JSON, source URLs, review output, artifact and commit behaviour.

## Project location and boundaries

Project documentation and generated outputs belong under `youtube-science-channel/`. The GitHub Actions workflow definition must remain under `.github/workflows/`. The current generator and tests remain in `science-channel/scripts/` for compatibility with the existing repository. The ChatGPT, Claude and Meta AI fallback guides remain intentionally excluded as requested.
