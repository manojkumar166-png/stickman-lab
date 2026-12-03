import os, json, random, time, re
from difflib import SequenceMatcher
from pathlib import Path

import requests

try:
    from .browser_story_fallback import generate_story_anonymously
except ImportError:
    from browser_story_fallback import generate_story_anonymously


class PermanentProviderError(RuntimeError):
    """A non-retryable provider response such as HTTP 400 or 404."""

# Broad categories are deliberately mixed so consecutive videos explore
# different areas of science while keeping the simple question-led style.
TOPIC_CATEGORIES = [
    "space and astronomy",
    "Earth, oceans and weather",
    "animals and nature",
    "plants and ecosystems",
    "human body and senses",
    "brain, memory and behavior",
    "physics, forces and motion",
    "light, sound and color",
    "chemistry and everyday materials",
    "technology and engineering",
    "time, energy and the universe",
]


PROVIDER_CONFIG = {
    "OVH": ("https://oai.endpoints.kepler.ai.cloud.ovh.net/v1", "", "gpt-oss-20b"),
    "Kilo": ("https://api.kilo.ai/api/gateway", "KILO_API_KEY", "kilo-auto/free"),
    "OpenRouter": ("https://openrouter.ai/api/v1", "OPENROUTER_API_KEY", "openrouter/free"),
    "Groq": ("https://api.groq.com/openai/v1", "GROQ_API_KEY", ""),
}


def _call_openai_compatible(provider, model, prompt, attempts=1):
    """Call a configured OpenAI-compatible provider with bounded retries."""
    if provider not in PROVIDER_CONFIG:
        raise ValueError(f"Unsupported backup provider: {provider}")
    base_url, key_env, _ = PROVIDER_CONFIG[provider]
    headers = {"Content-Type": "application/json"}
    api_key = os.environ.get(key_env, "").strip() if key_env else ""
    if provider == "OpenRouter" and not api_key:
        raise RuntimeError("OpenRouter is not configured; missing OPENROUTER_API_KEY")
    if api_key:
        headers["Authorization"] = f"Bearer {api_key}"
    elif provider == "Kilo":
        # Kilo explicitly supports anonymous access to its free model pool.
        headers["Authorization"] = "Bearer anonymous"
    if provider == "OpenRouter":
        headers["HTTP-Referer"] = "https://github.com/manojkumar166-png/stickman-lab"
        headers["X-Title"] = "Free Animated 3D Explainer"
    messages = [
        {"role": "system", "content": (
            "Return exactly one valid JSON object matching the requested schema. "
            "Do not use Markdown fences or add commentary."
        )},
        {"role": "user", "content": prompt},
    ]
    url = base_url.rstrip("/") + "/chat/completions"
    request_bodies = [
        {"model": model, "messages": messages, "temperature": 0.7, "max_tokens": 12000},
        {"model": model, "messages": messages},
    ]
    last_error = None
    for attempt in range(1, attempts + 1):
        try:
            response = None
            for variant_index, body in enumerate(request_bodies):
                response = requests.post(url, headers=headers, json=body, timeout=(5, 45))
                if response.status_code == 400 and variant_index == 0:
                    # Some free-tier models reject optional sampling parameters.
                    continue
                if response.status_code in (408, 425, 429, 500, 502, 503, 504):
                    raise RuntimeError(f"{provider} HTTP {response.status_code}: {response.text[:700]}")
                if not response.ok:
                    message = f"{provider} HTTP {response.status_code}: {response.text[:700]}"
                    if 400 <= response.status_code < 500:
                        raise PermanentProviderError(message)
                    raise RuntimeError(message)
                break
            if response is None or not response.ok:
                raise RuntimeError(f"{provider} returned no successful response")
            payload = response.json()
            choices = payload.get("choices") or []
            message = choices[0].get("message", {}) if choices else {}
            content = message.get("content", "")
            if isinstance(content, list):
                content = "".join(part.get("text", "") for part in content if isinstance(part, dict))
            if not isinstance(content, str) or not content.strip():
                raise RuntimeError(f"{provider} returned an empty completion")
            print(f"Story planner active: {provider}/{model}", flush=True)
            return {"candidates": [{"content": {"parts": [{"text": content}]}}]}
        except PermanentProviderError:
            raise
        except Exception as exc:
            last_error = exc
            print(f"{provider} attempt {attempt}/{attempts} failed: {type(exc).__name__}: {exc}", flush=True)
            if attempt < attempts:
                retry_after = None
                if response is not None:
                    try:
                        retry_after = float(response.headers.get("Retry-After", ""))
                    except (TypeError, ValueError):
                        retry_after = None
                delay = min(90, max(retry_after or 0, 4 * (2 ** (attempt - 1))))
                print(f"{provider}/{model} busy or temporarily unavailable; retrying in {delay:.0f}s.", flush=True)
                time.sleep(delay)
    raise RuntimeError(f"{provider} failed after {attempts} attempts: {last_error}") from last_error


