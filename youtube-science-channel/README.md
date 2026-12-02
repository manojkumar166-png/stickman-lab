# YouTube Science Channel

This is the dedicated top-level workspace for the YouTube Science Channel project.

Keep this project's prompts, documentation, research notes, and future project-specific assets here. Do not place them in or merge them with other project folders.

## Contents

- `MANUAL_AI_SCRIPT_MASTER_PROMPT.md` — manual fallback prompt to use when Gemini is busy, rate-limited, or out of quota.

## Important separation note

The existing `science-channel/` folder and its automation are left untouched because they may be used by another process. GitHub Actions workflow definitions must remain under the repository's `.github/workflows/` directory to be detected by GitHub Actions. Any future workflow integration should be added as a separate workflow with its own files and should not alter existing workflows without approval.

## Automated workflow outputs

The **Science — Original Script Studio** workflow saves all generated episode packages, topic history, dry-run candidate lists, and failure reports under `youtube-science-channel/output/`.

Each completed episode is stored in a dated topic folder. The workflow definition remains in `.github/workflows/` because GitHub Actions requires workflow files to be stored there. The generator and its tests remain in their existing source-code location; only generated output is redirected to this dedicated project folder.
