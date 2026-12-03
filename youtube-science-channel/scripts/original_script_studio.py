#!/usr/bin/env python3
import datetime as dt, html, json, os, re, time
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse
import requests
import jsonschema

ROOT=Path(__file__).resolve().parents[2]
OUT=ROOT/"youtube-science-channel"/"output"
KEY=os.getenv("GEMINI_API_KEY","").strip()
MODEL=os.getenv("GEMINI_MODEL","gemini-3.5-flash-lite").strip()
TOPIC=os.getenv("SCRIPT_TOPIC","").strip()
DURATION=os.getenv("TARGET_DURATION","Topic-dependent").strip()
LANGUAGE=os.getenv("SCRIPT_LANGUAGE","English").strip() or "English"
DRY_RUN=os.getenv("DRY_RUN","false").lower()=="true"
RUN_ID=os.getenv("GITHUB_RUN_ID",dt.datetime.now().strftime("%Y%m%d%H%M%S"))
TOPIC_HISTORY=OUT/"topics-used.json"
CURRENT_STAGE="startup"
CURRENT_EPISODE_FOLDER=None
API=f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent"
HTTP=requests.Session()
HTTP.headers["User-Agent"]="ScienceScriptStudio/1.0 (educational research)"

class Extractor(HTMLParser):
    def __init__(self): super().__init__(); self.parts=[]; self.skip=0
    def handle_starttag(self,t,a):
        if t.lower() in ("script","style","noscript","svg","nav","footer","header"): self.skip+=1
    def handle_endtag(self,t):
        if t.lower() in ("script","style","noscript","svg","nav","footer","header") and self.skip: self.skip-=1
    def handle_data(self,d):
        if not self.skip and d.strip(): self.parts.append(d.strip())

def parse(raw):
    lines=raw.strip().splitlines()
    fence=chr(96)*3
    if lines and lines[0].lstrip().startswith(fence): lines=lines[1:]
    if lines and lines[-1].strip().startswith(fence): lines=lines[:-1]
    raw="\n".join(lines); start=raw.find("{")
    if start<0: raise ValueError("No JSON object in model response")
    depth=0; quoted=False; escaped=False
    for i in range(start,len(raw)):
        c=raw[i]
        if quoted:
            if escaped: escaped=False
            elif c=="\\": escaped=True
            elif c=='"': quoted=False
        elif c=='"': quoted=True
        elif c=="{": depth+=1
        elif c=="}":
            depth-=1
            if depth==0: return json.loads(raw[start:i+1])
    raise ValueError("Incomplete JSON")

def gemini(prompt,search=False,temp=0.2):
    if not KEY: raise RuntimeError("GEMINI_API_KEY is required")
    body={"contents":[{"parts":[{"text":prompt}]}],
          "generationConfig":{"temperature":temp,"maxOutputTokens":14000}}
    if search: body["tools"]=[{"google_search":{}}]
    else: body["generationConfig"]["responseMimeType"]="application/json"

    max_attempts=5
    last=None
    for attempt in range(max_attempts):
        try:
            r=HTTP.post(API,headers={"x-goog-api-key":KEY},json=body,timeout=(10,180))
            if r.status_code in (429,500,502,503,504):
                # Retry transient throttling/server errors only. Honor Retry-After
                # when supplied; otherwise use capped exponential backoff.
                retry_after=r.headers.get("Retry-After")
                if r.status_code==429:
                    try:
                        error_payload=r.json()
                        details=json.dumps(error_payload,ensure_ascii=False).lower()
                    except ValueError:
                        details=r.text.lower()
                    if any(term in details for term in (
                        "quota exceeded","exceeded your current quota","limit: 0",
                        "billing","requests_per_day","free_tier"
                    )):
                        raise RuntimeError(
                            "Gemini quota appears exhausted (HTTP 429). Check the API key's "
                            "Google AI Studio project, model quota, billing and usage limits. "
                            "Retries cannot bypass an exhausted quota."
                        )
                if attempt < max_attempts-1:
                    try:
                        delay=float(retry_after) if retry_after else min(60,10*(2**attempt))
                    except (TypeError,ValueError):
                        delay=min(60,10*(2**attempt))
                    delay=max(1,min(delay,120))
                    print(
                        f"Gemini returned HTTP {r.status_code}; retrying in {delay:.0f}s "
                        f"(attempt {attempt+1}/{max_attempts}).",
                        flush=True
                    )
                    time.sleep(delay)
                    continue
            r.raise_for_status()
            c=(r.json().get("candidates") or [])[0]
            raw="".join(p.get("text","") for p in c.get("content",{}).get("parts",[]) if isinstance(p,dict))
            if not raw: raise RuntimeError("No model text returned")
            return parse(raw),c.get("groundingMetadata",{})
        except requests.HTTPError as e:
            last=e
            status=e.response.status_code if e.response is not None else None
            if status not in (429,500,502,503,504):
                raise RuntimeError(f"Gemini request failed with non-retryable HTTP {status}: {e}") from e
            if attempt == max_attempts-1:
                break
            # This path covers HTTP errors raised after the retry branch above.
            delay=min(60,10*(2**attempt))
            print(f"Gemini attempt {attempt+1}/{max_attempts} failed ({status}); retrying in {delay}s.",flush=True)
            time.sleep(delay)
        except (requests.Timeout,requests.ConnectionError) as e:
            last=e
            if attempt == max_attempts-1:
                break
            delay=min(60,10*(2**attempt))
            print(f"Gemini network attempt {attempt+1}/{max_attempts} failed; retrying in {delay}s.",flush=True)
            time.sleep(delay)
        except Exception as e:
            # Parsing/response-shape/programming errors are not transient API failures.
            raise
    if isinstance(last,requests.HTTPError) and last.response is not None and last.response.status_code==429:
        raise RuntimeError(
            "Gemini is still rate-limited after retries (HTTP 429). Check Google AI Studio "
            "usage/quota and billing, or wait for the quota window to reset."
        ) from last
    raise RuntimeError(f"Gemini failed after {max_attempts} attempts: {last}")