def _call_gemini(api_key, model, prompt, attempts=3):
    """Call Gemini with a configurable, bounded retry count."""
    if not api_key:
        raise RuntimeError("GEMINI_API_KEY is not configured")
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
    headers = {"x-goog-api-key": api_key, "Content-Type": "application/json"}
    body = {
        "contents": [{"role": "user", "parts": [{"text": prompt}]}],
        "systemInstruction": {"parts": [{"text": (
            "Return exactly one valid JSON object matching the requested schema. "
            "Do not use Markdown fences or add commentary."
        )}]},
        "generationConfig": {
            "temperature": 0.7,
            "maxOutputTokens": 12000,
            "responseMimeType": "application/json",
        },
    }
    last_error = None
    for attempt in range(1, attempts + 1):
        try:
            response = requests.post(url, headers=headers, json=body, timeout=(5, 45))
            if response.status_code in (408, 425, 429, 500, 502, 503, 504):
                retry_after = None
                try:
                    retry_after = float(response.headers.get("Retry-After", ""))
                except (TypeError, ValueError):
                    pass
                delay = min(90, max(retry_after or 0, 4 * (2 ** (attempt - 1))))
                raise RuntimeError(f"Gemini HTTP {response.status_code}; retry after {delay:.0f}s: {response.text[:500]}")
            if not response.ok:
                raise PermanentProviderError(f"Gemini HTTP {response.status_code}: {response.text[:500]}")
            payload = response.json()
            candidates = payload.get("candidates") or []
            if not candidates:
                raise RuntimeError(f"Gemini returned no candidates: {str(payload)[:500]}")
            print(f"Story planner active: Gemini/{model} (attempt {attempt}/{attempts})", flush=True)
            return {"candidates": candidates}
        except PermanentProviderError:
            raise
        except Exception as exc:
            last_error = exc
            print(f"Gemini attempt {attempt}/{attempts} failed: {type(exc).__name__}: {exc}", flush=True)
            if attempt < attempts:
                match = re.search(r"retry after ([0-9.]+)s", str(exc), re.I)
                delay = min(90, float(match.group(1))) if match else min(90, 4 * (2 ** (attempt - 1)))
                print(f"Gemini/{model} temporarily busy; waiting {delay:.0f}s before retry.", flush=True)
                time.sleep(delay)
    raise RuntimeError(f"Gemini failed after {attempts} attempts: {last_error}") from last_error


def _call_story_model(api_key, model, prompt):
    """Repair a story using the same keyless provider that generated it."""
    if ":" not in model:
        raise RuntimeError("Offline fallback does not make remote repair calls")
    provider, provider_model = model.split(":", 1)
    if provider == "Gemini":
        return _call_gemini(api_key, provider_model, prompt)
    return _call_openai_compatible(provider, provider_model, prompt, attempts=1)


