# YouTube Science Channel — Start Here

Welcome to the dedicated workspace for the **Science, Technology & How the World Works** faceless YouTube channel.

This project has its own scripts, research, episode folders, visual assets and production workflow. It is kept separate from the existing `science-channel/` project.

## 1. Where everything is

The folder layout follows the same practical organization as the existing Science Channel project, adapted for this channel:

```text
youtube-science-channel/
│
├── README.md                         # This guide — start here
├── STRUCTURE_GUIDE.md                # Detailed explanation of every folder
│
├── character/                        # Stickman / presenter references
├── colab/                            # Optional Google Colab notebooks and tools
│
├── daily-episodes/                   # Date-organized completed episode archive
│   └── YYYY-MM/
│       └── YYYY-MM-DD/
│           └── episode-NNN-topic/
│               ├── README.md
│               ├── script.md         # Readable voice-over narration
│               ├── scenes.json       # Scene-by-scene breakdown
│               ├── episode.json      # Episode metadata
│               ├── image-prompts.md  # Prompts for episode visuals
│               └── images/
│                   └── incoming/     # Images collected for each scene
│
├── history/                          # Topic history / duplicate prevention
├── original-scripts/                 # Reviewed narration and script archive
│
├── output/                           # Generator's immediate output location
│
├── schemas/                          # JSON format rules for scenes and sources
├── scripts/                          # Generator and automated tests
├── templates/                        # Blank reusable script templates
│
├── telegram-uploads/                 # Optional incoming Telegram files
│
├── MANUAL_AI_SCRIPT_MASTER_PROMPT.md # Prompt for manual script-package creation
├── RESEARCH_GUIDELINES.md            # Research and fact-check rules
├── PIPELINE_OVERVIEW.md              # Pipeline explained step by step
├── WORKFLOW_GUIDE.md                 # How to run and understand the generator
└── IMPROVEMENT_AUDIT_AND_ROADMAP.md  # Implemented items and remaining work
```

For details about the folders, read [STRUCTURE_GUIDE.md](STRUCTURE_GUIDE.md).

## 2. Where is the narration? Where are the scenes?

These are the two main files you will use when producing an episode:

| File | Meaning |
|---|---|
| **`script.md`** | The complete, readable voice-over narration. This is what the narrator reads. |
| **`scenes.json`** | The scene-by-scene plan. It connects each narration section to its visual idea, timing, claims and sources. |

The generator's immediate output is configured to go under:

`youtube-science-channel/output/YYYY-MM-DD/topic-slug/`

A successful full generation also creates supporting files:

| File | What it is for |
|---|---|
| `render-ready-scenes.json` | Scene data prepared for a future renderer; not a video file |
| `visual-production-plan.md` | What viewers should see during each narration section |
| `ai-visual-prompts.md` | Prompts for generating images or other visuals |
| `stock-search-prompts.md` | Search phrases for stock footage and images |
| `calculation-animations.md` | Diagram and numerical-animation ideas |
| `research-notes.md` | Research summary, story outline and open questions |
| `sources-and-references.md` and `sources.json` | Research sources and their details |
| `claim-evidence-ledger.md` | Important factual claims mapped to supporting evidence |
| `quality-review.md` | Automated quality-check notes |
| `human-review.md` | Checklist for manual fact-checking and approval |
| `pronunciation-guide.json` | Names and technical terms that may need pronunciation help |
| `editorial-alternatives.md` | Alternative titles and opening hooks |
| `episode.json` | Episode metadata, language, duration and review status |

**Important:** `output/` is the generator's working destination. `daily-episodes/` is the organized archive for reviewed episodes. They are separate locations; an archive/copy step must be run to move an approved package into the date-based archive.

## 3. What is actually in the repository now?

The folder structure, documentation, generator copy, tests, schemas and blank template are present.

**There is not yet a newly generated episode in this project.** The presence of `script-template.md` does not mean a narration has been written. The narration and scene files are created only after the generator completes a full run with a topic and a working Gemini API key.

A dry run may produce topic candidates, but it does not create the complete narration and scene package.

## 4. How to create an episode

1. Choose an evergreen science or technology topic.
2. Read [RESEARCH_GUIDELINES.md](RESEARCH_GUIDELINES.md) and [WORKFLOW_GUIDE.md](WORKFLOW_GUIDE.md).
3. Run `scripts/original_script_studio.py` with the topic and required Gemini API configuration.
4. Open the generated episode folder under `output/`.
5. Read `script.md` for the narration.
6. Read `scenes.json` and `visual-production-plan.md` for the scene visuals.
7. Check the sources and complete `human-review.md`.
8. After approval, archive the episode under `daily-episodes/YYYY-MM/YYYY-MM-DD/`.

The manual alternative is described in [MANUAL_AI_SCRIPT_MASTER_PROMPT.md](MANUAL_AI_SCRIPT_MASTER_PROMPT.md).

## 5. GitHub Actions

This project has its own manually triggered workflow: [`.github/workflows/science-original-script-studio.yml`](../.github/workflows/science-original-script-studio.yml). A separate [test workflow](../.github/workflows/youtube-science-channel-tests.yml) runs on relevant pushes and pull requests. The production workflow runs tests first, then invokes only `youtube-science-channel/scripts/original_script_studio.py`, uses this folder's schemas and writes generated packages under this folder's `output/` directory.

Use the workflow's **Run workflow** button to provide an optional topic, target duration, narration/review language, dry-run setting and artifact retention. A blank topic lets Gemini rank a topic candidate; dry run produces a shortlist only. Full generation requires the `GEMINI_API_KEY` repository secret.

The separate `science-channel/` project and its own tools/workflow remain unchanged. Do not redirect either workflow to the other project.

## 6. What the generator does not create

The generator creates a written research and episode package. It does not currently create:
- A recorded voice-over audio file
- Finished stickman illustrations or animation
- A fully edited video timeline
- An exported MP4
- A published YouTube video

Those are later production steps.

## 7. Keep the two projects separate

- Put this channel's documentation, prompts, templates, schemas, scripts, history, assets and episode outputs under `youtube-science-channel/`.
- Keep the GitHub Actions YAML for this project under `.github/workflows/`, using a separate workflow filename.
- Do not modify or write generated files into the older `science-channel/` folder.
- The ChatGPT fallback, Claude fallback and Meta AI fallback/limitations guides are intentionally excluded.

---

**Quick links:** [Structure guide](STRUCTURE_GUIDE.md) · [Workflow guide](WORKFLOW_GUIDE.md) · [Pipeline overview](PIPELINE_OVERVIEW.md) · [Research guidelines](RESEARCH_GUIDELINES.md)