def word_count(text):
    return len(re.findall(r"\b[\w’'-]+\b",str(text or "")))

def duration_bounds(value):
    nums=[float(x) for x in re.findall(r"\d+(?:\.\d+)?",str(value or ""))]
    if not nums: return None
    if len(nums)>=2: return min(nums[0],nums[1]),max(nums[0],nums[1])
    return nums[0],nums[0]

def validate_json_schema(instance, schema_name):
    schema_path=ROOT/"youtube-science-channel"/"schemas"/schema_name
    schema=json.loads(schema_path.read_text(encoding="utf-8"))
    try:
        jsonschema.validate(instance=instance, schema=schema)
    except jsonschema.ValidationError as exc:
        raise ValueError(f"{schema_name} validation failed: {exc.message}") from exc

def validate_sources(sources):
    validate_json_schema(sources,"sources.schema.json")
    if not isinstance(sources,list) or len(sources)<3: raise ValueError("sources.json must contain at least three sources")
    ids=set()
    for item in sources:
        if not isinstance(item,dict) or not item.get("source_id") or item["source_id"] in ids: raise ValueError("sources.json has a missing or duplicate source_id")
        ids.add(item["source_id"])
        if not str(item.get("url","")).startswith("https://") or not item.get("domain"): raise ValueError("Every source must have a retrieved HTTPS URL and domain")
        if not isinstance(item.get("http_status"),int) or item["http_status"]>=400: raise ValueError("A source has an unsuccessful HTTP status")
    return True

def validate_scenes(scenes,claim_ids,source_ids):
    validate_json_schema(scenes,"scenes.schema.json")
    if not isinstance(scenes,list) or not 6<=len(scenes)<=60: raise ValueError("scenes.json must contain 6-60 scenes")
    for i,sc in enumerate(scenes,1):
        if not isinstance(sc,dict) or sc.get("scene_number")!=i: raise ValueError(f"Scene {i} has an invalid schema or sequence number")
        for key in ("narration","visual_beat","visual_strategy"):
            if not str(sc.get(key,"")).strip(): raise ValueError(f"Scene {i} is missing {key}")
        if not isinstance(sc.get("duration_seconds"),(int,float)) or sc["duration_seconds"]<=0: raise ValueError(f"Scene {i} has invalid duration_seconds")
        if not sc.get("claim_ids") or any(x not in claim_ids for x in sc.get("claim_ids",[])): raise ValueError(f"Scene {i} must map narration to valid ledger claims")
        if any(x not in source_ids for x in sc.get("on_screen_citation_ids",[])): raise ValueError(f"Scene {i} cites an unknown source")
    return True

def validate_render_ready_scenes(scenes):
    validate_json_schema(scenes,"render-ready-scenes.schema.json")
    return True

def validate_claim_coverage(scenes, claims, source_ids):
    claim_map={c.get("claim_id"):c for c in claims if isinstance(c,dict)}
    used={cid for scene in scenes for cid in scene.get("claim_ids",[])}
    missing=set(claim_map)-used
    if missing: raise ValueError("Claims not mapped to narration scenes: "+", ".join(sorted(missing)))
    for claim in claims:
        refs=claim.get("source_ids",[])
        if not refs or any(ref not in source_ids for ref in refs): raise ValueError("Claim has missing or unknown source references: "+str(claim.get("claim_id")))
        if not str(claim.get("evidence_summary"," ")).strip(): raise ValueError("Claim has no evidence summary: "+str(claim.get("claim_id")))
    return True

def read_topic_history():
    try:
        value=json.loads(TOPIC_HISTORY.read_text(encoding="utf-8"))
        return value if isinstance(value,list) else []
    except (OSError,ValueError):
        return []