def _prompt_provider_models(api_key, config):
    """Discover current text models, then append cached and built-in safe fallbacks."""
    defaults = {
        "Gemini": [str(config.get("gemini_model") or "gemini-3.8-flash")],
        "OVH": ["gpt-oss-20b"],
        "Kilo": ["kilo-auto/free"],
        "OpenRouter": ["openrouter/free"],
        "Groq": [os.environ.get("GROQ_MODEL", "").strip()],
    }
    discovered = {name: [] for name in defaults}

    def read_catalogue(url, headers=None, params=None):
        try:
            response = requests.get(url, headers=headers or {}, params=params or {}, timeout=(5, 15))
            response.raise_for_status()
            payload = response.json()
            entries = payload if isinstance(payload, list) else payload.get("data", payload.get("models", []))
            return entries if isinstance(entries, list) else []
        except Exception as exc:
            print(f"Live model catalogue unavailable at {url}: {type(exc).__name__}: {exc}", flush=True)
            return []

    if api_key:
        entries = read_catalogue(
            "https://generativelanguage.googleapis.com/v1beta/models",
            params={"key": api_key, "pageSize": 1000},
        )
        for item in entries:
            if not isinstance(item, dict) or "generateContent" not in (item.get("supportedGenerationMethods") or []):
                continue
            name = str(item.get("name", "")).removeprefix("models/")
            low = name.lower()
            if "flash" in low and not any(x in low for x in ("tts", "image", "embedding", "live", "transcribe")):
                discovered["Gemini"].append(name)
        discovered["Gemini"].sort(key=lambda name: (0 if "lite" in name.lower() else 1, "preview" in name.lower(), name))

    entries = read_catalogue("https://ai-gateway.kilo.ai/api/v1/models")
    for item in entries:
        if isinstance(item, dict) and isinstance(item.get("id"), str):
            model_id = item["id"]
            pricing = item.get("pricing") or {}
            try:
                free = (float(pricing.get("prompt", pricing.get("input", 1)) or 0) == 0
                        and float(pricing.get("completion", pricing.get("output", 1)) or 0) == 0)
            except (TypeError, ValueError):
                free = False
            if free or model_id == "kilo-auto/free" or model_id.endswith(":free"):
                if not any(x in model_id.lower() for x in ("embed", "rerank", "tts", "image", "transcribe")):
                    discovered["Kilo"].append(model_id)

    entries = read_catalogue("https://catalog.endpoints.ai.ovh.net/rest/v1/models_v2")
    for item in entries:
        if not isinstance(item, dict) or item.get("available") is not True:
            continue
        model_id = item.get("id")
        if not isinstance(model_id, str):
            continue
        metadata = item.get("metadata") or {}
        capabilities = (metadata.get("model_specs") or {}).get("capabilities") or {}
        output = capabilities.get("output_modality") or []
        if isinstance(output, str):
            output = [output]
        if not output or any("text" in str(value).lower() for value in output):
            discovered["OVH"].append(model_id)

    openrouter_key = os.environ.get("OPENROUTER_API_KEY", "").strip()
    if openrouter_key:
        entries = read_catalogue(
            "https://openrouter.ai/api/v1/models",
            headers={"Authorization": f"Bearer {openrouter_key}"},
            params={"output_modalities": "text"},
        )
        for item in entries:
            if isinstance(item, dict) and isinstance(item.get("id"), str):
                model_id = item["id"]
                if model_id.endswith(":free"):
                    discovered["OpenRouter"].append(model_id)

    groq_key = os.environ.get("GROQ_API_KEY", "").strip()
    if groq_key:
        entries = read_catalogue(
            "https://api.groq.com/openai/v1/models",
            headers={"Authorization": f"Bearer {groq_key}"},
        )
        for item in entries:
            if isinstance(item, dict) and isinstance(item.get("id"), str):
                model_id = item["id"]
                if item.get("active", True) is not False and not any(
                    token in model_id.lower() for token in ("whisper", "speech", "guard", "embedding", "playai")
                ):
                    discovered["Groq"].append(model_id)

    registry_path = Path(__file__).resolve().parents[1] / "story-model-registry.json"
    try:
        registry = json.loads(registry_path.read_text(encoding="utf-8"))
        providers = registry.get("providers", {})
        if isinstance(providers, dict):
            for provider, candidates in providers.items():
                if provider in defaults and isinstance(candidates, list):
                    defaults[provider] = [item.strip() for item in candidates
                                          if isinstance(item, str) and item.strip()] + defaults[provider]
    except (OSError, ValueError, TypeError):
        print("Shared model registry unavailable; using live catalogues and built-in defaults.", flush=True)

    models = []
    for provider in ("Gemini", "OVH", "Kilo", "OpenRouter", "Groq"):
        candidates = list(dict.fromkeys(discovered[provider] + defaults[provider]))
        if provider == "Gemini" and not api_key:
            continue
        if provider == "OpenRouter" and not openrouter_key:
            continue
        if provider == "Groq" and not groq_key:
            continue
        models.extend((provider, model) for model in candidates if model)
        print(f"{provider} model candidates: {len(candidates)} (live + fallback).", flush=True)
    return list(dict.fromkeys(models))


