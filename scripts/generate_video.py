import json
import os
import subprocess
import time
from pathlib import Path

import requests

MODEL_DEFAULT = "black-forest-labs/flux-3-video"
CHARACTER_REFERENCE_DEFAULT = (
    "https://raw.githubusercontent.com/manojkumar166-png/stickman-lab/"
    "main/stickman-films/latest/preview-01.jpg"
)


def generate_text_to_video(prompt: str, output_path: Path, config: dict) -> Path:
    """Generate with Cloudflare FLUX 3 Video using the fixed Stickman Lab opening-frame reference."""
    account_id = os.environ.get("CF_ACCOUNT_ID", "").strip()
    token = os.environ.get("CF_API_TOKEN", "").strip()
    if not account_id or not token:
        raise RuntimeError("CF_ACCOUNT_ID and CF_API_TOKEN are required.")

    model = os.environ.get("CF_VIDEO_MODEL", config.get("cloudflare_video_model", MODEL_DEFAULT))
    duration = int(config.get("video_duration_seconds", 20))
    if not 5 <= duration <= 20:
        raise RuntimeError("Cloudflare FLUX 3 Video duration must be between 5 and 20 seconds.")

    reference_image = (
        os.environ.get("CF_CHARACTER_REFERENCE_IMAGE", "").strip()
        or str(config.get("character_reference_image", "")).strip()
        or CHARACTER_REFERENCE_DEFAULT
    )
    if not reference_image.startswith("https://"):
        raise RuntimeError("The character reference image must be a public HTTPS URL.")

    endpoint = f"https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/run"
    body = {
        "model": model,
        "input": {
            "mode": "i2v",
            "prompt": prompt,
            "keyframes": [reference_image],
            "duration": duration,
            "aspect_ratio": "9:16",
            "resolution": "hd",
            "generate_audio": False
        }
    }
    headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}
    last_error = None
    for attempt in range(1, 4):
        try:
            response = requests.post(endpoint, headers=headers, json=body, timeout=(30, 900))
            if response.status_code == 429 or response.status_code >= 500:
                raise RuntimeError(f"Cloudflare HTTP {response.status_code}: {response.text[:1000]}")
            response.raise_for_status()
            payload = response.json()
            if payload.get("success") is False or payload.get("errors"):
                raise RuntimeError(f"Cloudflare API error: {json.dumps(payload.get('errors', payload))[:1500]}")
            video_url = (payload.get("result") or {}).get("video")
            if not video_url:
                raise RuntimeError(f"Cloudflare returned no video URL: {json.dumps(payload)[:1500]}")
            download = requests.get(video_url, timeout=(30, 600))
            download.raise_for_status()
            if len(download.content) < 50000:
                raise RuntimeError("Cloudflare returned an unexpectedly small video file.")
            output_path.parent.mkdir(parents=True, exist_ok=True)
            output_path.write_bytes(download.content)
            probe = subprocess.run(
                ["ffprobe", "-v", "error", "-select_streams", "v:0",
                 "-show_entries", "stream=codec_type", "-of", "csv=p=0", str(output_path)],
                capture_output=True, text=True
            )
            if probe.returncode != 0 or "video" not in probe.stdout:
                output_path.unlink(missing_ok=True)
                raise RuntimeError("Downloaded Cloudflare MP4 did not pass ffprobe validation.")
            print(f"Cloudflare generated video: {output_path}", flush=True)
            return output_path
        except Exception as exc:
            last_error = f"{type(exc).__name__}: {exc}"
            if attempt < 3:
                delay = attempt * 15
                print(f"Cloudflare attempt {attempt}/3 failed; retrying in {delay}s: {last_error}", flush=True)
                time.sleep(delay)
    raise RuntimeError(f"Cloudflare video generation failed after three attempts: {last_error}")
