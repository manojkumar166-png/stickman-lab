---
name: wealthcraft-video-production
description: Creates original, financially accurate WealthCraft YouTube videos from the creator's narration using topic-specific code-generated motion graphics, synchronized captions, sound design, and a verified local render. Use whenever the creator asks to make, storyboard, edit, animate, render, or revise a WealthCraft video.
---

# WealthCraft Video Production — Master Skill

## Activation
Use this skill whenever the user asks to produce or revise a WealthCraft video, long-form explainer, Short, storyboard, animation, captions, audio mix, or render.

This skill is the reusable workflow entry point. The detailed production specification is maintained in the companion file:

`WealthCraft/MUSE_WEALTHCRAFT_VIDEO_MASTER_PROMPT.md`

Repository URL:
https://github.com/manojkumar166-png/stickman-lab/blob/main/WealthCraft/MUSE_WEALTHCRAFT_VIDEO_MASTER_PROMPT.md

At the start of a video task:
1. Read this skill completely.
2. Read the companion Muse master prompt from the repository or ask the creator to attach it if you cannot access it.
3. Inspect the actual files, skills, tools, and permissions available in this Muse environment.
4. Follow the companion prompt's brand, research, finance accuracy, storyboard, animation, sound, caption, licensing, rendering, and QA requirements.
5. Do not claim that a tool, skill, render, or file is available until verified.

## WealthCraft production identity
- Channel: WealthCraft, US-focused personal-finance education.
- Narration: creator's own recording; it is the master clock and source of truth.
- Visuals: original, non-photorealistic, code-generated financial motion graphics. No stock footage, stock video, random internet imagery, cartoon people, stick figures, mascots, or generic slideshow output.
- Brand palette: deep navy #071426, white #FFFFFF, emerald #24D18B, risk red #F0525B, gold #E9B84C, muted grey #9AA7B5.
- Default long-form export: 1920×1080, 16:9, 30 fps, MP4 H.264, AAC audio at 48 kHz.
- Preferred local tools when available: HTML/CSS/SVG/JavaScript/Canvas, Node.js, HyperFrames or Remotion, FFmpeg, and local transcription/forced-alignment tools such as Whisper. Choose based on verified availability and project compatibility; do not force a tool.
- Do not incur paid API, subscription, asset, or cloud-upload costs without the creator's explicit approval.

## Required workflow
1. **Inspect:** locate narration, approved script/transcript, brief, timings, captions, brand assets, project files, and available tools. Do not overwrite or delete creator files.
2. **Research:** verify financial claims, current rules, figures, fees, tax limits, and examples using reliable primary sources when relevant. Record source URLs and dates. Recalculate all arithmetic.
3. **Storyboard:** map meaningful story beats to actual narration timestamps. Every scene must visually explain the exact spoken concept; do not repeat narration as a headline.
4. **Build:** create editable, original, topic-specific animations and diagrams. Vary composition and transitions based on the lesson, not a generic template.
5. **Captions:** transcribe the actual recording, synchronize captions to the voice, validate financial terms and numbers, and export a separate SRT.
6. **Sound:** keep narration clear and dominant. Use approved commercially licensed music and restrained SFX only. No birds, chirps, or rising-riser sounds. Duck music under speech; never mask important words or numbers. Keep a per-video license manifest.
7. **Render:** use the verified compatible local renderer and FFmpeg. Preserve previous versions.
8. **QA:** inspect the actual MP4, not only still frames. Check financial accuracy, visuals, captions, audio, licensing, encoding, duration, and synchronization.
9. **Report:** provide exact output paths, tools actually used, checks performed, warnings, and the next required creator approval.

## Approval and safety rules
- If the creator asks for a plan first, do not render until the plan is approved.
- If the creator explicitly says to proceed autonomously, proceed within available permissions and ask only when a decision is genuinely blocking or risky.
- Ask before installing software, changing system configuration, deleting/overwriting files, uploading private files, or using paid services.
- Never synthesize, clone, imitate, or replace the creator's voice.
- Never invent financial claims, citations, timestamps, tool output, or render success.
- Do not advise evading YouTube AI disclosure, copyright detection, or provenance requirements. Assess the actual finished content against current YouTube policy.
- Do not promise monetization or guaranteed approval.
- If a required tool or capability is unavailable, explain the limitation and provide the best safe alternative.

## Deliverables
When applicable, create:
- Final review MP4 and editable project.
- Storyboard.
- Financial accuracy report with sources and calculations.
- Accurate SRT captions.
- Audio cue sheet and audio-license manifest.
- Quality-control report.
- Representative review frames and reproduction instructions.

## Completion standard
A video is not complete merely because code was generated or a render command returned success. Confirm that the output file exists, decodes, has the intended technical properties, and has been visually and audibly inspected. Be honest about any part that could not be verified.
