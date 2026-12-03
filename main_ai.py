import json
import os
import random
import re
from datetime import datetime, timezone
from pathlib import Path

import requests

from scripts.generate_video import generate_text_to_video

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "output"
OUT.mkdir(exist_ok=True)

# Fixed recurring character identity; keep this design unchanged across videos.
CHARACTER_BIBLE = (
    "RECURRING MAIN CHARACTER — the same small, charming storybook boy in every video: "
    "a large round youthful head, warm pale skin, large simple dark expressive eyes, "
    "a tiny nose and subtle mouth, and abundant messy, fluffy dark-brown tousled hair "
    "with loose curls and tufts. He always wears the same loose cream/beige "
    "long-sleeved oversized top, slim very dark brown/charcoal trousers, and simple "
    "clean white sneakers. His neck is completely bare: absolutely no scarf or "
    "neckwear. No hats, glasses, jewellery, bags, or extra accessories. Keep his "
    "face, eye style, hair silhouette, skin tone, clothing, shoe design, body "
    "proportions, and overall silhouette identical. Only pose, expression, gesture, "
    "and action may change. Never redesign, age, replace, or restyle him."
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
    endpoint = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
    request_text = f"""
Choose ONE compelling, original short-video topic from this list. You are responsible for selecting the topic.
Then write ONE detailed, production-ready text-to-video prompt for Cloudflare FLUX 3 Video.
The finished video must be a coherent, visually engaging vertical 9:16 short, exactly 20 seconds.
The recurring main character MUST match this fixed design exactly: {CHARACTER_BIBLE}
Include the complete character description explicitly in the returned video_prompt. Preserve the same identity, face, hair, proportions, and outfit from the first frame to the last frame and across every new video. Do not substitute or redesign the character.
Describe the subject, setting, action and motion over time, camera movement, lighting, visual style,
and a clear beginning, development and ending. Do not ask for images or reference frames.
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
    response = requests.post(endpoint, headers={"x-goog-api-key": api_key},
                             json=payload, timeout=(15, 120))
    response.raise_for_status()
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
    return topic, prompt, model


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
