# Facebook Reels All — Independent Workflow Copy

This folder contains the runtime files used by `.github/workflows/facebook-reels-all.yml`.
The workflow runs with this folder as its working directory, so its configuration,
scripts, topic lists/history, rights register, and generated output are separate
from the root-level AI Video Experiment files.

## Included

- `main_ai.py`, `config.json`, `requirements.txt`
- `scripts/` runtime modules used by story, artwork, video, safety, and preflight stages
- `topics.txt`, `topic_history.json`, `used_story_topics.json`, and `story-model-registry.json`
- `rights/asset-register.json` and `SOCIAL_CONTENT_SAFETY.md`
- `science-channel/scripts/karaoke_subtitles.py` for the optional karaoke-caption stage

The video settings are 1080 × 1920 (9:16). Caption placement and floating behavior
are configured in this folder's `scripts/generate_video.py`.

Workflow progress checkpoints use the separate
`facebook-reels-all-image-progress` branch. Repository secrets and Actions variables
are still configured at repository level and are not duplicated by copying files.
