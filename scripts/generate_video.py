import base64
import json
import os
import subprocess
import time
from pathlib import Path

import requests

MODEL_DEFAULT = "black-forest-labs/flux-3-video"
CHARACTER_BIBLE = (
    "CANONICAL CHARACTER — match the approved Whimsical Boy Character Storybook Sheet in every scene. "
    "A small charming storybook boy with a large round youthful head, warm pale skin, large simple dark expressive eyes, "
    "tiny nose and subtle mouth, and abundant messy fluffy dark-brown tousled hair with loose curls and tufts. "
    "He ALWAYS wears a loose cream/beige long-sleeved oversized tunic or sweatshirt, with a completely bare neck and no scarf or neckwear, "
    "wrapped around his neck with two flowing ends, slim very dark brown/charcoal trousers, and simple understated "
    "dark shoes. Never add a scarf, neckwear, or neck accessory. "
    "Preserve the same face, hair silhouette, eye style, skin tone, clothing colors, white sneaker design, body proportions, "
    "and overall silhouette. No hats, glasses, extra accessories, or costume changes. "
    "Only pose, expression, gesture, and action may change. "
)
STYLE = (
    "Cinematic painterly storybook animation, beautifully composed environments, soft painterly brushwork, "
    "warm natural light, expressive but subtle character acting, tasteful rich colors, 16:9 composition. "
    "No text, captions, logos, watermarks, borders, or overlays. "
    "Silent video: do not generate speech, music, or sound effects."
)


def _valid_video(path: Path) -> bool:
    if not path.is_file() or path.stat().st_size < 50_000:
        return False
    probe = subprocess.run(
        ["ffprobe", "-v", "error", "-select_streams", "v:0",
         "-show_entries", "stream=codec_type", "-of", "csv=p=0", str(path)],
        capture_output=True, text=True,
    )
    return probe.returncode == 0 and "video" in probe.stdout


def _request_clip(image_path: Path, prompt: str, duration: int, model: str) -> bytes:
    account_id = os.getenv("CF_ACCOUNT_ID", "").strip()
    token = os.getenv("CF_API_TOKEN", "").strip()
    if not account_id or not token:
        raise RuntimeError("CF_ACCOUNT_ID and CF_API_TOKEN are required for Cloudflare video generation.")

    image_b64 = base64.b64encode(image_path.read_bytes()).decode("ascii")
    endpoint = f"https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/run"
    body = {
        "model": model,
        "input": {
            "mode": "i2v",
            "prompt": prompt,
            "keyframes": f"data:image/png;base64,{image_b64}",
            "duration": duration,
            "aspect_ratio": "16:9",
            "resolution": "hd",
            "generate_audio": False,
        },
    }
    headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}
    last_error = None

    for attempt in range(1, 4):
        try:
            response = requests.post(endpoint, headers=headers, json=body, timeout=(30, 900))
            if response.status_code == 429 or response.status_code >= 500:
                last_error = f"Cloudflare HTTP {response.status_code}: {response.text[:1000]}"
                if attempt < 3:
                    delay = min(90, attempt * 20)
                    print(f"Cloudflare video service temporary error; retrying in {delay}s.", flush=True)
                    time.sleep(delay)
                    continue
            response.raise_for_status()
            payload = response.json()
            if payload.get("success") is False or payload.get("errors"):
                raise RuntimeError(f"Cloudflare video API error: {json.dumps(payload.get('errors', payload) )[:2000]}")
            result = payload.get("result") or {}
            video_url = result.get("video")
            if not video_url:
                raise RuntimeError(
                    "Cloudflare video API returned no result.video URL. "
                    f"Response: {json.dumps(payload)[:2000]}"
                )
            # Cloudflare's generated-video URL is temporary; download it immediately.
            video_response = requests.get(video_url, stream=True, timeout=(30, 600))
            video_response.raise_for_status()
            chunks = []
            for chunk in video_response.iter_content(chunk_size=1024 * 1024):
                if chunk:
                    chunks.append(chunk)
            data = b"".join(chunks)
            if len(data) < 50_000:
                raise RuntimeError("Cloudflare returned an empty or unexpectedly small video.")
            return data
        except (requests.RequestException, ValueError, KeyError, RuntimeError) as exc:
            last_error = f"{type(exc).__name__}: {exc}"
            if attempt < 3:
                delay = attempt * 15
                print(f"Cloudflare video generation attempt {attempt}/3 failed; retrying in {delay}s: {last_error}", flush=True)
                time.sleep(delay)

    raise RuntimeError(f"Cloudflare video generation failed after three attempts: {last_error}")


