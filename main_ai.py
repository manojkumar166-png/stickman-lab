import json
import os
import random
import re
import time
from datetime import datetime, timezone
from pathlib import Path

import requests

from scripts.generate_video import generate_text_to_video

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "output"
OUT.mkdir(exist_ok=True)

# This is the established Stickman Lab character from stickman-films/latest/preview-01.jpg.
CHARACTER_BIBLE = (
    "THE SAME RECURRING STICKMAN LAB CHARACTER: a minimalist, flat 2D cartoon "
    "boy with an oversized smooth pale-cream circular bald head (no hair), tiny "
    "dark round dot eyes, short dark eyebrows, a tiny simple muted-brown straight "
    "mouth, and no detailed nose. He has a simple rounded coral-red/orange tunic "
    "torso with short rounded arms, slim dark navy-blue legs, and small dark navy "
    "shoes. Keep the exact same circular head shape and size, face spacing, "
    "eyebrows, eye and mouth style, cream skin tone, coral-red tunic, navy legs "
    "and shoes, flat-vector 2D illustration style, and body proportions in every "
    "video. No hair, no scarf, no neckwear, no hats, no glasses, no jewellery, "
    "and no extra accessories. Props may appear only when the story requires "
    "them and must not become part of his permanent design. Only pose, facial "
    "expression, and action may change. Never redesign or replace him."
)


def choose_topic_and_prompt():
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        raise RuntimeError("GEMINI_API_KEY is required. Gemini is the only topic and prompt planner.")

    topics_file = ROOT / "topics.txt"
    if not topics_file.is_file():
        raise RuntimeError("topics.txt is missing.")

    ideas = [line.strip() for line in topics_file.read_text(encoding="utf-8").splitlines()
             if line.strip() and not line.lstrip().startswith("#")]
    if not ideas:
        raise RuntimeError("topics.txt contains no topic ideas.")

    history_file = ROOT / "topic_history.json"
    try:
        history = json.loads(history_file.read_text(encoding="utf-8")) if history_file.exists() else []
    except (OSError, ValueError):
        history = []
    if not isinstance(history, list):
        history = []
    unused = [topic for topic in ideas if topic.casefold() not in {str(x).casefold() for x in history}]
    choices = unused or ideas

    category = os.environ.get("STORY_CATEGORY", "random").strip()
    if category and category != "random":
        choices = [topic for topic in choices if category.casefold() in topic.casefold()] or choices

    model = os.environ.get("GEMINI_MODEL", "gemini-3.8-flash").strip()
    endpoint_template = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
    request_text = f"""
Choose ONE compelling, original short-video topic from this list. You are responsible for selecting the topic.
Then write ONE detailed, production-ready image-to-video prompt for Cloudflare FLUX 3 Video, using the supplied fixed character reference image as the opening frame.
The finished video must be a coherent, visually engaging vertical 9:16 short, exactly 20 seconds.
The recurring main character MUST match this fixed design exactly: {CHARACTER_BIBLE}
Include the complete character description explicitly in the returned video_prompt. Preserve the same identity, face, proportions, and outfit from the reference frame through the last frame and across every new video. Do not substitute or redesign the character.
Describe the subject, setting, action and motion over time, camera movement, lighting, visual style,
and a clear beginning, development and ending. Continue naturally from the supplied opening reference frame; do not describe a different character or change the character design.
Do not include subtitles, captions, title cards, logos, watermarks or instructions for editing.
Return JSON only with exactly these string fields: topic, video_prompt.
Topic options:
{json.dumps(choices[:100], ensure_ascii=False)}
Previously used topics to avoid:
{json.dumps(history[-150:], ensure_ascii=False)}
"""
    payload = {
        "contents": [{"role": "user", "parts": [{"text": request_text}]}],
        "generationConfig": {"temperature": 0.8, "responseMimeType": "application/json"}
    }
    # A 503 is usually a temporary Gemini capacity/service issue. Retry with
    # exponential backoff, then try supported Flash fallbacks if the primary
    # model remains unavailable.
    fallback_models = [model]
    for fallback in ("gemini-3.7-flash", "gemini-3.6-flash"):
        if fallback not in fallback_models:
            fallback_models.append(fallback)

    response = None
    active_model = model
    last_error = None
    for candidate_model in fallback_models:
        endpoint = endpoint_template.format(model=candidate_model)
        for attempt in range(1, 4):
            try:
                response = requests.post(
                    endpoint,
                    headers={"x-goog-api-key": api_key},
                    json=payload,
                    timeout=(15, 120)
                )
                if response.status_code == 429 or response.status_code in (500, 502, 503, 504):
                    last_error = f"Gemini {candidate_model} returned HTTP {response.status_code}: {response.text[:800]}"
                    if attempt < 3:
                        delay = 5 * (2 ** (attempt - 1))
                        print(f"{last_error}. Retrying in {delay}s.", flush=True)
                        time.sleep(delay)
                        continue
                    break
                response.raise_for_status()
                active_model = candidate_model
                last_error = None
                break
            except requests.RequestException as exc:
                last_error = f"Gemini {candidate_model} request failed: {exc}"
                if attempt < 3:
                    delay = 5 * (2 ** (attempt - 1))
                    print(f"{last_error}. Retrying in {delay}s.", flush=True)
                    time.sleep(delay)
                else:
                    break
        if last_error is None:
            break
        print(f"Trying Gemini fallback model after: {last_error}", flush=True)

    if last_error is not None or response is None:
        raise RuntimeError(
            "Gemini topic/prompt generation failed after retries on "
            + ", ".join(fallback_models) + ". Last error: " + str(last_error)
        )
    data = response.json()
    candidates = data.get("candidates") or []
    if not candidates:
        raise RuntimeError(f"Gemini returned no candidate: {json.dumps(data)[:1000]}")
    raw = "".join(part.get("text", "") for part in candidates[0].get("content", {}).get("parts", []))
    result = json.loads(raw)
    topic = str(result.get("topic", "")).strip()
    prompt = str(result.get("video_prompt", "")).strip()
    if not topic or len(prompt) < 40:
        raise RuntimeError("Gemini must return a topic and a detailed video_prompt.")
    return topic, prompt, active_model


