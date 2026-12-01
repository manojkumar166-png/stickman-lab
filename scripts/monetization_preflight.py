#!/usr/bin/env python3
"""Deterministic quality/originality preflight; not a YouTube policy or copyright guarantee."""
import argparse
import json
import re
import sys
from datetime import datetime, timezone
from difflib import SequenceMatcher
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
STOP = set("a an the and or but if then than to of in on at for from by with is are was were be been being it its this that these those how why what when where do does did can could would should we you they he she".split())


def norm(value):
    return re.sub(r"[^a-z0-9]+", " ", str(value or "").lower()).strip()


def shingles(text, size=5):
    words = [w for w in norm(text).split() if w not in STOP]
    return set(zip(*(words[i:] for i in range(size)))) if len(words) >= size else set()


def similarity(a, b):
    aa, bb = shingles(a), shingles(b)
    jaccard = len(aa & bb) / len(aa | bb) if aa or bb else 0.0
    sequence = SequenceMatcher(None, norm(a), norm(b)).ratio()
    return max(jaccard, sequence)


def load_json(path):
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except Exception as exc:
        raise ValueError(f"Cannot parse {path}: {exc}") from exc


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--run-key", required=True)
    parser.add_argument("--video", required=True)
    args = parser.parse_args()
    story_path = ROOT / "output" / f"story-{args.run_key}.json"
    video_path = ROOT / "output" / args.video
    errors, warnings = [], []
    if not story_path.is_file():
        errors.append(f"Missing story checkpoint: {story_path}")
        story = {}
    else:
        try:
            story = load_json(story_path)
        except ValueError as exc:
            errors.append(str(exc))
            story = {}

    topic = str(story.get("topic", "")).strip()
    scenes = story.get("scenes")
    if not topic:
        errors.append("Story topic is empty.")
    for field in ("unique_angle", "learning_objective", "audience_takeaway"):
        if len(str(story.get(field, "")).strip()) < 20:
            errors.append(f"Story is missing a meaningful {field}; require an episode-specific educational purpose.")
    if not isinstance(scenes, list) or len(scenes) < 8:
        errors.append("Story must contain at least 8 scene objects.")
        scenes = []
    narrations, visuals, methods, examples = [], [], [], []
    for index, scene in enumerate(scenes, 1):
        if not isinstance(scene, dict):
            errors.append(f"Scene {index} is not an object.")
            continue
        narration = str(scene.get("narration", "")).strip()
        visual = str(scene.get("visual", "")).strip()
        if len(narration.split()) < 5:
            errors.append(f"Scene {index} narration is missing or too short.")
        if len(visual.split()) < 5:
            errors.append(f"Scene {index} visual description is missing or too short.")
        narrations.append(narration)
        visuals.append(visual)
        method = str(scene.get("teaching_method", "")).strip().lower()
        example = str(scene.get("example_or_demonstration", "")).strip()
        if not method:
            errors.append(f"Scene {index} is missing a teaching_method.")
        else:
            methods.append(method)
        if len(example.split()) < 5:
            errors.append(f"Scene {index} is missing a concrete example_or_demonstration.")
        else:
            examples.append(example)

    if scenes and len(set(methods)) < min(4, max(1, len(scenes) // 8)):
        warnings.append("Teaching methods have low variety; add distinct demonstrations, comparisons, analogies, and worked examples.")
    if scenes and len(set(norm(item) for item in examples)) < max(3, len(scenes) // 5):
        warnings.append("Examples/demonstrations repeat heavily; check that scenes teach distinct ideas.")

    script = "\n".join(narrations)
    if len(script.split()) < 250:
        warnings.append("Narration is under 250 words; check whether the video offers enough original explanation.")
    if not video_path.is_file() or video_path.stat().st_size < 100_000:
        errors.append(f"Rendered video missing or unexpectedly small: {video_path}")

    # Detect repeated/near-identical scene descriptions within this episode.
    for i in range(len(visuals)):
        for j in range(i + 1, len(visuals)):
            score = similarity(visuals[i], visuals[j])
            if score >= 0.88:
                errors.append(f"Scene descriptions {i + 1} and {j + 1} are near-duplicates ({score:.2f}).")

    # Compare full narration against a committed history, not merely topic titles.
    history_path = ROOT / "script_history.json"
    try:
        history = load_json(history_path) if history_path.exists() else []
        if not isinstance(history, list):
            raise ValueError("script_history.json must contain a JSON list.")
    except ValueError as exc:
        errors.append(str(exc))
        history = []
    prior = []
    for item in history[-20:]:
        if isinstance(item, dict) and isinstance(item.get("script"), str):
            prior.append((str(item.get("run_key") or item.get("topic") or "script_history"), item["script"]))
    # Also compare older local checkpoints available during a resumed run.
    for path in sorted((ROOT / "output").glob("story-*.json"), key=lambda p: p.stat().st_mtime, reverse=True):
        if path == story_path:
            continue
        try:
            old_story = load_json(path)
            old_scenes = old_story.get("scenes", [])
            old_script = "\n".join(str(scene.get("narration", "")) for scene in old_scenes if isinstance(scene, dict))
            if old_story.get("completed") is True and len(old_script.split()) >= 100:
                prior.append((path.name, old_script))
        except Exception:
            continue
    prior = prior[-20:]
    for filename, old_script in prior:
        score = similarity(script, old_script)
        if score >= 0.82:
            errors.append(f"Script is too similar to {filename} ({score:.2f}); rewrite with materially different explanations and examples.")
        elif score >= 0.68:
            warnings.append(f"Script has notable overlap with {filename} ({score:.2f}); verify substantive originality.")

    # Persist passing scripts so future scheduled runs can compare substance across runs.
    if not errors and len(script.split()) >= 100:
        history.append({
            "run_key": args.run_key,
            "topic": topic,
            "script": script,
            "created_at_utc": datetime.now(timezone.utc).isoformat()
        })
        history = history[-20:]
        history_path.write_text(json.dumps(history, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    # Claim evidence is recorded when present in the story schema; absence is surfaced, not silently certified.
    claims = []
    for i, scene in enumerate(scenes, 1):
        if not isinstance(scene, dict):
            continue
        scene_claims = scene.get("factual_claims", [])
        if isinstance(scene_claims, list):
            for claim in scene_claims:
                if isinstance(claim, dict):
                    sources = claim.get("sources") or claim.get("source_urls") or []
                    if not sources:
                        warnings.append(f"Scene {i} contains a factual claim without a source reference.")
                    claims.append(claim)
    if not claims:
        warnings.append("No structured factual-claim/source records were supplied. Scientific accuracy has not been independently verified.")

    # Record provenance without claiming that provider terms grant commercial rights.
    rights = {
        "schema_version": 1,
        "run_key": args.run_key,
        "topic": topic,
        "created_at_utc": datetime.now(timezone.utc).isoformat(),
        "assets": [
            {
                "type": "generated_images",
                "provider": "Cloudflare Workers AI",
                "model": "configured in scripts/make_art.py",
                "asset_pattern": f"output/scenes-{args.run_key}/scene-*.png",
                "commercial_rights_status": "UNVERIFIED",
                "evidence": ""
            },
            {
                "type": "narration",
                "provider": "Microsoft Edge TTS via edge-tts",
                "voice": "configured in config.json",
                "asset": f"output/narration-{args.run_key}.mp3",
                "commercial_rights_status": "UNVERIFIED",
                "evidence": ""
            },
            {
                "type": "music_and_sound_effects",
                "provider": "none declared by the current renderer",
                "asset": None,
                "commercial_rights_status": "NOT_DECLARED",
                "evidence": ""
            }
        ],
        "note": "AI generation does not itself establish commercial-use rights. Verify the applicable provider terms and record evidence before relying on an asset commercially."
    }
    rights_path = ROOT / "output" / f"rights-manifest-{args.run_key}.json"
    rights_path.write_text(json.dumps(rights, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    report = {
        "schema_version": 1,
        "run_key": args.run_key,
        "topic": topic,
        "video": str(video_path.relative_to(ROOT)) if video_path.exists() else str(video_path),
        "status": "FAIL" if errors else ("PASS_WITH_WARNINGS" if warnings else "PASS"),
        "errors": errors,
        "warnings": warnings,
        "prior_scripts_compared": len(prior),
        "rights_manifest": str(rights_path.relative_to(ROOT)),
        "limitations": [
            "This deterministic check cannot determine YouTube monetisation eligibility.",
            "It does not watch/listen to the final video, verify every scientific claim or source URL, establish copyright ownership, review title/thumbnail/description, or replace channel-level review.",
            "Originality heuristics and required creative fields cannot prove that a video is sufficiently transformative or valuable for YPP."
        ]
    }
    report_path = ROOT / "output" / f"monetization-preflight-{args.run_key}.json"
    report_path.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, ensure_ascii=False, indent=2))
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