def _attach_licensed_sfx(silent_video: Path, output_path: Path, sfx_dir: Path | None, duration: float):
    manifest_path = sfx_dir / "manifest.json" if sfx_dir else None
    effects = []
    if manifest_path and manifest_path.is_file():
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        if manifest.get("music") or manifest.get("background_music") or manifest.get("narration"):
            raise RuntimeError("Only licensed sound effects are permitted; narration and music are prohibited.")
        for item in manifest.get("effects", []):
            if not isinstance(item, dict):
                raise RuntimeError("Invalid SFX manifest entry.")
            filename = str(item.get("file", "")).strip()
            if not filename or Path(filename).name != filename:
                raise RuntimeError("SFX filename must be local to the SFX folder.")
            source = sfx_dir / filename
            if not source.is_file():
                raise RuntimeError(f"Missing SFX file: {filename}")
            if item.get("commercial_use") is not True or not item.get("license_url"):
                raise RuntimeError(f"SFX licence evidence missing: {filename}")
            if not all(p in item.get("platforms", []) for p in ("facebook", "instagram", "x")):
                raise RuntimeError(f"SFX licence must cover Facebook, Instagram and X: {filename}")
            start = max(0.0, float(item.get("start_seconds", 0)))
            volume = float(item.get("volume", 0.18))
            if not 0.0 <= volume <= 1.0:
                raise RuntimeError("SFX volume must be between 0 and 1.")
            effects.append((source, start, volume))

    if not effects:
        subprocess.run(
            ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", str(silent_video),
             "-map", "0:v:0", "-c:v", "copy", "-an", "-t", str(duration),
             "-movflags", "+faststart", str(output_path)],
            check=True, timeout=1800,
        )
        print("No approved SFX supplied; exporting silent Cloudflare-generated video.", flush=True)
        return

    command = ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", str(silent_video)]
    for source, _, _ in effects:
        command.extend(["-i", str(source)])
    filters, labels = [], []
    for index, (_, start, volume) in enumerate(effects, start=1):
        delay = round(start * 1000)
        filters.append(f"[{index}:a]volume={volume},adelay={delay}|{delay}[sfx{index}]")
        labels.append(f"[sfx{index}]")
    filters.append("".join(labels) + f"amix=inputs={len(labels)}:duration=longest,apad[aout]")
    command.extend([
        "-filter_complex", ";".join(filters), "-map", "0:v:0", "-map", "[aout]",
        "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-t", str(duration),
        "-shortest", "-movflags", "+faststart", str(output_path),
    ])
    subprocess.run(command, check=True, timeout=1800)
    print("Attached only commercially cleared SFX; no narration or music.", flush=True)


def _ass_time(seconds: float) -> str:
    centiseconds = max(0, round(float(seconds) * 100))
    hours, remainder = divmod(centiseconds, 360000)
    minutes, remainder = divmod(remainder, 6000)
    whole_seconds, fraction = divmod(remainder, 100)
    return f"{hours}:{minutes:02d}:{whole_seconds:02d}.{fraction:02d}"


def _burn_story_captions(video_path: Path, captions: list, output_path: Path,
                         duration: float, width: int, height: int):
    """Burn timed story captions into the MP4; captions are not separate subtitles."""
    if not captions:
        raise RuntimeError("No story captions were supplied; refusing to export a text-free video.")
    ass_path = output_path.with_suffix(".captions.ass")
    header = (
        "[Script Info]\\nScriptType: v4.00+\\nPlayResX: {width}\\nPlayResY: {height}\\n"
        "WrapStyle: 2\\nScaledBorderAndShadow: yes\\n\\n"
        "[V4+ Styles]\\nFormat: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, "
        "OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, "
        "Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\\n"
        "Style: Story,DejaVu Serif,38,&H00FFFFFF,&H0000FFFF,&H80000000,&H70000000,"
        "0,0,0,0,100,100,0,0,3,1.4,0,2,90,90,72,1\\n\\n"
        "[Events]\\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\\n"
    ).format(width=width, height=height)
    events = []
    previous_end = 0.0
    for item in captions:
        text = " ".join(str(item.get("text", "")).split()).strip()
        if not text:
            continue
        start = max(0.0, min(duration, float(item.get("start_seconds", 0))))
        end = max(0.0, min(duration, float(item.get("end_seconds", duration))))
        if end <= start:
            continue
        # ASS reserves braces for formatting; escape them and preserve intentional line wrapping.
        text = text.replace("{", "(").replace("}", ")").replace("\\n", " ")
        events.append(f"Dialogue: 0,{_ass_time(start)},{_ass_time(end)},Story,,0,0,0,,{text}")
        previous_end = end
    if not events:
        raise RuntimeError("No valid timed captions remained for rendering.")
    ass_path.write_text(header + "\\n".join(events) + "\\n", encoding="utf-8")
    try:
        subprocess.run(
            ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", str(video_path),
             "-vf", f"subtitles={ass_path.name}:fontsdir=/usr/share/fonts/truetype/dejavu",
             "-map", "0:v:0", "-map", "0:a?", "-c:v", "libx264", "-preset", "veryfast",
             "-crf", "19", "-pix_fmt", "yuv420p", "-c:a", "copy", "-t", str(duration),
             "-movflags", "+faststart", str(output_path)],
            check=True, timeout=1800, cwd=str(video_path.parent),
        )
    finally:
        ass_path.unlink(missing_ok=True)
    if not _valid_video(output_path):
        raise RuntimeError("Caption-burned MP4 failed validation.")
    print(f"Burned {len(events)} timed emotional story captions into the video.", flush=True)