def send_video_to_telegram(video_path: Path, topic: str) -> None:
    """Send the finished MP4 to the configured Telegram chat."""
    bot_token = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
    chat_id = os.environ.get("TELEGRAM_CHAT_ID", "").strip()
    if not bot_token or not chat_id:
        raise RuntimeError("TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID are required to deliver the video.")

    endpoint = f"https://api.telegram.org/bot{bot_token}/sendVideo"
    caption = f"🎬 {topic}"[:1024]
    with video_path.open("rb") as video_file:
        response = requests.post(
            endpoint,
            data={"chat_id": chat_id, "caption": caption, "supports_streaming": "true"},
            files={"video": (video_path.name, video_file, "video/mp4")},
            timeout=(30, 600)
        )
    response.raise_for_status()
    result = response.json()
    if not result.get("ok"):
        raise RuntimeError(f"Telegram delivery failed: {json.dumps(result)[:1200]}")
    print(f"TELEGRAM_SENT_CHAT={chat_id}", flush=True)


def main():
    config = json.loads((ROOT / "config.json").read_text(encoding="utf-8"))
    topic, video_prompt, model = choose_topic_and_prompt()
    run_key = datetime.now(timezone.utc).strftime("%Y%m%d-%H%M%S")
    slug = re.sub(r"[^a-z0-9]+", "-", topic.lower()).strip("-")[:70] or "ai-video"
    prompt_record = {
        "topic": topic,
        "video_prompt": video_prompt,
        "gemini_model": model,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    (OUT / f"prompt-{run_key}.json").write_text(
        json.dumps(prompt_record, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    video_path = OUT / f"{slug}-{run_key}.mp4"
    generate_text_to_video(video_prompt, video_path, config)
    send_video_to_telegram(video_path, topic)
    history_file = ROOT / config.get("topic_history_file", "topic_history.json")
    try:
        history = json.loads(history_file.read_text(encoding="utf-8")) if history_file.exists() else []
    except (OSError, ValueError):
        history = []
    if not isinstance(history, list):
        history = []
    history.append(topic)
    history_file.write_text(json.dumps(history[-200:], ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"TOPIC={topic}", flush=True)
    print(f"VIDEO_PATH={video_path}", flush=True)


if __name__ == "__main__":
    main()
