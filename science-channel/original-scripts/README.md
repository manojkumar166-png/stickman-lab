# Science Original Script Studio

Create original, research-backed, faceless YouTube documentary script packages for **Science, Technology & How the World Works**.

This is the research and writing stage of a low-cost, faceless YouTube workflow. It helps you investigate a topic, draft scene-by-scene narration, plan visuals and keep source references for human fact-checking.

> **Important:** This is not a one-click video maker or a copyright-clearance service. It does not download stock footage, generate finished animations, edit an MP4, or guarantee zero copyright claims or YouTube monetization. A human must verify facts and every asset licence.

## Quick start

1. Open the repository's **Actions** tab.
2. Select **Science — Original Script Studio**.
3. Click **Run workflow** on the **main** branch.
4. **Optional:** enter a topic in the topic box. Leave it blank and Gemini will search for a current, well-sourced trending topic in the channel niche and select one automatically. A manual topic always takes priority.
5. Choose a duration, or select **Topic-dependent**.
6. Select the narration language and run the workflow. The language is passed into the script-generation prompt and recorded in episode.json; quality depends on the model's support for that language.
7. Optionally enable **dry_run** to discover/rank topics only. No script is written and no repository commit is made. You can use this with a blank topic (ranked candidates) or a manual topic (checks the manual choice only).
8. Set **artifact_retention_days** from 1 to 90; the default is 14.
9. When a full run finishes, open the generated folder under **science-channel/original-scripts/YYYY-MM-DD/topic-slug/** on main.
10. Read **human-review.md** and inspect the original sources before recording or publishing.

The workflow uploads an Actions artifact named **original-science-script-<run number>**. Retention defaults to **14 days** and is configurable from 1–90 days. Full script packages are committed to the repository; topic-discovery dry runs are artifact-only.

## What it does

Workflow: [science-original-script-studio.yml](../../.github/workflows/science-original-script-studio.yml)  
Generator: [original_script_studio.py](../scripts/original_script_studio.py)

1. **Research:** asks Gemini to research the topic using Google Search grounding, prioritising scientific papers, government science agencies, universities and research institutes.
2. **Retrieve sources:** extracts grounded HTTPS URLs and attempts to retrieve readable web pages.
3. **Build an evidence ledger:** maps claims to retrieved source IDs, evidence summaries, confidence levels and caveats.
4. **Write an original narration draft:** creates a documentary-style script based on the retrieved evidence.
5. **Plan scenes:** creates 6–60 scenes depending on the topic; the count is variable, not fixed at 48.
6. **Plan visuals:** suggests stock-footage/image searches, illustrative AI prompts, animation notes and on-screen source IDs.
7. **Run an AI quality review:** asks a second model pass to flag unsupported or overstated claims and missing citations.
8. **Validate output:** checks the scene/source JSON shapes, requires each scene to contain narration, a visual, duration and evidence claim IDs, and rejects references to unknown source/claim IDs. Source URLs are retrieved with GET and redirects followed; inaccessible pages are skipped rather than treated as verified.
9. **Check duration and narration:** counts spoken words against the selected duration at approximately 150 words per minute, retries one out-of-range draft once, and flags sentences longer than 25 words for TTS review.
10. **Create production handoff files:** exports render-ready scene records with title, narration, background and action fields, plus pronunciation guidance, alternative hooks/titles and a consistent visual-style prefix.
11. **Run an AI quality review:** asks a second model pass to flag unsupported or overstated claims, missing citations and YouTube/editorial risks.
12. **Prepare human review:** creates a checklist and leaves the package marked as awaiting human fact-checking.

This workflow uses the Gemini API and Google Search grounding. API access, model availability, quotas and pricing depend on your Google account and current Gemini API terms.

## Required GitHub setup

Open **Repository → Settings → Secrets and variables → Actions**.

| Name | Type | Required? | Purpose |
|---|---|---:|---|
| GEMINI_API_KEY | Secret | Yes | Authenticates Gemini API requests. |
| SCIENCE_GEMINI_MODEL | Variable | No | Optional model override; current default is gemini-3.5-flash-lite. |

Never put API keys in workflow inputs, source files, generated scripts, commits or screenshots.

### Workflow inputs

| Input | Meaning |
|---|---|
| topic | Optional manual topic/question, maximum 180 characters. If blank, Gemini uses Google Search grounding to discover and select a timely topic in the channel niche. If supplied, your topic is used instead. |
| target_duration | Topic-dependent, 5–8, 8–12 or 12–18 minutes. Do not pad a story to reach a duration. |
| language | Passed to the generation prompt and stored in episode.json. Use a language supported well by the selected Gemini model; manually review fluency, terminology and pronunciation. |
| dry_run | Discover and rank up to five candidates only, or save the supplied manual topic. Does not retrieve sources, write a script or commit files. |
| artifact_retention_days | Artifact retention from 1 to 90 days; default 14. |

## Files generated for each episode

Every run creates a new folder under **science-channel/original-scripts/**.

| File | Purpose |
|---|---|
| README.md | Episode overview and review status. |
| episode.json | Topic, title, date, language, model, narration word count, TTS flags and scene/source/claim counts. |
| script.md | Scene-by-scene narration draft. |
| scenes.json | Structured scene narration, evidence IDs, visual instructions and per-scene durations. |\n| render-ready-scenes.json | Converted scene objects using title, narration, background and action fields for a downstream renderer adapter. |\n| topic-candidates.md | Ranked candidate shortlist and rationale (automatic discovery runs). |\n| editorial-alternatives.md | Alternative hooks and titles for human selection. |\n| pronunciation-guide.json | Suggested pronunciation notes for narration/TTS. |
| research-notes.md | Research summary, open questions and story outline. |
| claim-evidence-ledger.md | Claims, evidence summaries, source IDs, confidence and caveats. |
| sources.json | Retrieved source metadata and URLs. |
| sources-and-references.md | Human-readable source list. |
| quality-review.md | AI-generated review findings and suggested checks. |
| human-review.md | Required human fact-check and approval checklist. |
| visual-production-plan.md | Visual approach for every scene. |
| stock-search-prompts.md | Search phrases for stock footage and images. |
| ai-visual-prompts.md | Optional prompts for illustrative AI visuals. |
| calculation-animations.md | Notes for equations, calculations and explanatory animations. |

The generator uses source-page text during research but saves source metadata and URLs, not a permanent full copy of each source webpage. Open the original links when fact-checking. A rolling **topics-used.json** history tracks the latest 30 completed topics (manual and automatically selected) to reduce repeats. Topic discovery scores novelty, visual potential, source availability and evergreen value; these are editorial ratings, not measured trend or audience analytics.

## Free faceless production workflow

The script package is only the research and writing stage. You still choose, create and edit the visuals.

~~~text
Choose an evergreen science / technology question
                 |
                 v
Run Science — Original Script Studio
                 |
                 v
Review script + claim ledger + original sources
                 |
                 v
Edit narration and approve the facts
                 |
                 v
Collect / create licensed visuals for each scene
                 |
                 +--> Stock video: Pexels / Pixabay / Mixkit
                 +--> Space media: NASA (check each asset's terms)
                 +--> 3D models / textures: Poly Haven (CC0 assets)
                 +--> Diagrams: create your own with Excalidraw / Canva
                 +--> Custom 3D animation: Blender
                 |
                 v
Record narration or use a permitted text-to-speech voice
                 |
                 v
Edit in DaVinci Resolve or another editor
                 |
                 v
Check every visual, font, sound effect and music licence
                 |
                 v
Final human review -> upload to YouTube
~~~

### Free resource starting points

Always re-check the licence for the exact file you download.

| Resource | Useful for | Licence reminder |
|---|---|---|
| [Pexels Videos](https://www.pexels.com/videos/) | General stock footage | [Pexels licence](https://www.pexels.com/license/); follow restrictions. |
| [Pixabay Videos](https://pixabay.com/videos/) | Stock clips and some animations | [Pixabay licence summary](https://pixabay.com/service/license-summary/). |
| [Mixkit](https://mixkit.co/free-stock-video/) | Cinematic B-roll | Check the licence that applies to each asset. |
| [NASA media library](https://images.nasa.gov/) | Space, Earth, rockets and missions | Check NASA guidance and third-party notices, logos, people and endorsement restrictions. |
| [Poly Haven](https://polyhaven.com/) | 3D models, textures and HDRIs | Assets are CC0; [licence](https://polyhaven.com/license). |
| [Wikimedia Commons](https://commons.wikimedia.org/) | Science diagrams and images | Licence varies by file; follow attribution/share-alike terms. |
| [Openverse](https://openverse.org/) | Search openly licensed media | Verify the original source and licence on the asset page. |
| [Blender](https://www.blender.org/) | Create original 3D scenes | Free and open-source software. |
| [Excalidraw](https://excalidraw.com/) | Create explanatory diagrams | Create your own original diagrams. |
| [DaVinci Resolve](https://www.blackmagicdesign.com/products/davinciresolve) | Video editing | Free version available. |

Do not assume a search result, preview, social-media post or “free” label clears an asset for commercial YouTube use. Check the exact asset, creator, licence, restrictions and attribution. Save the asset URL, creator, licence, download date and a screenshot/PDF of the licence terms.

## Copyright and YouTube monetization: important limits

This workflow improves research traceability and helps draft original narration, but it **cannot guarantee copyright-free output**.

- **Facts are not the same as expression.** Explain facts in your own words. Do not copy another creator's script, distinctive wording, diagrams, footage, music or editing.
- **Verify every source.** A URL does not prove that it supports a claim. Open the source and check the exact statement, context, date, units and limitations.
- **Cross-check important claims.** Claims marked single_source_human_check, uncertain or unsupported need special attention. Find independent reliable evidence or remove/rewrite the claim.
- **Search prompts are not licensed assets.** The generator suggests search phrases; it does not download footage or verify the licence of a clip you later choose.
- **AI visuals are illustrative.** Do not present generated images or animations as real footage, an actual experiment or scientific evidence.
- **Respect licence conditions.** CC BY requires attribution. CC BY-SA can require adaptations to be shared under the same licence. NC prohibits commercial use. ND restricts distribution of adaptations. Avoid NC/ND assets unless you have separate permission and understand the terms.
- **Clear music and sound separately.** A video licence does not automatically cover embedded music, sound effects, logos or other third-party elements.
- **Check public-domain status carefully.** Rights can vary by jurisdiction; check third-party notices, people, trademarks and source restrictions.
- **YouTube monetization is separate from copyright permission.** YouTube may reject or limit monetization for repetitive, mass-produced or reused content with insufficient original value, even if clips are licensed. Add substantial original explanation, storytelling, editing and educational context, and check current YouTube Partner Program policies.

No tool can promise zero Content ID claims, zero takedowns or monetization approval. Keep licence evidence and be prepared to respond to mistaken claims with the relevant licence and source records.

## Human approval checklist

Do not publish directly from an AI-generated package. Complete these checks first:

- [ ] Open every original source in sources-and-references.md.
- [ ] Verify every important factual claim against the source.
- [ ] Cross-check important claims with two independent sources where possible.
- [ ] Review claims marked single_source_human_check, uncertain or unsupported.
- [ ] Check dates, quantities, units, equations, calculations and scientific uncertainty.
- [ ] Confirm the script does not invent quotes, studies, people, events or causal explanations.
- [ ] Rewrite awkward or generic passages in your own editorial voice.
- [ ] Make sure visuals accurately represent the narration; label reconstructions and illustrative AI visuals where appropriate.
- [ ] Verify commercial-use rights and attribution for every video, image, diagram, font, sound effect and music track.
- [ ] Save asset URLs, creator names, licence details and proof of download.
- [ ] Review the finished video for factual accuracy, misleading edits and audio/visual rights.
- [ ] Only then approve the episode for recording and publishing.

The generated human-review.md intentionally remains **PENDING**. An AI quality review is not human approval. The workflow does not automatically render a finished video: render-ready-scenes.json is a schema adapter only. No rendering or publishing is triggered, because that stage must wait for explicit human fact-check and approval. Automated schema checks and AI review cannot prove that a source actually supports a claim; human inspection of primary sources remains mandatory.

## Troubleshooting

**GEMINI_API_KEY is required**
- Add GEMINI_API_KEY under repository Actions secrets.
- Confirm the secret is available to Actions and has not expired or been revoked.

**Gemini quota, permission or model errors**
- Check API access, quota, billing/free-tier eligibility and model availability in Google AI Studio / Gemini API settings.
- If the default model is unavailable, set SCIENCE_GEMINI_MODEL to a model available to your API key.
- A free tier may have quotas and changing terms; free does not mean unlimited.

**Fewer than three source pages retrieved**
- Try a more specific topic.
- Some sites block automated retrieval, require JavaScript or expose little readable text. The script deliberately stops rather than drafting from fewer than three retrieved pages.
- Do not bypass paywalls or access controls. Find another legitimate primary or institutional source.

**No generated folder appears**
- Open the failed Actions run and read the first failing step.
- Confirm the run used main, the topic is not blank and the Gemini secret is configured.
- Check whether the package was committed to main. The artifact is an additional copy, not the only output.

**The selected language is not used**
- This is a known implementation limitation. The current Python prompt is English-only even though the workflow exposes a language input. Update the prompt and pass/use SCRIPT_LANGUAGE before relying on non-English generation.

## Responsible-use note

This repository is a production aid, not a substitute for scientific expertise, legal advice or YouTube policy review. You are responsible for the final script, facts, visuals, licences, disclosures and upload. Keep the channel original, useful, accurate and transparent.


## YouTube-aware and natural narration standard

The generator's Gemini writing prompt now asks for:
- Conversational, speakable narration with varied sentence length, story-led transitions, plain-language explanations and original phrasing.
- No generic AI openings, repetitive rhetorical questions, fake suspense, filler or imitation of another creator's voice.
- Careful handling of sensitive science and history topics: factual, contextual and non-graphic wording where possible, without changing facts or trivialising harm.
- No slurs, gratuitous profanity, sensational gore, explicit detail or actionable instructions for dangerous wrongdoing.
- No mechanical word substitutions intended to evade YouTube moderation.

The automated review prompt also checks for factual issues, sensitive-content and advertiser-suitability concerns, misleading hooks, and robotic/repetitive narration. These checks are advisory: they cannot guarantee compliance, ad suitability, monetisation or freedom from platform review. A human must review flagged passages, check the current YouTube policies, inspect sources and approve the final script before recording or publishing.


## Automatic trending topic selection

The topic field is intentionally still available for manual control. When you leave it blank, the generator first asks Gemini to search the web for a current topic within **Science, Technology & How the World Works**, then uses that selected topic for the normal source retrieval, evidence-ledger and script workflow. When you type a topic, automatic discovery is skipped and your manual topic is used.

The discovery prompt looks for recent scientific and technology developments with credible independent coverage and a lasting explanatory angle. It avoids unsupported viral claims and asks Gemini to explain why the topic appears timely. The selected topic and its rationale/signals are saved in `episode.json` under `topic_selection`.

“Trending” here means a topic that appears timely based on Google Search grounding; this is not a YouTube Analytics or Google Trends volume measurement and does not guarantee views, search demand or virality. Review the suggested topic before publishing.