def discover_topics():
    recent=[str(x.get("topic","")).strip() for x in read_topic_history()[-30:] if isinstance(x,dict)]
    discovery,_=gemini("""Use Google Search grounding to propose FIVE distinct timely documentary topics for “Science, Technology & How the World Works”. Cover science, space, engineering, energy, computing/AI, Earth systems and everyday infrastructure. Prefer a durable evergreen explanatory angle and credible independent sources. Avoid celebrity gossip, politics, generic AI hype, unsupported viral claims, topics relying mainly on copyrighted entertainment footage, or exploitative graphic treatment. Do not exclude legitimate sensitive topics if factual and non-graphic.
Avoid recent topics and close semantic duplicates: """+json.dumps(recent,ensure_ascii=False)+"""
Return JSON only: {"candidates":[{"topic":"specific premise","why_now":"grounded signals and dates","trend_signals":["..."],"evergreen_angle":"...","novelty_score":1,"visual_potential_score":1,"source_availability_score":1,"evergreen_score":1,"sensitivity_note":"...","copyright_footage_risk":"low|medium|high","rationale":"..."}]}. Return up to five candidates; scores are reasoned 1-5 ratings, not traffic analytics. Never invent trend volume or source URLs.""",True,temp=0.35)
    rows=discovery.get("candidates",[])
    used={" ".join(x.casefold().split()) for x in recent}
    valid=[]
    for item in rows if isinstance(rows,list) else []:
        if not isinstance(item,dict): continue
        name=str(item.get("topic","")).strip()
        if not name or len(name)>180 or " ".join(name.casefold().split()) in used: continue
        if str(item.get("copyright_footage_risk","low")).lower()=="high": continue
        scores=[max(1,min(5,int(item.get(k,3)))) for k in ("novelty_score","visual_potential_score","source_availability_score","evergreen_score")]
        item["total_score"]=sum(scores); valid.append(item)
    valid.sort(key=lambda x:x["total_score"],reverse=True)
    if not valid: raise RuntimeError("No valid, non-repeated topic candidates were returned.")
    return valid[:5]

def choose_topic(manual_topic,candidates=None):
    manual=str(manual_topic or "").strip()
    if manual:
        return manual,{"mode":"manual","topic":manual,"reason":"User supplied a manual topic."}
    if not candidates:
        raise ValueError("Automatic topic selection requires a candidate")
    winner=candidates[0]
    name=str(winner.get("topic","")).strip()
    if not name or len(name)>180: raise ValueError("Selected topic is empty or too long")
    return name,{"mode":"automatic_trending","topic":name,"why_now":winner.get("why_now",""),
        "trend_signals":winner.get("trend_signals",[]),"evergreen_angle":winner.get("evergreen_angle",""),
        "selection_rationale":winner.get("rationale",""),"score":winner.get("total_score")}