def _rewrite_user_prompt(original_prompt, api_key, config):
    """Improve a manually supplied prompt; always fall back safely to the original."""
    original_prompt = str(original_prompt or "").strip()
    if not original_prompt:
        return ""
    if len(original_prompt) > 12000:
        print("Run prompt exceeds 12,000 characters; trimming it before provider requests.", flush=True)
        original_prompt = original_prompt[:12000]
    rewrite_request = f"""
Rewrite the user's video-generation prompt so it is clear, specific, actionable,
and optimized for an engaging educational animated explainer. Preserve the user's
subject, intent, constraints, audience, and any requested style. Do not invent a
different topic or add unsupported factual claims. Keep it concise (under 1200 words).
Return JSON only: {{"rewritten_prompt":"..."}}

USER PROMPT:
{original_prompt}
"""
    for provider, model in _prompt_provider_models(api_key, config):
        try:
            if provider == "Gemini":
                data = _call_gemini(api_key, model, rewrite_request)
            else:
                data = _call_openai_compatible(provider, model, rewrite_request, attempts=1)
            parsed = _decode_json_object(_response_text(data))
            rewritten = parsed.get("rewritten_prompt")
            if not isinstance(rewritten, str):
                raise ValueError("response is missing the rewritten_prompt string")
            rewritten = rewritten.strip()
            if len(rewritten) < 12 or len(rewritten) > 12000:
                raise ValueError("rewritten prompt is empty or outside the allowed length")
            print(f"Prompt rewrite succeeded with {provider}/{model}.", flush=True)
            return rewritten
        except Exception as exc:
            print(
                f"Prompt rewrite via {provider}/{model} failed; trying next provider: "
                f"{type(exc).__name__}: {str(exc)[:350]}",
                flush=True,
            )
    print("WARNING: Prompt rewrite providers all failed; using the original user prompt.", flush=True)
    return original_prompt


def _response_text(data):
    candidates = data.get("candidates") or []
    parts = candidates[0].get("content", {}).get("parts", []) if candidates else []
    return "".join(part.get("text", "") for part in parts if isinstance(part, dict))


def _decode_json_object(raw):
    """Decode a JSON object even when a provider wraps it in a Markdown fence."""
    raw = str(raw or "").strip()
    if raw.startswith("```"):
        raw = raw.split("\n", 1)[-1]
        if raw.endswith("```"):
            raw = raw[:-3].strip()
    start = raw.find("{")
    if start < 0:
        raise ValueError("completion did not contain a JSON object")
    value, _ = json.JSONDecoder().raw_decode(raw, start)
    if not isinstance(value, dict):
        raise ValueError("completion JSON root was not an object")
    return value


def _parse_story_json(raw):
    """Parse a full story or salvage every complete scene from a truncated JSON reply."""
    try:
        return _decode_json_object(raw)
    except (ValueError, json.JSONDecodeError):
        decoder = json.JSONDecoder()
        text = str(raw or "")
        recovered = {}
        for field in ("topic", "description"):
            match = re.search(r'"' + field + r'"\s*:\s*', text)
            if match:
                try:
                    value, _ = decoder.raw_decode(text, match.end())
                    recovered[field] = value
                except (ValueError, json.JSONDecodeError):
                    pass

        scene_match = re.search(r'"scenes"\s*:\s*\[', text)
        if scene_match:
            cursor = scene_match.end()
            scenes = []
            while cursor < len(text):
                while cursor < len(text) and (text[cursor].isspace() or text[cursor] == ','):
                    cursor += 1
                if cursor >= len(text) or text[cursor] == ']':
                    break
                try:
                    item, next_cursor = decoder.raw_decode(text, cursor)
                except (ValueError, json.JSONDecodeError):
                    break
                if not isinstance(item, dict):
                    break
                scenes.append(item)
                cursor = next_cursor
            if scenes:
                recovered["scenes"] = scenes
                if recovered.get("topic"):
                    print(
                        f"Recovered {len(scenes)} complete scenes from a truncated model response; "
                        "the missing scenes will be regenerated.",
                        flush=True,
                    )
                    return recovered
        raise ValueError("model response was malformed or truncated and contained no recoverable story") from None



