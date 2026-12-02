# YouTube Science Channel

This is the dedicated top-level workspace for the YouTube Science Channel project.

Keep this project's prompts, documentation, research notes, and future project-specific assets here. Do not place them in or merge them with other project folders.

## Contents

- `MANUAL_AI_SCRIPT_MASTER_PROMPT.md` — manual fallback prompt to use when Gemini is busy, rate-limited, or out of quota.

## Important separation note

The existing `science-channel/` folder and its automation are left untouched because they may be used by another process. GitHub Actions workflow definitions must remain under the repository's `.github/workflows/` directory to be detected by GitHub Actions. Any future workflow integration should be added as a separate workflow with its own files and should not alter existing workflows without approval.