def generate_cloudflare_video(scenes, scene_dir: Path, output_path: Path, config: dict,
                              run_key: str, sfx_dir: Path | None = None, captions: list | None = None):
    """Animate Cloudflare-generated scene keyframes with Cloudflare's FLUX 3 Video model."""
    if not shutil_which("ffmpeg") or not shutil_which("ffprobe"):
        raise RuntimeError("FFmpeg and ffprobe are required to assemble Cloudflare-generated clips.")

    account_id = os.getenv("CF_ACCOUNT_ID", "").strip()
    token = os.getenv("CF_API_TOKEN", "").strip()
    if not account_id or not token:
        raise RuntimeError("Cloudflare credentials are missing; refusing to fall back to still-image video.")

    model = os.getenv("CF_VIDEO_MODEL", config.get("cloudflare_video_model", MODEL_DEFAULT)).strip() or MODEL_DEFAULT
    total_duration = float(config.get("video_duration_seconds", float(config.get("target_minutes", 1)) * 60))
    if total_duration <= 0:
        raise RuntimeError("Configured video duration must be positive.")
    if len(scenes) != 1:
        raise RuntimeError(f"This short-video pipeline expects exactly 1 scene/clip; received {len(scenes)}.")
    clip_duration = int(config.get("cloudflare_clip_duration_seconds", 20))
    if not 5 <= clip_duration <= 20:
        raise RuntimeError("Cloudflare FLUX 3 Video supports clips from 5 to 20 seconds.")
    if abs(total_duration - (clip_duration * len(scenes))) > 0.01:
        raise RuntimeError(f"Configured final duration ({total_duration}s) must equal 1 Cloudflare clip x {clip_duration}s.")
    clips_dir = output_path.parent / f"video-scenes-{run_key}"
    clips_dir.mkdir(parents=True, exist_ok=True)
    clip_paths = []

    for index, scene in enumerate(scenes, start=1):
        image_path = scene_dir / f"scene-{index:03d}.png"
        clip_path = clips_dir / f"clip-{index:03d}.mp4"
        if not image_path.is_file():
            raise RuntimeError(f"Missing Cloudflare-generated opening frame for scene {index}: {image_path}")
        if _valid_video(clip_path):
            print(f"Cloudflare video scene {index}/{len(scenes)} already checkpointed; skipping.", flush=True)
            clip_paths.append(clip_path)
            continue

        visual = " ".join(str(scene.get("visual", "")).split())[:900]
        movement = " ".join(str(scene.get("motion", scene.get("action", ""))).split())[:350]
        prompt = (
            f"{CHARACTER_BIBLE}{STYLE} Animate the supplied opening frame as the exact visual reference. "
            f"Scene action: {visual}. Character movement and camera motion: {movement or 'gentle natural movement, subtle camera drift'}. "
            "Preserve character identity and clothing. Keep motion graceful and coherent; no scene cuts."
        )
        print(
            f"Cloudflare video generation: scene {index}/{len(scenes)}, {clip_duration}s, model {model}.",
            flush=True,
        )
        raw_video = _request_clip(image_path, prompt, clip_duration, model)
        temporary = clip_path.with_name(clip_path.stem + ".tmp.mp4")
        temporary.write_bytes(raw_video)
        # Strip any unexpected model audio to enforce the project's no-voice/no-music policy.
        subprocess.run(
            ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", str(temporary),
             "-map", "0:v:0", "-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "19",
             "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(clip_path)],
            check=True, timeout=1800,
        )
        temporary.unlink(missing_ok=True)
        if not _valid_video(clip_path):
            raise RuntimeError(f"Cloudflare video scene {index} failed MP4 validation.")
        clip_paths.append(clip_path)
        print(f"Saved Cloudflare-generated video scene {index}/{len(scenes)}.", flush=True)

    concat_file = clips_dir / "concat.txt"
    concat_file.write_text(
        "".join(f"file '{path.resolve().as_posix()}'\n" for path in clip_paths),
        encoding="utf-8",
    )
    silent_output = output_path.with_name(output_path.stem + "-silent.mp4")
    subprocess.run(
        ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-f", "concat", "-safe", "0",
         "-i", str(concat_file), "-map", "0:v:0", "-an", "-c:v", "libx264", "-preset", "veryfast",
         "-crf", "19", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(silent_output)],
        check=True, timeout=3600,
    )
    captioned_output = output_path.with_name(output_path.stem + "-captioned.mp4")
    _burn_story_captions(
        silent_output, captions or [], captioned_output, total_duration,
        int(config.get("width", 1280)), int(config.get("height", 720)),
    )
    _attach_licensed_sfx(captioned_output, output_path, sfx_dir, total_duration)
    captioned_output.unlink(missing_ok=True)
    silent_output.unlink(missing_ok=True)
    if not _valid_video(output_path):
        raise RuntimeError("Final Cloudflare-generated video failed MP4 validation.")
    print(f"Cloudflare generated and assembled {len(clip_paths)} moving video scenes: {output_path}", flush=True)


def shutil_which(command: str) -> bool:
    import shutil
    return shutil.which(command) is not None