def main():
    global CURRENT_STAGE, CURRENT_EPISODE_FOLDER
    CURRENT_EPISODE_FOLDER=None
    topic=TOPIC
    topic_selection={"mode":"manual","topic":topic,"reason":"User supplied a manual topic."}
    topic_candidates=[]
    if not topic:
        CURRENT_STAGE="topic_discovery"
        topic_candidates=discover_topics()
        topic,topic_selection=choose_topic("",topic_candidates)
        winner=topic_candidates[0]
        print(f"Gemini selected top-ranked niche topic: {topic}",flush=True)
        if DRY_RUN:
            folder=OUT/"_topic-discovery"/f"{dt.date.today().isoformat()}-{RUN_ID}"
            folder.mkdir(parents=True,exist_ok=True)
            lines=["# Topic discovery candidates","","Dry run only — no research or script generation was performed.",""]
            for i,item in enumerate(topic_candidates,1):
                lines += [f"## {i}. {item['topic']}","",f"- Score: {item['total_score']}/20",f"- Why now: {item.get('why_now','')}",
                    f"- Evergreen angle: {item.get('evergreen_angle','')}",f"- Sensitivity note: {item.get('sensitivity_note','')}",
                    f"- Rationale: {item.get('rationale','')}",""]
            (folder/"topic-candidates.md").write_text("\n".join(lines),encoding="utf-8")
            print(f"Dry run complete: {folder.relative_to(ROOT)}",flush=True)
            return
    if DRY_RUN and topic:
        folder=OUT/"_topic-discovery"/f"{dt.date.today().isoformat()}-{RUN_ID}"
        folder.mkdir(parents=True,exist_ok=True)
        (folder/"topic-candidates.md").write_text("# Topic discovery dry run\\n\\nManual topic retained exactly as supplied:\\n\\n- "+topic+"\\n",encoding="utf-8")
        print(f"Dry run complete: {folder.relative_to(ROOT)}",flush=True)
        return
    if not topic: raise RuntimeError("No topic was selected.")
    if len(topic)>180: raise ValueError("Topic must be at most 180 characters")
    CURRENT_STAGE="research_sources"
    research,meta=gemini(f"""Research this topic for the documentary channel niche Science, Technology & How the World Works: {topic}.
Use Google Search grounding to discover 8-12 credible sources. Prioritise peer-reviewed original research, scientific reviews, NASA/ISRO/NOAA/USGS/NIST, universities and research institutes. Avoid Wikipedia, forums, social posts, SEO farms and unsourced blogs. Seek independent sources, not copies of one press release.
Return JSON only: {{"research_question":"...","scope":"...","search_queries":["..."]}}. Do not invent source URLs; source URLs must come from grounding metadata.""",True)
    candidates=[]; seen=set()
    for ch in meta.get("groundingChunks",[]) or []:
        w=ch.get("web",{}) if isinstance(ch,dict) else {}; u=w.get("uri","")
        if u.startswith("https://") and u not in seen: seen.add(u); candidates.append((u,w.get("title","")))
    if len(candidates)<3: raise RuntimeError("Fewer than 3 grounded source URLs; stopping unsourced draft.")
    sources=[]
    for n,(url,title) in enumerate(candidates[:14],1):
        try:
            r=HTTP.get(url,timeout=(10,35),allow_redirects=True)
            if r.status_code>=400 or "html" not in r.headers.get("Content-Type","").lower(): continue
            p=Extractor(); p.feed(r.text); txt=re.sub(r"\s+"," ",html.unescape(" ".join(p.parts))).strip()
            if len(txt)<500: continue
            sources.append({"source_id":f"SRC-{n:02d}","title":title or r.url,"url":r.url,
                "domain":urlparse(r.url).netloc.lower(),"retrieved_utc":dt.datetime.now(dt.timezone.utc).isoformat(),
                "http_status":r.status_code,"text":txt[:10000]})
        except Exception as e: print(f"Source retrieval skipped {url}: {e}",flush=True)
    if len(sources)<3: raise RuntimeError(f"Only {len(sources)} source pages retrieved; refusing to draft.")
    source_ids={x["source_id"] for x in sources}
    corpus=[{k:x[k] for k in ("source_id","title","url","domain","text")} for x in sources]
    evidence,_=gemini(f"""Use ONLY the retrieved source text below; do not use outside knowledge. Build a claim-by-claim ledger with 12-25 factual claims. Every claim must cite one or more supplied source IDs and an evidence summary that accurately reflects the text. Important claims should use two independent sources where possible; otherwise mark single_source_human_check. Mark uncertainty and disagreement. Never invent details, quotes, statistics, URLs or page numbers.
Return JSON: {{"research_summary":"...","claims":[{{"claim_id":"CLM-001","claim":"...","evidence_summary":"...","source_ids":["SRC-01"],"importance":"high|medium|low","confidence":"high|medium|low","review_status":"supported|single_source_human_check|uncertain|unsupported","caveat":"..."}}],"open_questions":["..."],"story_outline":["..."]}}
Topic: {topic}. Corpus: {json.dumps(corpus,ensure_ascii=False)}""",temp=0.1)
    CURRENT_STAGE="evidence_ledger"
    claims=evidence.get("claims",[])
    if len(claims)<5: raise RuntimeError("Too few evidence-backed claims")
    claim_ids=set()
    for c in claims:
        cid=c.get("claim_id"); ids=c.get("source_ids",[])
        if not cid or cid in claim_ids or not ids or any(x not in source_ids for x in ids): raise ValueError("Invalid claim ID or un-retrieved source reference")
        claim_ids.add(cid)
        if c.get("importance")=="high" and len(set(ids))<2:
            c["review_status"]="single_source_human_check"
            c["caveat"]=(c.get("caveat","")+" High-importance claim has fewer than two independent sources; human check required.").strip()
    length="Choose duration based on topic complexity; do not pad." if DURATION.lower()=="topic-dependent" else f"Target duration {DURATION}; do not pad."
    CURRENT_STAGE="script_generation"
    episode,_=gemini(f"""Write an original, human-quality documentary narration in {LANGUAGE} for Science, Technology & How the World Works. Topic: {topic}. Style: documentary storytelling with investigative curiosity and clear conversational explanations. {length}
Use ONLY the supplied evidence ledger and source text for factual claims. Never invent facts, numbers, dates, studies, quotes, scientists, experiments or causal mechanisms. Every factual scene must cite claim IDs. Preserve uncertainty; do not present hypotheses as settled facts. If evidence is insufficient, narrow the story or state the gap. No filler, repetitive restatement, clickbait or generic AI intro. Explain how we know, what evidence shows and what remains unknown. Paraphrase source material.

YOUTUBE POLICY-AWARE EDITORIAL STANDARD (apply to meaning, not keyword tricks):
- Aim for broadly advertiser-friendly educational science narration. Avoid gratuitous profanity, slurs, sexual detail, graphic injury/blood/gore, sensational descriptions of death or violence, shocking phrasing and needless descriptions of dangerous acts.
- When sensitive subjects are scientifically or historically necessary, keep treatment factual, brief, contextualised and non-graphic. Prefer neutral wording such as “died” rather than graphic detail. Name abuse or sexual violence accurately when essential, without explicit detail. Never euphemise in a way that changes facts, hides harm or trivialises victims.
- Do not provide actionable instructions facilitating self-harm, violence, weapon construction, dangerous stunts or illegal activity. Explain risks and prevention at a high level where relevant.
- Do not use slurs, demeaning language, stereotypes or hateful framing. Avoid misleading hooks, titles and thumbnail claims.
- Never promise guaranteed monetisation or YouTube approval. Educational context does not automatically make all content advertiser-suitable.
- Do not mechanically swap flagged words to evade moderation. Use precise, respectful, less graphic language only when accurate. Flag unavoidable sensitive content for human review with a reason.

HUMAN-LIKE NARRATION STANDARD:
- Sound like a thoughtful human science presenter speaking to one curious viewer. Use natural contractions where suitable, varied sentence lengths, concrete accurate analogies and story-led transitions.
- Open with a specific puzzle, verified surprising observation or relatable question. Avoid generic openings such as “In today's video”, “Welcome back”, “Have you ever wondered” and “Imagine a world”.
- Avoid formulaic phrases, repetitive rhetorical questions, fake suspense, overblown adjectives, robotic summaries and repeated AI clichés.
- Explain technical terms in plain language at first use. Keep narration speakable aloud; avoid dense academic prose and long lists.
- Create a distinct original voice. Do not imitate a named creator, channel, living person or copyrighted script. Never sacrifice accuracy for personality.
Determine the number of scenes from topic complexity and natural visual changes. NO fixed scene count; never force 48. Use only as many scenes as the story needs (6-60). Do not pad.
For each scene choose visual strategy stock_video, stock_image, archival_or_scientific_source, ai_image, ai_video, custom_animation, chart_or_diagram or mixed. Give stock search phrases, AI prompts where useful, and equations/units/assumptions/animation steps for calculations. Stock phrases are not proof assets exist. AI visuals are illustrative, not evidence.
Return JSON: {{"title":"...","alternative_titles":["...","...","..."],"alternative_hooks":["...","...","..."],"description":"...","target_minutes":"...","estimated_word_count":0,"story_angle":"...","visual_style_prefix":"consistent style for all visuals","pronunciation_guide":[{{"term":"...","pronunciation":"...","note":"..."}}],"scenes":[{{"scene_number":1,"section_title":"...","narration":"...","duration_seconds":30,"visual_beat":"...","claim_ids":["CLM-001"],"visual_strategy":"...","stock_video_search":["..."],"stock_image_search":["..."],"ai_image_prompt":"...","ai_video_prompt":"...","animation_notes":"...","on_screen_citation_ids":["SRC-01"]}}]}}
Only use supplied IDs. Ledger: {json.dumps(evidence,ensure_ascii=False)}. Retrieved sources: {json.dumps(corpus,ensure_ascii=False)}""",temp=0.5)
    CURRENT_STAGE="duration_gate"
    narration_text=" ".join(str(x.get("narration","")) for x in episode.get("scenes",[]) if isinstance(x,dict))
    actual_words=word_count(narration_text)
    target=duration_bounds(DURATION if DURATION.lower()!="topic-dependent" else episode.get("target_minutes",""))
    if target:
        low,high=target
        min_words=int(low*135); max_words=int(high*165)
        if actual_words<min_words or actual_words>max_words:
            correction,_=gemini(f"""Revise this documentary narration ONCE to fit the target spoken duration without padding or removing essential explanations. Language: {LANGUAGE}. Aim for {int((low+high)/2*150)} spoken words; acceptable range {min_words}-{max_words}. Current narration has {actual_words} words. Preserve factual meaning, scene order, source claim IDs and all uncertainty. Keep 6-60 scenes and return the same complete JSON schema, including duration_seconds for every scene, alternative_titles, alternative_hooks, pronunciation_guide and visual_style_prefix. Do not invent facts or citations. Current episode: {json.dumps(episode,ensure_ascii=False)}""",temp=0.25)
            revised_words=word_count(" ".join(str(x.get("narration","")) for x in correction.get("scenes",[]) if isinstance(x,dict)))
            if min_words<=revised_words<=max_words:
                episode=correction; actual_words=revised_words
            else:
                raise ValueError(f"Duration gate failed after one revision: {revised_words} words; expected {min_words}-{max_words} for {low:g}-{high:g} minutes")
    episode["actual_narration_word_count"]=actual_words
    narration_text=" ".join(str(x.get("narration","")) for x in episode.get("scenes",[]) if isinstance(x,dict))
    sentences=[sentence.strip() for sentence in re.split(r"(?<=[.!?])\\s+",narration_text) if sentence.strip()]
    episode["tts_review_flags"]=[sentence for sentence in sentences if word_count(sentence)>25]
    if episode["tts_review_flags"]:
        print(f"Human/TTS review: {len(episode['tts_review_flags'])} narration sentences exceed 25 words.",flush=True)
    CURRENT_STAGE="scene_validation"
    scenes=episode.get("scenes",[])
    if not 6<=len(scenes)<=60: raise ValueError("Variable scene count must be 6-60; no fixed 48-scene requirement")
    validate_scenes(scenes,claim_ids,source_ids)
    validate_claim_coverage(scenes,claims,source_ids)
    CURRENT_STAGE="quality_review"
    review,_=gemini(f"""Adversarially check this script against ONLY its evidence ledger and retrieved text. Required narration language: {LANGUAGE}. Check that the narration consistently uses this language, with natural grammar, idiom, spelling and terminology appropriate to it; flag unintended language switching. Flag unsupported/overstated claims, missing citations, wrong numbers or units, hypotheses presented as facts, misleading analogies and missing qualifications. Also audit for YouTube policy/advertiser-suitability risks and natural human delivery: gratuitously graphic or sensational wording, profanity, slurs, sexual detail, dangerous actionable instructions, hateful framing, misleading hooks, AI clichés and repetitive phrasing. Explicitly flag narration sentences longer than 25 words, technical jargon that is not explained at first use, and stacked clauses or awkward sentence structures that may sound unnatural in TTS. Suggest neutral alternatives only when they preserve facts. Never recommend keyword substitutions to evade moderation. If sensitive wording is necessary for accuracy, explain why human contextual review is needed. Do not approve it or invent sources.
Return JSON: {{"overall_assessment":"...","issues":[{{"severity":"critical|high|medium|low","scene_number":1,"problem":"...","suggested_fix":"...","category":"factual|youtube_safety|advertiser_suitability|human_narration"}}],"missing_evidence":["..."],"human_checks":["..."],"sensitive_content_flags":[{{"scene_number":1,"phrase_or_topic":"...","reason":"...","neutral_alternative":"..."}}],"human_narration_notes":["..."]}}
Script: {json.dumps(episode,ensure_ascii=False)} Ledger: {json.dumps(evidence,ensure_ascii=False)} Sources: {json.dumps(corpus,ensure_ascii=False)}""",temp=0.1)
    CURRENT_STAGE="package_write"
    day=dt.date.today().isoformat(); slug=re.sub(r"[^a-z0-9]+","-",episode.get("title",topic).casefold()).strip("-")[:70] or "science-topic"
    base=OUT/day/slug; folder=base; n=2
    while folder.exists(): folder=base.with_name(base.name+f"-{n:02d}"); n+=1
    folder.mkdir(parents=True)
    CURRENT_EPISODE_FOLDER=folder
    pub=[{k:x[k] for k in ("source_id","title","url","domain","retrieved_utc","http_status")} for x in sources]
    validate_sources(pub)
    (folder/"sources.json").write_text(json.dumps(pub,indent=2,ensure_ascii=False)+"\n")
    (folder/"episode.json").write_text(json.dumps({"title":episode.get("title",topic),"topic":topic,"topic_selection":topic_selection,
        "niche":"Science, Technology & How the World Works","date":day,"language":LANGUAGE,"target_minutes":episode.get("target_minutes",DURATION),
        "scene_count":len(scenes),"source_count":len(sources),"claim_count":len(claims),
        "actual_narration_word_count":episode.get("actual_narration_word_count",0),"tts_review_flags":episode.get("tts_review_flags",[]),
        "status":"awaiting_human_fact_check","human_verified":False,"generated_by":MODEL,"topic_candidates":[{"topic":x.get("topic"),"score":x.get("total_score")} for x in topic_candidates]},indent=2,ensure_ascii=False)+"\n")
    (folder/"research-notes.md").write_text("# Research notes\n\n"+evidence.get("research_summary","")+
        "\n\n## Open questions\n"+"\n".join("- "+x for x in evidence.get("open_questions",[]))+
        "\n\n## Story outline\n"+"\n".join(f"{i}. {x}" for i,x in enumerate(evidence.get("story_outline",[]),1))+"\n")
    ledger=["# Claim-evidence ledger","","AI-generated mapping; human verification required.",""]
    for c in claims: ledger += [f"## {c['claim_id']} — {c.get('claim','')}","",f"- Status: {c.get('review_status','unspecified')}",
        f"- Importance/confidence: {c.get('importance')} / {c.get('confidence')}",f"- Sources: {', '.join(c.get('source_ids',[]))}",
        f"- Evidence: {c.get('evidence_summary','')}",f"- Caveat: {c.get('caveat','') or 'None'}",""]
    (folder/"claim-evidence-ledger.md").write_text("\n".join(ledger))
    refs=["# Sources and references","","URLs below came from Google Search grounding and were retrieved over HTTPS. Retrieval alone does not prove claim support; inspect originals.",""]
    for x in pub: refs += [f"## {x['source_id']} — {x['title']}","",f"- URL: {x['url']}",f"- Domain: {x['domain']}",f"- Retrieved: {x['retrieved_utc']}",""]
    (folder/"sources-and-references.md").write_text("\n".join(refs))
    script=[f"# {episode.get('title',TOPIC)}","",episode.get("description",""),"",
        f"Recommended duration: {episode.get('target_minutes',DURATION)}","",
        "DRAFT — AI-assisted and source-linked, NOT human-verified. Inspect original sources before recording or publishing.",""]
    for sc in scenes: script += [f"## Scene {sc['scene_number']:02d} — {sc.get('section_title','')}","",sc["narration"],"",
        "Evidence claims: "+(", ".join(sc.get("claim_ids",[])) or "No claim IDs; review narration."),""]
    (folder/"script.md").write_text("\n".join(script))
    style=str(episode.get("visual_style_prefix","")).strip()
    if style:
        for sc in scenes:
            for key in ("ai_image_prompt","ai_video_prompt"):
                if sc.get(key) and style.casefold() not in sc[key].casefold(): sc[key]=style+", "+sc[key]
    (folder/"scenes.json").write_text(json.dumps(scenes,indent=2,ensure_ascii=False)+"\n")
    render_scenes=[{"title":sc.get("section_title",""),"narration":sc["narration"],"background":"laboratory","action":"explain","visual":sc.get("visual_beat",""),"duration_seconds":sc["duration_seconds"],"source_claim_ids":sc.get("claim_ids",[])} for sc in scenes]
    validate_render_ready_scenes(render_scenes)
    (folder/"render-ready-scenes.json").write_text(json.dumps(render_scenes,indent=2,ensure_ascii=False)+"\n")
    visual=["# Visual production plan",f"Scene count: {len(scenes)} (topic-dependent)",""]
    stock=["# Stock search prompts",""]; ai=["# AI visual prompts",""]; anim=["# Calculations and animations",""]
    for sc in scenes:
        visual += [f"## Scene {sc['scene_number']:02d} — {sc.get('section_title','')}","",
            f"- Strategy: {sc.get('visual_strategy','human selection required')}",f"- Visual: {sc.get('visual_beat','')}",
            f"- Video searches: {'; '.join(sc.get('stock_video_search',[]))}",f"- Image searches: {'; '.join(sc.get('stock_image_search',[]))}",
            f"- AI image: {sc.get('ai_image_prompt','')}",f"- AI video: {sc.get('ai_video_prompt','')}",
            f"- Animation: {sc.get('animation_notes','')}",f"- On-screen sources: {', '.join(sc.get('on_screen_citation_ids',[]))}",""]
        if sc.get("stock_video_search") or sc.get("stock_image_search"):
            stock += [f"## Scene {sc['scene_number']:02d}",""]+[f"- Video: {x}" for x in sc.get("stock_video_search",[])]+[f"- Image: {x}" for x in sc.get("stock_image_search",[])]+[""]
        if sc.get("ai_image_prompt") or sc.get("ai_video_prompt"):
            ai += [f"## Scene {sc['scene_number']:02d}","","- Image: "+sc.get("ai_image_prompt",""),"- Video: "+sc.get("ai_video_prompt",""),"AI visuals are illustrative, not evidence.",""]
        if sc.get("animation_notes"): anim += [f"## Scene {sc['scene_number']:02d}","",sc["animation_notes"],""]
    for name,lines in [("visual-production-plan.md",visual),("stock-search-prompts.md",stock),("ai-visual-prompts.md",ai),("calculation-animations.md",anim)]:
        (folder/name).write_text("\n".join(lines))
    CURRENT_STAGE="review_output"
    issues=review.get("issues",[])
    (folder/"quality-review.md").write_text("# Automated quality review\n\n"+review.get("overall_assessment","No assessment returned")+
        "\n\nAI review only; not proof of accuracy or human fact-checking.\n\n## Issues\n"+
        ("\n".join(f"- {x.get('severity')} scene {x.get('scene_number')}: {x.get('problem')} Fix: {x.get('suggested_fix')}" for x in issues) or "- No issues returned; human review still required.")+
        "\n\n## Missing evidence\n"+"\n".join("- "+x for x in review.get("missing_evidence",[]))+
        "\n\n## Human checks\n"+"\n".join("- "+x for x in review.get("human_checks",[]))+"\n")
    (folder/"human-review.md").write_text("# Human review and approval\n\nSTATUS: PENDING — NOT HUMAN VERIFIED\n\n"
        "A person must inspect original sources and verify claims, calculations, dates, units, uncertainty, quotations, visuals and asset licences. AI cannot approve its own work.\n\n"
        "## Checklist\n- [ ] Open and inspect every cited source.\n- [ ] Confirm every important claim is directly supported.\n"
        "- [ ] Cross-check high-importance claims against two independent sources, or document the single authoritative source.\n"
        "- [ ] Independently verify dates, figures, units and calculations.\n- [ ] Preserve scientific uncertainty.\n"
        "- [ ] Verify quotations and historical details.\n- [ ] Check asset licences and attribution.\n"
        "- [ ] Edit narration for originality, clarity and natural delivery.\n- [ ] Approve for recording.\n\nReviewer: \nReview date: \nDecision: PENDING\n")
    with (folder/"quality-review.md").open("a",encoding="utf-8") as fh:
        fh.write("\n## Sensitive-content flags\n")
        for flag in review.get("sensitive_content_flags",[]):
            fh.write(f"- Scene {flag.get('scene_number')}: {flag.get('phrase_or_topic')} — {flag.get('reason')} Suggested alternative: {flag.get('neutral_alternative')}\n")
        fh.write("\n## Human narration notes\n")
        for note in review.get("human_narration_notes",[]):
            fh.write(f"- {note}\n")
    with (folder/"human-review.md").open("a",encoding="utf-8") as fh:
        fh.write("\n## TTS and editorial checks\n")
        fh.write(f"- Sentences longer than 25 words flagged for review: {len(episode.get('tts_review_flags',[]))}\n")
        for sentence in episode.get("tts_review_flags",[]):
            fh.write(f"- Review sentence: {sentence}\n")
        fh.write("- [ ] Check pronunciation-guide.json and record pronunciations for TTS.\n")
        fh.write("- [ ] Select or rewrite the alternative title and opening hook.\n")
        fh.write("- [ ] Review every sensitive-content flag in quality-review.md.\n")
    (folder/"README.md").write_text(f"# {episode.get('title',TOPIC)}\n\nNiche: Science, Technology & How the World Works\n\nScenes: {len(scenes)} (variable) | Sources: {len(sources)} | Claims: {len(claims)}\n\nStatus: awaiting human fact-check. Review script.md, claim-evidence-ledger.md, sources-and-references.md, scenes.json, visual-production-plan.md, stock-search-prompts.md, ai-visual-prompts.md, calculation-animations.md, quality-review.md and human-review.md.\n")
    (folder/"pronunciation-guide.json").write_text(json.dumps(episode.get("pronunciation_guide",[]),indent=2,ensure_ascii=False)+"\n")
    if topic_candidates:
        lines=["# Topic candidates and ranking",""]
        for i,item in enumerate(topic_candidates,1):
            lines.extend([f"## {i}. {item.get('topic','')} — {item.get('total_score',0)}/20","",
                f"- Why now: {item.get('why_now','')}",f"- Evergreen angle: {item.get('evergreen_angle','')}",
                f"- Rationale: {item.get('rationale','')}",""])
        (folder/"topic-candidates.md").write_text("\n".join(lines),encoding="utf-8")
    (folder/"editorial-alternatives.md").write_text("# Alternative titles and hooks\n\n## Titles\n"+"\n".join("- "+x for x in episode.get("alternative_titles",[]))+"\n\n## Hooks\n"+"\n".join("- "+x for x in episode.get("alternative_hooks",[]))+"\n")
    history=read_topic_history()
    history.append({"topic":topic,"title":episode.get("title",topic),"date":day})
    TOPIC_HISTORY.write_text(json.dumps(history[-30:],indent=2,ensure_ascii=False)+"\n",encoding="utf-8")
    print(f"Created {folder.relative_to(ROOT)}: {len(scenes)} scenes, {len(sources)} retrieved sources, {len(claims)} claims. Human approval pending.",flush=True)

