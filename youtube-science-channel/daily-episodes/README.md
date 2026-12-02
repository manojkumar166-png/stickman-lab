# Daily episodes archive

This is the date-organized episode library, following the structure used by the older Science Channel project.

## Folder naming

```text
daily-episodes/
└── YYYY-MM/
    └── YYYY-MM-DD/
        └── episode-NNN-short-topic-slug/
            ├── README.md
            ├── script.md
            ├── scenes.json
            ├── episode.json
            ├── image-prompts.md
            └── images/
                └── incoming/
```

Example: `daily-episodes/2026-12/2026-12-02/episode-001-how-do-magnetic-fields-work/`

## Main files

- `script.md`: readable voice-over narration
- `scenes.json`: scene-by-scene narration and visual instructions
- `episode.json`: episode metadata and status
- `image-prompts.md`: prompts for episode visuals
- `images/incoming/`: source images awaiting review/editing

Only put reviewed episode packages here. The generator currently writes to `output/`; archiving into this folder is a separate step until automation is added.
