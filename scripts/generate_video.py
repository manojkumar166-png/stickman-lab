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


def _cloudflare_error(response):
    """Return a readable API error without exposing credentials or request headers."""
    try:
        payload = response.json()
        errors = payload.get("errors") or payload.get("result", {}).get("errors") or []
        detail = "; ".join(
            str(item.get("message", item)) if isinstance(item, dict) else str(item)
            for item in errors
        )
        if not detail:
            detail = payload.get("messages") or payload.get("message") or response.text[:1200]
        if isinstance(detail, list):
            detail = "; ".join(str(x) for x in detail)
    except ValueError:
        detail = response.text[:1200]
    return str(detail).replace(os.environ.get("CF_API_TOKEN", "___"), "[REDACTED]")[:1500]


def generate_text_to_video(prompt: str, output_path: Path, config: dict) -> Path:
    """Generate with Cloudflare FLUX 3 Video using the fixed Stickman Lab opening-frame reference."""
    account_id = os.environ.get("CF_ACCOUNT_ID", "").strip()
    token = os.environ.get("CF_API_TOKEN", "").strip()
    if not account_id or not token:
        raise RuntimeError("Cloudflare setup incomplete: add CF_ACCOUNT_ID and CF_API_TOKEN GitHub Actions secrets.")

    model = os.environ.get("CF_VIDEO_MODEL", config.get("cloudflare_video_model", MODEL_DEFAULT))
    duration = int(config.get("video_duration_seconds", 20))
    if not 5 <= duration <= 20:
        raise RuntimeError(f"Invalid video duration: {duration}s. Cloudflare FLUX 3 Video supports 5–20 seconds.")

    reference_image = (
        os.environ.get("CF_CHARACTER_REFERENCE_IMAGE", "").strip()
        or str(config.get("character_reference_image", "")).strip()
        or CHARACTER_REFERENCE_DEFAULT
    )
    if not reference_image.startswith("https://"):
        raise RuntimeError("Character reference configuration error: reference image must be a public HTTPS URL.")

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
    print(
        f"[VIDEO] Starting Cloudflare generation | model={model} | mode=image-to-video "
        f"| duration={duration}s | format=9:16 HD",
        flush=True
    )

    for attempt in range(1, 4):
        try:
            response = requests.post(endpoint, headers=headers, json=body, timeout=(30, 900))
            if response.status_code == 402:
                detail = _cloudflare_error(response)
                raise RuntimeError(
                    "CLOUDFLARE BILLING REQUIRED (HTTP 402). Cloudflare rejected the request "
                    "before generating a video. Check the Cloudflare account's Workers AI "
                    "billing/payment method, available credits and account limits, then rerun. "
                    f"Provider detail: {detail}"
                )
            if response.status_code == 404:
                raise RuntimeError(
                    f"CLOUDFLARE MODEL OR ENDPOINT NOT FOUND (HTTP 404). Verify model '{model}', "
                    f"account ID and endpoint. Provider detail: {_cloudflare_error(response)}"
                )
            if response.status_code in (400, 401, 403):
                raise RuntimeError(
                    f"CLOUDFLARE REQUEST/AUTHORIZATION ERROR (HTTP {response.status_code}). "
                    "Check the model input parameters and ensure CF_API_TOKEN has permission "
                    f"to run Workers AI. Provider detail: {_cloudflare_error(response)}"
                )
            if response.status_code == 429 or response.status_code >= 500:
                detail = _cloudflare_error(response)
                if attempt < 3:
                    delay = attempt * 15
                    print(
                        f"[VIDEO][RETRY] Temporary Cloudflare error HTTP {response.status_code} "
                        f"(attempt {attempt}/3). Waiting {delay}s. Detail: {detail}",
                        flush=True
                    )
                    time.sleep(delay)
                    continue
                raise RuntimeError(
                    f"Cloudflare remained unavailable after 3 attempts (HTTP {response.status_code}). "
                    f"Provider detail: {detail}"
                )
            response.raise_for_status()
            payload = response.json()
            if payload.get("success") is False or payload.get("errors"):
                raise RuntimeError(
                    "Cloudflare returned an API-level generation error: "
                    + json.dumps(payload.get("errors", payload), ensure_ascii=False)[:1500]
                )
            video_url = (payload.get("result") or {}).get("video")
            if not video_url:
                raise RuntimeError(
                    "Cloudflare request completed but returned no video URL. Response: "
                    + json.dumps(payload, ensure_ascii=False)[:1200]
                )

            print("[VIDEO] Generation accepted. Downloading the returned MP4...", flush=True)
            download = requests.get(video_url, timeout=(30, 600))
            download.raise_for_status()
            if len(download.content) < 50000:
                raise RuntimeError(
                    f"Cloudflare video download was unexpectedly small ({len(download.content)} bytes)."
                )
            output_path.parent.mkdir(parents=True, exist_ok=True)
            output_path.write_bytes(download.content)
            probe = subprocess.run(
                ["ffprobe", "-v", "error", "-select_streams", "v:0",
                 "-show_entries", "stream=codec_type", "-of", "csv=p=0", str(output_path)],
                capture_output=True, text=True
            )
            if probe.returncode != 0 or "video" not in probe.stdout:
                output_path.unlink(missing_ok=True)
                raise RuntimeError(
                    "Downloaded file is not a valid video MP4. "
                    f"ffprobe detail: {probe.stderr[:1000]}"
                )
            print(f"[VIDEO][SUCCESS] MP4 generated and validated: {output_path}", flush=True)
            return output_path
        except requests.RequestException as exc:
            detail = f"{type(exc).__name__}: {exc}"
            if attempt < 3:
                delay = attempt * 15
                print(
                    f"[VIDEO][RETRY] Network/provider connection error "
                    f"(attempt {attempt}/3). Waiting {delay}s. {detail}",
                    flush=True
                )
                time.sleep(delay)
            else:
                raise RuntimeError(
                    f"Cloudflare network request failed after 3 attempts: {detail}"
                ) from exc

    raise RuntimeError("Cloudflare video generation stopped unexpectedly.")
