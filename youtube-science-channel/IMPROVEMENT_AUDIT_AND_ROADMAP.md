# YouTube Science Channel — Implementation Audit

Last reviewed: 2026-12-03

This audit reflects the dedicated generator and workflow under `youtube-science-channel/`. It distinguishes implemented checks from live-service and renderer integration that still require independent verification.

## Current implementation status

| Area | Status | Evidence / boundary |
|---|---|---|
| Selected narration language | Implemented | `SCRIPT_LANGUAGE` is passed into narration generation, duration revision and adversarial quality review; saved in `episode.json`. |
| Language-aware AI review | Implemented | Review prompt explicitly names the selected language and checks language consistency, grammar, idiom and terminology. |
| Source and scene JSON Schema | Implemented | `schemas/sources.schema.json` and `schemas/scenes.schema.json` are validated by the generator. |
| Render-ready export schema | Implemented | `schemas/render-ready-scenes.schema.json` validates the emitted renderer hand-off shape. This is not proof of compatibility with a specific renderer. |
| Claim-to-scene coverage | Implemented as structural validation | Every ledger claim must be used by at least one scene; claims and scene citations must point to known source IDs. Human semantic verification is still mandatory. |
| Source retrieval | Implemented | Grounding URLs are fetched with redirects; unusable pages are filtered. Reachability does not prove credibility or claim support. |
| Duration and scene gates | Implemented | Spoken word count is checked against target duration, with one controlled revision; scenes must be 6–60 and pass schema/cross-reference checks. |
| Failure reporting | Implemented | Run-level JSON failure report is written. If an episode metadata file already exists, it is also marked failed with stage and error details. |
| Topic discovery | Implemented | Recent topic history, candidate scoring, duplicate filtering, runner-up notes and dry-run mode are present. Similarity filtering is not semantic proof. |
| Dedicated GitHub Actions workflow | Implemented | `.github/workflows/science-original-script-studio.yml` runs the generator in this folder, tests first, supports manual topic or discovery, and commits only successful episode output. |
| Human approval | Implemented as a required manual gate | Generated packages remain pending and `human_verified: false`; AI review cannot approve an episode. |
| Video rendering / publishing | Not implemented in this project | The generator writes a render-ready JSON export, not an MP4. No rendering or YouTube publishing is triggered. |

## Remaining verification

1. Run the GitHub Actions workflow with a manual topic and inspect the complete package, source retrieval and review output.
2. Run topic-discovery dry run and verify it does not create or commit an episode.
3. Run one blank-topic full generation when API quota permits.
4. If a renderer is later selected for this project, add a non-rendering adapter test against that renderer's actual input contract before claiming compatibility.
5. Keep rendering and publishing behind a separate explicit human approval gate.

## Project boundaries

- Generator, schemas, prompt, documentation and episode outputs belong under `youtube-science-channel/`.
- The dedicated Actions workflow belongs under `.github/workflows/science-original-script-studio.yml`.
- The existing `science-channel/` project, its renderer and its own workflow remain independent and must not be redirected or modified by this channel.
- ChatGPT, Claude and Meta AI fallback guides remain excluded as previously requested.