def _repair_missing_scenes(api_key, model, story, desired_count):
    """Repair a partial story in small batches; never discard its completed scenes."""
    scenes = story.get("scenes")
    if not isinstance(scenes, list):
        return False
    if len(scenes) > desired_count:
        story["scenes"] = scenes[:desired_count]
        return True

    batch_number = 0
    while len(scenes) < desired_count:
        batch_number += 1
        missing = min(8, desired_count - len(scenes))
        prompt = f"""
Continue this original, narration-free emotional storybook video as a seamless continuation.
Topic: {story.get("topic", "")}
Description: {story.get("description", "")}
The story currently has {len(scenes)} complete scenes and needs exactly {missing} additional scenes in this batch.
The final existing scenes are:
{json.dumps(scenes[-5:], ensure_ascii=False)}
Return ONLY valid JSON in this shape: {{"scenes":[{{"title":"short heading","narration":"","visual":"drawable cartoon scene without text","teaching_method":"visual storytelling","example_or_demonstration":"specific example that advances the explanation","background":"sky, home, forest, city, bedroom, park, street, beach, mountain, or cafe","action":"explain, walk, point, run, think, surprised, celebrate, observe","factual_claims":[{"claim":"specific checkable factual statement","sources":["https://reliable-source.example/page"]}]}}]}}
Return exactly {missing} new scenes. Do not repeat earlier explanations. Keep the narration factually careful and make the final scene of the whole story a memorable conclusion.
"""
        batch_added = False
        for attempt in range(1, 2):
            try:
                data = _call_story_model(api_key, model, prompt)
                addition = _decode_json_object(_response_text(data))
                new_scenes = addition.get("scenes", [])
                if not isinstance(new_scenes, list) or not new_scenes:
                    raise ValueError("repair response contained no scene list")
                accepted = [
                    item for item in new_scenes
                    if isinstance(item, dict)
                    and isinstance(item.get("visual"), str)
                    and item.get("visual", "").strip()
                ]
                if not accepted:
                    raise ValueError("repair response contained no complete scene records")
                scenes.extend(accepted[:missing])
                story["scenes"] = scenes
                print(
                    f"Scene repair batch {batch_number}: added {min(len(accepted), missing)} "
                    f"scenes; {len(scenes)}/{desired_count} complete.",
                    flush=True,
                )
                batch_added = True
                break
            except Exception as exc:
                print(
                    f"Scene repair batch {batch_number}, attempt {attempt}/1 failed: {exc}",
                    flush=True,
                )

        if not batch_added:
            return False
    return len(story.get("scenes", [])) == desired_count


def _normalise_topic(value):
    value = re.sub(r"[^a-z0-9 ]+", " ", str(value).lower())
    return " ".join(value.split())


def _is_repeat(candidate, history):
    candidate_norm = _normalise_topic(candidate)
    if not candidate_norm:
        return True
    candidate_words = set(candidate_norm.split())
    for previous in history:
        previous_norm = _normalise_topic(previous)
        if not previous_norm:
            continue
        if candidate_norm == previous_norm:
            return True
        if SequenceMatcher(None, candidate_norm, previous_norm).ratio() >= 0.88:
            return True
        previous_words = set(previous_norm.split())
        union = candidate_words | previous_words
        if union and len(candidate_words & previous_words) / len(union) >= 0.78:
            return True
    return False


def _read_history(path):
    if not path.exists():
        return []
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        if isinstance(data, list):
            return [str(item).strip() for item in data if str(item).strip()]
        print("Topic history has an unexpected format; starting with an empty history.")
    except (OSError, json.JSONDecodeError) as exc:
        raise RuntimeError(f"Could not safely read topic history at {path}: {exc}") from exc
    return []


