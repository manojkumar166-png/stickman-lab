#!/usr/bin/env python3
"""Create a conservative pre-publication checklist and asset-rights record.

This is a documentation gate, not a legal opinion or platform monetisation guarantee.
It deliberately does not infer commercial rights from the fact that an asset was AI-generated.
"""
import argparse
import hashlib
import json
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PLATFORMS = ["facebook", "instagram", "x"]


def read_json(path, default):
    if not path.exists():
        return default
    with path.open(encoding="utf-8") as handle:
        return json.load(handle)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--run-key", required=True)
    parser.add_argument("--video", required=True)
    args = parser.parse_args()

    out = ROOT / "output"
    story_path = out / f"story-{args.run_key}.json"
    video_path = out / args.video
    scene_dir = out / f"scenes-{args.run_key}"
    narration_path = out / f"narration-{args.run_key}.mp3"
    story = read_json(story_path, {})
    errors, review_items, checks = [], [], []

    def add(name, status, detail):
        checks.append({"check": name, "status": status, "detail": detail})

    if not story_path.is_file():
        errors.append("Story JSON is missing.")
        add("Original story and caption", "FAIL", "Story checkpoint is missing.")
    else:
        topic = str(story.get("topic", "")).strip()
        scenes = story.get("scenes", [])
        script = "\n".join(str(s.get("narration", "")).strip() for s in scenes if isinstance(s, dict))
        if not topic or len(script.split()) < 100:
            errors.append("Story topic or original narration is missing/too short.")
            add("Original story and caption", "FAIL", "Topic or narration is missing/too short.")
        else:
            add("Original story and caption", "REVIEW", "Story and narration exist. Human review is still required for originality, caption accuracy and meaningful episode-specific value.")
            review_items.append("Read the full script and caption; confirm they are original, accurate, non-misleading and not copied or lightly rewritten from another creator.")
    add("Approved recurring character", "REVIEW", "This pipeline currently generates scenes from text prompts. No locked master-reference image/identity check is configured yet.")
    review_items.append("Verify every scene uses the approved permanent character design. Until a master reference image is wired into generation, character consistency is not technically guaranteed.")

    image_files = sorted(scene_dir.glob("scene-*.png")) if scene_dir.exists() else []
    if not image_files:
        errors.append("No generated scene images were found.")
        add("Original or commercially licensed visuals", "FAIL", "No scene images found.")
    else:
        hashes = {}
        duplicate_images = []
        for path in image_files:
            digest = hashlib.sha256(path.read_bytes()).hexdigest()
            if digest in hashes:
                duplicate_images.append(f"{hashes[digest]} and {path.name}")
            hashes[digest] = path.name
        if duplicate_images:
            errors.append("Duplicate scene images detected: " + "; ".join(duplicate_images))
            add("Original or commercially licensed visuals", "FAIL", "Exact duplicate scene images detected.")
        else:
            add("Original or commercially licensed visuals", "REVIEW", f"{len(image_files)} generated scene images found. Provider commercial-use terms and visual similarity to third-party works have not been independently verified.")
            review_items.append("Review generated images for accidental logos, watermarks, recognisable protected characters/artwork, and confirm Cloudflare Workers AI terms allow the intended commercial use on Facebook, Instagram and X.")
    add("Original or properly licensed voice", "REVIEW" if narration_path.is_file() else "FAIL",
        "Edge TTS narration file found; commercial-use permissions for the selected voice/service must be verified." if narration_path.is_file() else "Narration file missing.")
    review_items.append("Verify the applicable Microsoft/Edge TTS service terms for commercial social-media use of this generated narration; do not assume free access means commercial rights.")
    sfx_dir = out / f"sfx-{args.run_key}"
    sfx_manifest = sfx_dir / "manifest.json"
    if sfx_manifest.is_file():
        manifest = read_json(sfx_manifest, {})
        if manifest.get("music") or manifest.get("background_music"):
            errors.append("Background music is forbidden by project policy.")
            add("No background music; SFX only", "FAIL", "Music was declared in the SFX manifest.")
        else:
            effects = manifest.get("effects", [])
            missing = [str(item.get("file", "")) for item in effects if not (sfx_dir / str(item.get("file", ""))).is_file()]
            if missing:
                errors.append("Declared SFX files are missing: " + ", ".join(missing))
                add("Narration + licensed SFX only", "FAIL", "One or more declared SFX files are missing.")
            else:
                add("Narration + licensed SFX only", "REVIEW", f"{len(effects)} SFX asset(s) declared; verify each asset's commercial and cross-platform licence.")
                review_items.append("Confirm every SFX asset has documented commercial-use permission for Facebook, Instagram and X; retain its licence evidence.")
    else:
        add("No background music; SFX only", "PASS", "No music track is included. This render contains narration only because no SFX manifest was supplied.")
        review_items.append("No SFX were supplied for this run. Add commercially cleared sound effects to output/sfx-<run_key>/ and list them in manifest.json if sound effects are desired.")
    review_items.append("Keep background music out of the generated export. Add music separately inside Facebook or Instagram only when the selected track is permitted for the account and intended use.")

    if not video_path.is_file() or video_path.stat().st_size < 100_000:
        errors.append("Final video is missing or unexpectedly small.")
        add("No copied clips, watermarks or unlicensed material", "FAIL", "Final video file missing/invalid.")
    else:
        add("No copied clips, watermarks or unlicensed material", "REVIEW",
            "Current renderer assembles generated still images and narration, with no user-supplied video clip input configured. Automated checks cannot detect all watermarks, logos or visual copying.")
        review_items.append("Watch the entire exported video and inspect every frame for watermarks, logos, third-party footage, copied artwork and unlicensed material.")
    add("No misleading claims or fake engagement", "REVIEW",
        "No engagement manipulation is implemented in this workflow. Story claims and captions require human fact-checking; the existing story preflight is only heuristic.")
    review_items.append("Verify factual claims against the source URLs in the story JSON; remove unsupported claims, misleading captions, fabricated statistics and calls for fake likes/follows/comments.")
    add("Keep project files and proof of asset licences", "REVIEW",
        "Story, scene images, narration and reports are retained as workflow artifacts/checkpoints. Provider terms and licence evidence are not yet attached.")
    review_items.append("Save the source story, prompts, generated assets, final export, provider terms/licence evidence and dated approval record for each third-party asset.")

    register_path = ROOT / "rights" / "asset-register.json"
    register = read_json(register_path, {"assets": []})
    registered = register.get("assets", []) if isinstance(register, dict) else []
    required_kinds = {"generated_images", "narration"}
    for kind in required_kinds:
        entry = next((item for item in registered if isinstance(item, dict) and item.get("type") == kind), None)
        valid = bool(entry and entry.get("commercial_use") is True and entry.get("evidence_url") and entry.get("verified_by") and entry.get("verified_at") and all(p in entry.get("platforms", []) for p in PLATFORMS))
        if not valid:
            review_items.append(f"Asset register: add dated, human-verified commercial-use evidence for {kind}, explicitly covering Facebook, Instagram and X.")
    if not register_path.exists():
        review_items.append("Create rights/asset-register.json from the supplied template and complete it with actual provider terms/licence evidence.")

    status = "BLOCKED" if errors else "REVIEW_REQUIRED"
    report = {
        "schema_version": 1,
        "run_key": args.run_key,
        "created_at_utc": datetime.now(timezone.utc).isoformat(),
        "status": status,
        "publication_authorized": False,
        "target_platforms": PLATFORMS,
        "video": str(video_path.relative_to(ROOT)) if video_path.exists() else str(video_path),
        "checks": checks,
        "required_human_review": review_items,
        "errors": errors,
        "important_limitations": [
            "Passing automated checks cannot guarantee copyright clearance, platform approval, reach, or monetisation.",
            "AI-generated content is not automatically commercially licensed; check the exact provider and model terms that applied when each asset was created.",
            "This workflow does not publish automatically to Facebook, Instagram or X. Treat its output as a draft until a human completes and records review."
        ]
    }
    report_path = out / f"content-safety-review-{args.run_key}.json"
    report_path.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, ensure_ascii=False, indent=2))
    # REVIEW_REQUIRED is an intentional hold, not a generation failure. Hard technical failures stop the workflow.
    return 1 if errors else 0


if __name__ == "__main__":
    raise SystemExit(main())