def write_failure(exc):
    try:
        episode_folder=CURRENT_EPISODE_FOLDER
        if episode_folder and (episode_folder/"episode.json").is_file():
            episode_path=episode_folder/"episode.json"
            episode_data=json.loads(episode_path.read_text(encoding="utf-8"))
            episode_data["status"]="failed"
            episode_data["failure"]={"run_id":RUN_ID,"stage":CURRENT_STAGE,"error_type":type(exc).__name__,"error":str(exc)[:1500]}
            episode_path.write_text(json.dumps(episode_data,indent=2,ensure_ascii=False)+"\n",encoding="utf-8")
    except Exception as log_error:
        print(f"Could not update partial episode status: {type(log_error).__name__}",flush=True)
    try:
        folder=OUT/"_failures"; folder.mkdir(parents=True,exist_ok=True)
        data={"run_id":RUN_ID,"timestamp_utc":dt.datetime.now(dt.timezone.utc).isoformat(),"stage":CURRENT_STAGE,
              "error_type":type(exc).__name__,"error":str(exc)[:1500],"status":"failed"}
        (folder/f"{RUN_ID}.json").write_text(json.dumps(data,indent=2,ensure_ascii=False)+"\n",encoding="utf-8")
    except Exception as log_error:
        print(f"Could not write run failure report: {type(log_error).__name__}",flush=True)

if __name__=="__main__":
    try: main()
    except Exception as exc:
        write_failure(exc)
        raise