def generate_story(root: Path, config: dict) -> dict:
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    print("Story order: Gemini -> OVH -> Kilo -> OpenRouter -> Groq; each provider retries temporary busy responses. No offline story fallback is used.", flush=True)

    topics_path = root / "topics.txt"
    if not topics_path.is_file():
        raise RuntimeError(f"Topic reference file is missing: {topics_path}")
    category_aliases = {
        "random": None,
        "family": {"love and family"},
        "funny": {"funny and relatable"},
        "motivate": {"motivation"},
        "happy": {"happy"},
        "friendship": {"friendship"},
        "self-care": {"self-care and mental health"},
    }
    requested_category = os.environ.get("STORY_CATEGORY", "random").strip().lower() or "random"
    if requested_category not in category_aliases:
        raise RuntimeError(f"Unknown STORY_CATEGORY: {requested_category}")
    topic_groups = {}
    active_heading = "uncategorized"
    for line in topics_path.read_text(encoding="utf-8").splitlines():
        value = line.strip()
        if not value:
            continue
        if value.startswith("#"):
            active_heading = value.lstrip("#").strip().lower()
            continue
        topic_groups.setdefault(active_heading, []).append(value)
    all_topics = [topic for group in topic_groups.values() for topic in group]
    allowed_groups = category_aliases[requested_category]
    if allowed_groups is None:
        topics = all_topics
    else:
        topics = [topic for heading, group in topic_groups.items() if heading in allowed_groups for topic in group]
    if not topics:
        raise RuntimeError(f"topics.txt has no topics for selected category: {requested_category}")

    history_path = root / config.get("topic_history_file", "topic_history.json")
    history = _read_history(history_path)
    # Use every curated topic in the selected category first. Once exhausted,
    # Gemini creates fresh topics that match the same examples and category.
    unused_topics = [topic for topic in topics if not _is_repeat(topic, history)]
    curated_topics_exhausted = not unused_topics
    selected_topic = random.choice(unused_topics) if unused_topics else ""
    selected_category_label = requested_category if requested_category != "random" else "random category selection"
    if curated_topics_exhausted:
        print(f"All curated topics for '{selected_category_label}' have been used; switching to AI-created topics in the same style.", flush=True)
    else:
        print(f"Selected unused curated topic from topics.txt: {selected_topic}", flush=True)
    examples = "\n".join(f"- {topic}" for topic in topics)
    recent_history = history[-150:]
    data = None
    used_model = None
    story = None
    last_duplicate = None
    last_scene_count = None
    desired_scene_count = int(config.get("scene_count", 48))
    target_duration_seconds = int(config.get("video_duration_seconds", max(1, int(config.get("target_minutes", 8))) * 60))
    target_minutes = max(1, int(round(target_duration_seconds / 60)))
    target_words_low = max(20, int(target_duration_seconds * 1.5))
    target_words_high = max(target_words_low + 10, int(target_duration_seconds * 2))

    # This repository produces short-form emotional/storybook videos.
    niche = str(config.get("content_niche", "original emotional story")).strip() or "original emotional story"
    niche = niche[:80]

    # Preserve the supplied prompt directly; a separate rewrite pass adds latency.
    user_prompt = str(os.environ.get("STORY_PROMPT", "") or "").strip()[:12000]
    if user_prompt:
        print("A manual workflow prompt will guide the generated story.", flush=True)

    for generation_attempt in range(3):
        category = selected_category_label
        print(f"Creative direction ({generation_attempt + 1}/3): {category}", flush=True)
        user_prompt_section = (
            "USER'S RUN-SPECIFIC PROMPT — treat this as the controlling creative brief. "
            "Preserve its intent.\\n" + user_prompt + "\\n"
            if user_prompt else ""
        )
        if curated_topics_exhausted:
            topic_selection_instruction = (
                f"The curated topics for the selected category '{selected_category_label}' have all been used. "
                "Invent ONE completely new topic for this run, then build the story around it. "
                "The new topic must feel like a natural next idea from the examples: short, relatable, emotionally clear, "
                f"social-media-friendly, and within the same category/style as the example topics. " if requested_category == "random" else f"social-media-friendly, and strictly within '{selected_category_label}'. "
                "Do not copy or lightly reword an example. Do not repeat or closely resemble any topic in the used-topic history. "
                "Return the newly invented topic as the story's \"topic\" value."
            )
        else:
            topic_selection_instruction = (
                f"Build the entire video around this exact unused topic idea from topics.txt: {selected_topic!r}. "
                "Keep its core meaning; you may lightly polish its wording for the final title, but do not switch topics."
            )
        if user_prompt:
            topic_selection_instruction += (
                " Also respect the user's run-specific prompt without changing the required topic phase."
            )
        prompt = f"""
Create an original, emotionally engaging short-form storybook video concept for social media. This is NOT a science explainer, lecture, or educational presentation. Tell a small, relatable visual story with a clear emotional hook, a few meaningful visual beats, and a memorable ending.

SELECTED CATEGORY: {selected_category_label}
TOPIC IDEAS FROM topics.txt FOR THIS RUN:
{examples}

TOPIC PHASE:
{"AI-INVENTED TOPIC (curated list exhausted)" if curated_topics_exhausted else "UNUSED CURATED TOPIC"}

SELECTED TOPIC FOR THIS RUN:
{selected_topic if selected_topic else "Invent one new topic in the style of the examples above."}

{topic_selection_instruction}
{user_prompt_section}
Do not copy any existing video, film, artwork, script, or creator. Invent original characters, situations, scene actions, and visual metaphors. The recurring main character must match the approved Whimsical Boy Character Storybook Sheet in every scene: a small charming storybook boy with a large round youthful head, warm pale skin, large simple dark expressive eyes, a tiny nose and subtle mouth, abundant messy/fluffy dark-brown tousled hair with loose curls and tufts, a loose cream/beige long-sleeved oversized top, a completely bare neck with NO scarf or neckwear, slim very dark brown/charcoal trousers, and simple clean white sneakers. Keep the same face, eye style, hair silhouette, skin tone, cream top, dark trousers, white sneakers, body proportions, and overall silhouette in every scene; vary only pose, expression, gesture, and action. No hats, glasses, scarves, neckwear, extra accessories, or costume changes.

Visual direction: cinematic painterly storybook illustration, beautiful atmospheric environments, expressive composition, warm natural lighting, rich but tasteful colors, emotionally legible gestures, polished high-quality art. Do not imitate the uploaded reference frame-for-frame; use it only as broad inspiration for concise visual storytelling and mood.

Audio policy: no narration, no voiceover, no dialogue, and no background music. Sound effects only; if no approved licensed SFX are supplied, the final video must remain silent. Do not rely on spoken words to communicate the story.

Avoid repeating any previously used topic or story premise:
{json.dumps(recent_history, ensure_ascii=False)}

The topic/title must clearly reflect the selected topic. Build a coherent original story that can be understood visually without narration. Scene descriptions should specify the character's action, emotion, setting, camera/composition, and visual progression. Keep any on-screen caption short, original, and emotionally resonant; do not place text inside generated image artwork.

Target duration: about {target_duration_seconds} seconds (one continuous visual scene designed to carry a 20-second animated clip). Create 3–5 original emotional on-screen captions for the story. Each caption should be concise (ideally 3–9 words), natural and emotionally resonant; avoid narration, labels, hashtags, emojis, and generic motivational clichés. Give each caption a start_seconds and end_seconds within the full video duration, in chronological order, with no overlaps and enough screen time to read. The final caption should land on the emotional ending. These captions will be burned into the final MP4. Return ONLY valid JSON with this schema:
{{
 "topic": "a concise title based on the selected topic",
 "description": "one-sentence summary of the original visual story",
 "unique_angle": "the distinctive emotional perspective of this story",
 "learning_objective": "the feeling or reflection viewers should take away",
 "audience_takeaway": "a short memorable takeaway",
 "captions": [
   {"text": "short original emotional line", "start_seconds": 0, "end_seconds": 4},
   {"text": "next story beat", "start_seconds": 4, "end_seconds": 8},
   {"text": "next story beat", "start_seconds": 8, "end_seconds": 13},
   {"text": "memorable closing line", "start_seconds": 13, "end_seconds": 20}
 ],
 "scenes": [
   {{
     "title": "short scene heading",
     "narration": "leave empty because this project has no narration",
     "visual": "a concrete cinematic storybook illustration description with the same recurring character and no text in the image",
     "teaching_method": "visual storytelling",
     "example_or_demonstration": "the emotional beat or action that advances the story",
     "background": "one of: sky, home, forest, city, bedroom, park, street, beach, mountain, cafe",
     "action": "one of: explain, walk, point, run, think, surprised, celebrate, observe",
     "factual_claims": []
   }}
 ]
}}
CRITICAL SCENE COUNT: Output exactly {desired_scene_count} scene objects. Every scene must advance the same original story; avoid repetitive filler and repeated compositions. No factual claims are required. JSON only, no Markdown fences.
"""

        data = None
        # Each provider gets bounded retries before the next discovered model is tried.
        provider_models = _prompt_provider_models(api_key, config)
        for provider, provider_model in provider_models:
            if data is not None:
                break
            if not provider_model:
                continue
            try:
                if provider == "Gemini":
                    data = _call_gemini(api_key, provider_model, prompt, attempts=3)
                else:
                    data = _call_openai_compatible(provider, provider_model, prompt, attempts=1)
                used_model = provider + ":" + provider_model
                break
            except Exception as exc:
                print(f"{provider}/{provider_model} unavailable: {type(exc).__name__}: {str(exc)[:450]}", flush=True)

        if data is None:
            continue

        try:
            raw = _response_text(data)
            candidate_story = _parse_story_json(raw)
        except (KeyError, IndexError, TypeError, ValueError, json.JSONDecodeError) as exc:
            print(
                f"Planner response was malformed/truncated on generation attempt "
                f"{generation_attempt + 1}/5: {exc}. Requesting a fresh complete story.",
                flush=True,
            )
            continue

        returned_scenes = candidate_story.get("scenes", [])
        if not isinstance(returned_scenes, list):
            last_scene_count = "invalid"
            print("Keyless provider returned an invalid scenes field; requesting a fresh story.", flush=True)
            continue
        if len(returned_scenes) != desired_scene_count:
            actual_count = len(returned_scenes)
            print(f"Keyless provider returned {actual_count} scenes; repairing to exactly {desired_scene_count}.", flush=True)
            if not _repair_missing_scenes(api_key, used_model, candidate_story, desired_scene_count):
                last_scene_count = len(candidate_story.get("scenes", []))
                print("Could not repair this story's scene count; requesting a fresh story.", flush=True)
                continue
            returned_scenes = candidate_story["scenes"]
        last_scene_count = None

        candidate_topic = str(candidate_story.get("topic", "")).strip()
        if selected_topic:
            # Preserve the exact curated phrase in history so that this
            # entry is reliably marked as used on future runs.
            candidate_topic = selected_topic
            candidate_story["topic"] = selected_topic
        if _is_repeat(candidate_topic, history):
            last_duplicate = candidate_topic or "(empty title)"
            print(f"Keyless provider returned a repeated/too-similar topic: {last_duplicate!r}; choosing another category.")
            recent_history = history[-150:] + ([last_duplicate] if last_duplicate else [])
            continue
        story = candidate_story
        break

    if story is None:
        print(
            "All API providers and five story attempts failed; trying anonymous public AI chat websites.",
            flush=True,
        )

        def validate_browser_story(raw):
            candidate = _parse_story_json(raw)
            browser_scenes = candidate.get("scenes")
            if not isinstance(browser_scenes, list) or len(browser_scenes) != desired_scene_count:
                raise ValueError(
                    f"expected exactly {desired_scene_count} scenes; "
                    f"received {len(browser_scenes) if isinstance(browser_scenes, list) else 'invalid'}"
                )
            browser_topic = str(candidate.get("topic", "")).strip()
            if not browser_topic or _is_repeat(browser_topic, history):
                raise ValueError("story topic is empty or repeats the used-topic history")
            return candidate

        try:
            story = generate_story_anonymously(prompt, validator=validate_browser_story)
            used_model = "anonymous browser website"
        except Exception as exc:
            raise RuntimeError(
                "Remote providers did not produce a valid story, and anonymous browser fallback "
                "also failed. No offline/template story was generated. "
                + type(exc).__name__ + ": " + str(exc)
            ) from exc

    print(f"Story generated with {used_model}: {story['topic']}")
    scenes = story.get("scenes", [])
    if not isinstance(scenes, list) or len(scenes) != desired_scene_count:
        raise RuntimeError(f"AI returned an invalid scene count; expected exactly {desired_scene_count}.")

    for scene in scenes:
        if not isinstance(scene, dict):
            raise RuntimeError("AI returned a malformed scene; rerun.")
        defaults = {
            "title": "A new story moment",
            "narration": "",
            "visual": "The recurring storybook character experiences a clear emotional moment in a cinematic setting",
            "background": "home",
            "action": "point",
        }
        for key, fallback in defaults.items():
            if not isinstance(scene.get(key), str) or not scene[key].strip():
                scene[key] = fallback

    # Timed, original on-screen emotional captions are part of the final MP4.
    duration = float(config.get("video_duration_seconds", 20))
    raw_captions = story.get("captions", [])
    if not isinstance(raw_captions, list) or not raw_captions:
        takeaway = str(story.get("audience_takeaway", "")).strip()
        raw_captions = [{"text": takeaway or "Even a small moment can change everything.",
                         "start_seconds": 0, "end_seconds": duration}]
    captions = []
    for item in raw_captions[:6]:
        if not isinstance(item, dict):
            continue
        text = " ".join(str(item.get("text", "")).split()).strip()
        if not text:
            continue
        try:
            start = max(0.0, min(duration, float(item.get("start_seconds", 0))))
            end = max(0.0, min(duration, float(item.get("end_seconds", duration))))
        except (TypeError, ValueError):
            continue
        if end - start < 0.8:
            continue
        captions.append({"text": text[:120], "start_seconds": start, "end_seconds": end})
    if not captions:
        raise RuntimeError("Story planner did not provide any usable timed emotional captions.")
    captions.sort(key=lambda item: item["start_seconds"])
    story["captions"] = captions

    final_topic = str(story.get("topic", "")).strip()
    if not final_topic or _is_repeat(final_topic, history):
        raise RuntimeError("Generated topic is empty or duplicates history; refusing to save it.")

    # Topic history is published by the workflow only after the video and
    # subtitles have been generated successfully. A failed/incomplete run
    # must remain eligible for retry without consuming its topic.
    return story
