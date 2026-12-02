# YouTube Science Channel — folder structure

This workspace mirrors the practical production layout of the existing `science-channel/` project, but keeps its own files and outputs. The older project is not copied over or modified.

## Folder map

```text
youtube-science-channel/
├── README.md
├── STRUCTURE_GUIDE.md
├── character/                 # Presenter / stickman character references
├── colab/                     # Optional Google Colab image-generation tools
├── daily-episodes/
│   └── YYYY-MM/
│       └── YYYY-MM-DD/
│           └── episode-NNN-topic-slug/
│               ├── README.md
│               ├── script.md
│               ├── scenes.json
│               ├── episode.json
│               ├── image-prompts.md
│               └── images/incoming/
├── history/                   # Generated-topic history and topic controls
├── original-scripts/          # Human-reviewed narration/script archive
├── output/                    # Current generator output destination
├── schemas/                   # JSON schemas for generated data
├── scripts/                   # Generator, tests and production utilities
├── templates/                 # Blank reusable templates
└── telegram-uploads/          # Optional incoming Telegram files
```

## Important distinction

- `output/` is the current generator's configured destination.
- `daily-episodes/` is the long-term, date-organized episode library modeled on the older project's organization. A future workflow or archive step can copy approved episode packages here.
- `original-scripts/` is for approved/readable narration drafts.
- `history/` is for topic history and duplicate-topic prevention.
- `character/` and `colab/` hold optional visual-production resources.

The folders added here are clean starting points with README instructions. Existing episode media, old project settings, Telegram state, and historical episode content have **not** been copied. This avoids mixing the two channel projects or duplicating unrelated content.

## Standard episode folder

Use this pattern for an approved episode:

`daily-episodes/YYYY-MM/YYYY-MM-DD/episode-NNN-topic-slug/`

Keep the narration in `script.md`, the scene breakdown in `scenes.json`, and image assets in `images/incoming/`. See the README in `daily-episodes/` for the naming convention.
